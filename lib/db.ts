import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "f1-data.db");
const db = new Database(dbPath);

// Enable WAL mode for better concurrency
db.pragma("journal_mode = WAL");

export interface Meeting {
  meeting_key: number;
  circuit_key: number;
  circuit_short_name: string;
  meeting_code: string;
  location: string;
  country_key: number;
  country_code: string;
  country_name: string;
  meeting_name: string;
  meeting_official_name: string;
  gmt_offset: string;
  date_start: string;
  year: number;
}

// Initialize database schema
export function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS meetings (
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

    CREATE INDEX IF NOT EXISTS idx_meetings_year ON meetings(year);
    CREATE INDEX IF NOT EXISTS idx_meetings_date ON meetings(date_start);
    CREATE INDEX IF NOT EXISTS idx_meetings_country ON meetings(country_code);
  `);

  console.log("Database initialized successfully");
}

// Insert or update a meeting
export function upsertMeeting(meeting: Meeting) {
  const stmt = db.prepare(`
    INSERT INTO meetings (
      meeting_key, circuit_key, circuit_short_name, meeting_code,
      location, country_key, country_code, country_name,
      meeting_name, meeting_official_name, gmt_offset, date_start, year
    ) VALUES (
      @meeting_key, @circuit_key, @circuit_short_name, @meeting_code,
      @location, @country_key, @country_code, @country_name,
      @meeting_name, @meeting_official_name, @gmt_offset, @date_start, @year
    )
    ON CONFLICT(meeting_key) DO UPDATE SET
      circuit_key = @circuit_key,
      circuit_short_name = @circuit_short_name,
      meeting_code = @meeting_code,
      location = @location,
      country_key = @country_key,
      country_code = @country_code,
      country_name = @country_name,
      meeting_name = @meeting_name,
      meeting_official_name = @meeting_official_name,
      gmt_offset = @gmt_offset,
      date_start = @date_start,
      year = @year,
      updated_at = CURRENT_TIMESTAMP
  `);

  return stmt.run(meeting);
}

// Insert multiple meetings in a transaction
export function upsertMeetings(meetings: Meeting[]) {
  const insertMany = db.transaction((meetings: Meeting[]) => {
    for (const meeting of meetings) {
      upsertMeeting(meeting);
    }
  });

  return insertMany(meetings);
}

// Get all meetings
export function getAllMeetings(): Meeting[] {
  const stmt = db.prepare("SELECT * FROM meetings ORDER BY date_start DESC");
  return stmt.all() as Meeting[];
}

// Get meetings by year
export function getMeetingsByYear(year: number): Meeting[] {
  const stmt = db.prepare("SELECT * FROM meetings WHERE year = ? ORDER BY date_start ASC");
  return stmt.all(year) as Meeting[];
}

// Get meetings by country
export function getMeetingsByCountry(countryCode: string): Meeting[] {
  const stmt = db.prepare("SELECT * FROM meetings WHERE country_code = ? ORDER BY date_start DESC");
  return stmt.all(countryCode) as Meeting[];
}

// Get unique years
export function getAvailableYears(): number[] {
  const stmt = db.prepare("SELECT DISTINCT year FROM meetings ORDER BY year DESC");
  const result = stmt.all() as { year: number }[];
  return result.map((r) => r.year);
}

// Get meeting count
export function getMeetingCount(): number {
  const stmt = db.prepare("SELECT COUNT(*) as count FROM meetings");
  const result = stmt.get() as { count: number };
  return result.count;
}

// Delete all meetings (for testing)
export function deleteAllMeetings() {
  db.exec("DELETE FROM meetings");
}

export default db;

