# F1 Analysis Application

A modern Formula 1 race analysis application built with Next.js, TypeScript, Tailwind CSS, and SQLite. This application fetches, stores, and displays comprehensive F1 meeting (race) data from the OpenF1 API.

## Features

- 🏎️ **F1-Themed UI**: Beautiful, modern interface with F1-inspired color scheme (Racing Red, Carbon Black, Silver)
- 📅 **Race Calendar**: Complete schedule of all Formula 1 race meetings with detailed information
- 🔄 **Data Synchronization**: Sync latest data from OpenF1 API with one click
- 🗂️ **SQLite Database**: Efficient local storage for race meeting data
- 🔍 **Advanced Filtering**: Filter races by year, country, and more
- 📊 **Statistics**: Quick stats showing race counts, countries, circuits, and years
- 📱 **Responsive Design**: Mobile-first design that works on all devices

## Tech Stack

- **Frontend**: Next.js 15 with App Router, React 18, TypeScript
- **Styling**: Tailwind CSS with custom F1 theme
- **Database**: SQLite with better-sqlite3
- **API**: OpenF1 API (https://api.openf1.org)
- **Date Handling**: date-fns

## Project Structure

```
formula1/
├── app/
│   ├── api/
│   │   └── meetings/
│   │       └── route.ts          # API endpoint for meetings data
│   ├── meetings/
│   │   └── page.tsx              # Meetings list page
│   ├── layout.tsx                # Root layout with navigation
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles with F1 theme
├── components/
│   └── MeetingCard.tsx           # Meeting card component
├── lib/
│   ├── db.ts                     # SQLite database functions
│   └── openf1.ts                 # OpenF1 API client
├── scripts/
│   └── migrate-csv.ts            # CSV to database migration script
├── f1-data.db                    # SQLite database (auto-generated)
└── meetings.csv                  # Original CSV data
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory:
```bash
cd /Users/namansoni/Desktop/formula1
```

2. Install dependencies:
```bash
npm install
```

3. The database is already set up with migrated data. If you need to re-migrate:
```bash
npx tsx scripts/migrate-csv.ts
```

### Running the Application

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Usage

### Home Page
- View the F1-themed hero section
- See quick statistics about the race calendar
- Navigate to different sections

### Meetings Page (`/meetings`)
- View all race meetings in a beautiful grid layout
- Filter by year using the dropdown
- Click "Sync Data" to fetch the latest data from OpenF1 API
- See real-time statistics about meetings, countries, and circuits

### API Endpoints

#### GET `/api/meetings`
Get meetings from the database
- Query params:
  - `year`: Filter by year (optional)
  - `sync`: Set to `true` to sync from OpenF1 API (optional)

Example:
```bash
# Get all meetings
curl http://localhost:3000/api/meetings

# Get meetings for 2024
curl http://localhost:3000/api/meetings?year=2024

# Sync and get latest data
curl http://localhost:3000/api/meetings?sync=true
```

#### POST `/api/meetings`
Manually sync meetings from OpenF1 API
```bash
curl -X POST http://localhost:3000/api/meetings \
  -H "Content-Type: application/json" \
  -d '{"year": 2024}'
```

## Database Schema

### Meetings Table
```sql
CREATE TABLE meetings (
  meeting_key INTEGER PRIMARY KEY,
  circuit_key INTEGER NOT NULL,
  circuit_short_name TEXT NOT NULL,
  meeting_code TEXT NOT NULL,
  location TEXT NOT NULL,
  country_key INTEGER NOT NULL,
  country_code TEXT NOT NULL,
  country_name TEXT NOT NULL,
  meeting_name TEXT NOT NULL,
  meeting_official_name TEXT NOT NULL,
  gmt_offset TEXT NOT NULL,
  date_start TEXT NOT NULL,
  year INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## OpenF1 API

This application uses the OpenF1 API to fetch Formula 1 data:
- Base URL: https://api.openf1.org/v1
- Documentation: https://openf1.org/

### Available Data
Currently, the app uses the `/meetings` endpoint. The OpenF1 API also provides:
- Drivers
- Sessions
- Lap times
- Car telemetry
- Radio communications
- And more!

## Future Enhancements

- 📈 Charts and visualizations for race analysis
- 🏁 Driver standings and statistics
- 🏆 Constructor (team) standings
- ⏱️ Lap times and telemetry data
- 📻 Race radio communications
- 🔔 Race notifications and reminders
- 🌐 Share and export features
- 🎨 Customizable themes and layouts

## Color Scheme

The application uses an F1-inspired color palette:
- **Racing Red**: `#E10600` - Primary accent color
- **Carbon Black**: `#15151E` - Background
- **Silver**: `#C0C0C0` - Secondary text
- **Dark Gray**: `#38383F` - Cards and components
- **Light Gray**: `#F0F0F0` - Alternative backgrounds

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is for educational and personal use. F1 and Formula 1 are trademarks of Formula One Licensing BV.

## Acknowledgments

- Data provided by [OpenF1 API](https://openf1.org/)
- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

