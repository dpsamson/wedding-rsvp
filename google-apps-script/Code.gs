function doGet(e) {
  var nameToFind = (e.parameter.name || "").toLowerCase().trim();
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  
  for (var i = 1; i < data.length; i++) {
    var sheetName = data[i][0].toString().toLowerCase().trim();
    if (sheetName.includes(nameToFind) && nameToFind !== "") {
      return ContentService.createTextOutput(JSON.stringify({
        found: true,
        name: data[i][0],
        table: data[i][1],
        role: data[i][2]
      })).setMimeType(ContentService.MimeType.JSON);
    }
  }
  return ContentService.createTextOutput(JSON.stringify({ found: false }))
                       .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  var nameToFind = e.parameter.Name.toLowerCase().trim();
  
  for (var i = 1; i < data.length; i++) {
    var sheetName = data[i][0].toString().toLowerCase().trim();
    if (sheetName === nameToFind) {
      var rowNumber = i + 1;
      sheet.getRange(rowNumber, 4).setValue(e.parameter.Attending); // Column D
      sheet.getRange(rowNumber, 5).setValue(e.parameter.Message);   // Column E
      return ContentService.createTextOutput("Success");
    }
  }
  return ContentService.createTextOutput("Guest not found");
}