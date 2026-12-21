# Wedding RSVP Web App — Jim & Niña (April 24, 2027)

A full-stack, mobile-first **Modern Filipiniana** wedding invitation and RSVP web app built for a real wedding — featuring an ambient prenup background video, frosted glassmorphism UI, interactive venue directions, and a live Google Sheets-backed RSVP system with household/party support.

## Overview

Instead of a traditional backend and database server, this project uses **Google Sheets** as a live guest database accessed through a custom **Google Apps Script** Web App API. This keeps hosting free on Vercel, lets the couple view and edit their guest list and seating assignments directly in Google Sheets, and handles concurrent RSVPs safely with zero server maintenance.

## Features

- **Monogram Intro Splash & Glassmorphism Design** — Animated `J & N` medallion intro reveal that dissolves into a Modern Filipiniana theme (Olive Green `#6B7A4F`, Champagne `#F7E7CE`, Light Mocha `#C9AD8C`, Butter Yellow `#F5E6A3`) with frosted glass cards and botanical olive-leaf accents.
- **Ambient Prenup Video & Coordinated Audio** — Full-bleed muted autoplay background video behind the Hero and Polaroids (with poster fallback for slow connections), paired with a floating video mute toggle and expandable Spotify playlist that automatically coordinates audio so both never clash.
- **Floating Glass Navbar & Live Countdown** — Frosted glass pill navigation bar with scroll progress indicator, morphing mobile hamburger drawer, live countdown to April 24, 2027, and one-tap **Add to Calendar** (Google Calendar + `.ics` download).
- **Modern Filipiniana Attire Guide** — Official 4-color guest palette swatches and Principal Sponsors dress code card (Ninong Barong Tagalog & Ninang Champagne/Dusty Beige palette with custom line-art).
- **Principal Sponsors & Full Entourage** — Split sticky editorial layout with paired Ninong & Ninang frosted cards, plus tiered Entourage cards for Best Man & Maid of Honor, Secondary Sponsors (Candle, Veil, Cord), Groomsmen & Bridesmaids, Bearers, and Flower Girls.
- **Unified Directions & Venue Details** — Embedded interactive Google Maps (Church, Reception, and Church-to-Venue tabs), custom starting-location route preview, one-tap **Google Maps** & **Waze** navigation buttons, and Ceremony/Reception photo cards with start times.
- **Smart Household / Group RSVP** — Fuzzy/partial name lookup, multi-match pick-list, household/family party confirmation (linked via a `Group` column), change detection (`Going ↔ Declining` or *"Already Responded"* notice), and verified JSON sync with `LockService` and `UpdatedAt` timestamps.
- **Centralized Configuration** — All names, dates, venues, attire swatches, sponsors, entourage, and media URLs live in a single file (`src/config/wedding.ts`).

## Tech Stack

- **Frontend**: React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · Framer Motion
- **Backend / API**: Google Apps Script Web App (`doGet` for fuzzy search & party lookup, `doPost` with `LockService` for verified JSON RSVP updates)
- **Database**: Google Sheets
- **Integrations & Hosting**: Google Maps Embed · Google Maps & Waze deep links · Spotify Embed · `.ics` Calendar export · Vercel

## How the RSVP Flow Works

1. Guest enters their name (first, last, or partial spelling) in the RSVP section.
2. Frontend sends a `GET` request (`?action=search&q=...`) to the deployed Google Apps Script Web App.
3. Apps Script performs exact, partial, and fuzzy (Levenshtein) matching against Row 1–indexed headers in Google Sheets:
   - Single guest or single household (`Group`) match → opens the invitation directly for that guest or full party.
   - Multiple distinct matches → returns a pick-list so the guest taps their name (`?action=party&name=...`).
4. Existing responses are pre-loaded so returning guests can review or update their attendance.
5. On submit, unchanged responses show an *"Already Responded"* confirmation; new or changed responses send a CORS-safe `POST` (`text/plain` JSON payload) to Apps Script, which acquires a script lock, updates `Attending`, `Message`, and `UpdatedAt`, and returns verified JSON feedback showing any `Going ↔ Declining` switches.

## Project Structure

```text
wedding-rsvp/
├── google-apps-script/
│   ├── Code.gs                    # Google Apps Script backend (fuzzy search, group RSVP, LockService)
│   └── guest-list-starter.csv     # Pre-filled Google Sheets template (Sponsors & Entourage)
├── public/
│   └── favicon.svg                # Custom circular J & N Modern Filipiniana favicon
└── src/
    ├── config/
    │   └── wedding.ts             # Single source of truth for couple, date, venues, attire, sponsors & entourage
    ├── utils/
    │   └── calendar.ts            # Google Calendar URL & .ics file generator
    ├── App.tsx                    # Root layout, audio coordination & section assembly
    ├── IntroSplash.tsx            # Opening monogram medallion splash animation
    ├── AmbientVideo.tsx           # Fixed background prenup video with poster fallback
    ├── Navbar.tsx                 # Floating glass pill navbar, scroll progress bar & animated mobile drawer
    ├── Hero.tsx                   # Landing hero, live countdown & Add to Calendar controls
    ├── polaroids.tsx              # Scroll-triggered frosted photo moments
    ├── Attire.tsx                 # Modern Filipiniana theme, guest swatches & sponsor attire card
    ├── sponsors.tsx               # Sticky split Principal Sponsors paired cards
    ├── entourage.tsx              # VIPs, Secondary Sponsors, Groomsmen/Bridesmaids, Bearers & Flower Girls
    ├── venuedeets.tsx             # Interactive map, Google Maps/Waze links & Ceremony/Reception cards
    ├── RSVPModal.tsx              # Fuzzy lookup, pick-list, household RSVP & change-detection feedback
    ├── Footer.tsx                 # Closing monogram crest & quick links
    ├── player.tsx                 # Floating Spotify playlist & coordinated video mute toggle
    └── LeafSprig.tsx              # Reusable botanical olive-leaf SVG accent
```

## Setup & Local Development

1. **Install dependencies**
   ```powershell
   npm install
   ```
2. **Configure environment variables**
   - Copy `.env.example` to `.env.local` and set `VITE_GOOGLE_SCRIPT_URL` to your deployed Apps Script Web App `/exec` URL.
3. **Set up Google Sheets & Apps Script**
   - Create a Google Sheet with Row 1 columns: `Name`, `Group`, `Table`, `Role`, `Attending`, `Message`, `UpdatedAt` (or import `google-apps-script/guest-list-starter.csv` via **File → Import**).
   - Leave `Group` blank for solo guests; give family members or +1s the exact same `Group` value to enable household RSVP.
   - Open **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, and click **Deploy → New deployment → Web app** (**Execute as: Me**, **Who has access: Anyone**).
4. **Customize wedding content**
   - Edit `src/config/wedding.ts` to update names, times, photos, sponsors, entourage, Spotify playlist URL, and `prenupVideoUrl` (place a compressed `.mp4` in `public/` or use a hosted MP4 URL).
5. **Run locally**
   ```powershell
   npm run dev               # Local preview
   npm run dev -- --host     # Preview on your phone over the same Wi-Fi
   npm run build             # Production build (tsc + Vite)
   ```

## Deploying to Vercel

- Push to GitHub to trigger automatic Vercel deployments (Framework Preset: **Vite**, Output Directory: `dist`, Node.js **22.x**).
- Add `VITE_GOOGLE_SCRIPT_URL` under **Vercel → Project Settings → Environment Variables** and redeploy.

> This project is dedicated to my sister's wedding — combining a Modern Filipiniana aesthetic with an effortless, real-time log for invitation responses.
