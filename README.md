# Wedding RSVP Web App

## A full-stack wedding RSVP website built for a real event — guests search their name to find their table assignment and confirm attendance, with responses saved instantly to a live guest list.

### Overview
Instead of a traditional backend + database, this project uses Google Sheets as a lightweight database, accessed through a custom Google Apps Script API. This keeps hosting free, makes the guest list trivially easy for non-technical event organizers (the couple) to edit directly in Sheets, and avoids the overhead of running a server for a single-event, low-traffic site.

### Features
- Guest lookup — search by name to retrieve table number and role (guest/entourage)
- RSVP confirmation — accept/decline with an optional message, written back to the sheet in real time
- Smooth scroll storytelling — animated sections (Hero, Photo moments, Details, Venue, Entourage, Sponsors) using Framer Motion
- Interactive directions — embedded Google Maps with dynamic routing from the guest's starting location
- Floating music player — Spotify playlist embed, expandable/collapsible
- Responsive design across mobile and desktop

### Tech Stack
Frontend: React · TypeScript · Tailwind CSS · Framer Motion Backend/API: Google Apps Script (handles GET for lookup, POST for RSVP submission) Database: Google Sheets Other integrations: Google Maps embed, Spotify embed

### How It Works
- Guest enters their name on the RSVP form
- Frontend sends a GET request to the Apps Script endpoint with the name as a query param
- Apps Script searches the connected Google Sheet and returns a JSON response (found/not found, table number, role)
- On confirmation, frontend sends a POST request with attendance status + optional message
- Apps Script appends/updates the corresponding row in the Sheet

### Project Structure
src/
├── App.tsx           # Root component, assembles all sections
├── Hero.tsx          # Landing section with nav + title animation
├── polaroids.tsx     # Scroll-triggered photo moments
├── details.tsx       # Ceremony & reception details
├── venuedeets.tsx    # Directions with embedded map + route input
├── sponsors.tsx      # Principal sponsors list
├── entourage.tsx     # Wedding party / entourage list
├── RSVPModal.tsx     # Guest search + RSVP submission logic
└── player.tsx         # Floating Spotify player

### Setup
- Clone the repo
- `npm install`
- Copy `.env.example` to `.env.local` and set `VITE_GOOGLE_SCRIPT_URL`
- Set up a Google Sheet with Row 1 columns: `Name`, `Group`, `Table`, `Role`, `Attending`, `Message`, `UpdatedAt` (you can import `google-apps-script/guest-list-starter.csv` via **File → Import** to pre-populate the Principal Sponsors and Entourage)
  - Leave `Group` blank for solo guests; give family members or +1s the same `Group` name to enable household RSVP
- Paste `google-apps-script/Code.gs` into Extensions → Apps Script and deploy as a Web App (**Execute as: Me**, **Who has access: Anyone**)
- Update wedding details, photos, and prenup video URL in `src/config/wedding.ts`
- `npm run dev`

> This project is dedicated for my sister's wedding to incorporate a modern style and easily accessible log for the invitiation responses.