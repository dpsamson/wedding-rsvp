/**
 * Wedding RSVP — Google Apps Script Backend
 *
 * Expected Google Sheet columns in Row 1 (order doesn't matter, case-insensitive):
 *   Name | Group | Table | Role | Attending | Message | UpdatedAt
 *
 * - Leave "Group" blank for solo guests.
 * - Give family members or +1s the exact same "Group" value (e.g. "Samson Family")
 *   so searching any member's name lets them RSVP for the whole party at once.
 *
 * Deployment steps:
 *   1. Open your Google Sheet -> Extensions -> Apps Script.
 *   2. Replace EVERYTHING in Code.gs with this file and press Ctrl + S.
 *   3. Click Deploy -> Manage deployments -> Edit (pencil icon) -> Version: "New version" -> Deploy
 *      (OR Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone).
 *   4. Make sure the /exec URL is in .env.local (and Vercel env vars as VITE_GOOGLE_SCRIPT_URL).
 */

function getSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function normalize_(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function levenshtein_(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  var prev = [];
  var curr = [];
  for (var j = 0; j <= b.length; j++) prev[j] = j;

  for (var i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (var k = 1; k <= b.length; k++) {
      var cost = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
      curr[k] = Math.min(curr[k - 1] + 1, prev[k] + 1, prev[k - 1] + cost);
    }
    var tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[b.length];
}

function isFuzzyMatch_(query, fullName) {
  if (!query || !fullName) return false;
  if (fullName.indexOf(query) !== -1) return true;

  var queryTokens = query.split(' ');
  var nameTokens = fullName.split(' ');

  return queryTokens.every(function (qt) {
    if (qt.length < 2) return true;
    return nameTokens.some(function (nt) {
      if (nt.indexOf(qt) !== -1) return true;
      if (qt.length < 4) return false;
      var maxDist = qt.length >= 6 ? 2 : 1;
      return levenshtein_(qt, nt) <= maxDist;
    });
  });
}

function readGuests_(sheet) {
  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return { headers: {}, rows: [] };

  var headerRow = values[0];
  var headers = {};
  for (var c = 0; c < headerRow.length; c++) {
    headers[normalize_(headerRow[c])] = c;
  }

  var rows = [];
  for (var r = 1; r < values.length; r++) {
    var row = values[r];
    var name = String(row[headers['name']] || '').trim();
    if (!name) continue;

    rows.push({
      rowNumber: r + 1,
      name: name,
      group: headers['group'] !== undefined ? String(row[headers['group']] || '').trim() : '',
      table: headers['table'] !== undefined ? String(row[headers['table']] || '').trim() : '',
      role: headers['role'] !== undefined ? String(row[headers['role']] || '').trim() : 'Guest',
      attending:
        headers['attending'] !== undefined ? String(row[headers['attending']] || '').trim() : '',
      message:
        headers['message'] !== undefined ? String(row[headers['message']] || '').trim() : '',
    });
  }

  return { headers: headers, rows: rows };
}

function toPublicGuest_(g) {
  return {
    name: g.name,
    group: g.group,
    table: g.table || 'TBA',
    role: g.role || 'Guest',
    attending: g.attending,
    message: g.message,
  };
}

function buildPartyResponse_(selectedGuest, allRows) {
  var members;
  if (selectedGuest.group) {
    var targetGroup = normalize_(selectedGuest.group);
    members = allRows
      .filter(function (g) {
        return normalize_(g.group) === targetGroup;
      })
      .map(toPublicGuest_);
  } else {
    members = [toPublicGuest_(selectedGuest)];
  }

  return jsonResponse_({
    found: true,
    mode: 'party',
    partyName: selectedGuest.group || selectedGuest.name,
    members: members,
  });
}

function doGet(e) {
  try {
    var params = (e && e.parameter) || {};
    var action = normalize_(params.action || 'search');
    var query = normalize_(params.q || params.name || '');

    if (!query) {
      return jsonResponse_({ found: false, error: 'Please enter a name to search.' });
    }

    var sheet = getSheet_();
    var data = readGuests_(sheet);
    var rows = data.rows;

    // Exact lookup for a chosen guest from the pick-list
    if (action === 'party') {
      var exact = rows.find(function (g) {
        return normalize_(g.name) === query;
      });
      if (!exact) return jsonResponse_({ found: false });
      return buildPartyResponse_(exact, rows);
    }

    // 1. Exact full-name match takes priority
    var exactMatch = rows.find(function (g) {
      return normalize_(g.name) === query;
    });
    if (exactMatch) {
      return buildPartyResponse_(exactMatch, rows);
    }

    // 2. Partial / fuzzy search
    var matches = rows.filter(function (g) {
      return isFuzzyMatch_(query, normalize_(g.name));
    });

    if (matches.length === 0) {
      return jsonResponse_({ found: false });
    }

    // If only 1 match, or all matches belong to the same non-empty Group, open party directly
    var firstGroup = normalize_(matches[0].group);
    var allSameGroup =
      firstGroup !== '' &&
      matches.every(function (m) {
        return normalize_(m.group) === firstGroup;
      });

    if (matches.length === 1 || allSameGroup) {
      return buildPartyResponse_(matches[0], rows);
    }

    // Multiple distinct guests/groups matched -> return a pick-list (capped at 10)
    return jsonResponse_({
      found: true,
      mode: 'choices',
      matches: matches.slice(0, 10).map(function (m) {
        return {
          name: m.name,
          role: m.role || 'Guest',
          group: m.group,
        };
      }),
    });
  } catch (err) {
    return jsonResponse_({ found: false, error: String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    var rawBody = (e && e.postData && e.postData.contents) || '';
    var payload = JSON.parse(rawBody);
    var responses = payload.responses || [];
    var message = String(payload.message || '').trim();

    if (!responses.length) {
      return jsonResponse_({ ok: false, error: 'No guest responses provided.' });
    }

    var sheet = getSheet_();
    var data = readGuests_(sheet);
    var headers = data.headers;
    var rows = data.rows;

    if (headers['attending'] === undefined) {
      return jsonResponse_({
        ok: false,
        error: 'Sheet is missing an "Attending" column in Row 1.',
      });
    }

    var timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || 'Asia/Manila',
      'yyyy-MM-dd HH:mm:ss'
    );

    var updated = [];

    for (var i = 0; i < responses.length; i++) {
      var item = responses[i];
      var targetName = normalize_(item.name);
      var attendingVal = item.attending === 'Yes' ? 'Yes' : 'No';

      var match = rows.find(function (r) {
        return normalize_(r.name) === targetName;
      });

      if (match) {
        var prevAttending = match.attending || '';
        var prevMessage = match.message || '';
        var changed =
          normalize_(prevAttending) !== normalize_(attendingVal) ||
          prevMessage.trim() !== message;

        if (changed) {
          sheet.getRange(match.rowNumber, headers['attending'] + 1).setValue(attendingVal);
          if (headers['message'] !== undefined) {
            sheet.getRange(match.rowNumber, headers['message'] + 1).setValue(message);
          }
          if (headers['updatedat'] !== undefined) {
            sheet.getRange(match.rowNumber, headers['updatedat'] + 1).setValue(timestamp);
          }
        }

        updated.push({
          name: match.name,
          previousAttending: prevAttending,
          attending: attendingVal,
          changed: changed,
        });
      }
    }

    if (!updated.length) {
      return jsonResponse_({ ok: false, error: 'Could not match guest rows in the Sheet.' });
    }

    return jsonResponse_({
      ok: true,
      updated: updated,
      timestamp: timestamp,
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
