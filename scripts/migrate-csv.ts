import fs from "fs";
import path from "path";
import { initializeDatabase, upsertMeetings, getMeetingCount } from "../lib/db";
import type { Meeting } from "../lib/db";

function parseCSV(csvContent: string): Meeting[] {
  const lines = csvContent.trim().split("\n");
  const headers = lines[0].split(",");

  const meetings: Meeting[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",");
    
    if (values.length < headers.length) continue;

    const meeting: Meeting = {
      circuit_key: parseInt(values[0]),
      circuit_short_name: values[1],
      country_code: values[2],
      country_key: parseInt(values[3]),
      country_name: values[4],
      date_start: values[5],
      gmt_offset: values[6],
      location: values[7],
      meeting_code: values[8],
      meeting_key: parseInt(values[9]),
      meeting_name: values[10],
      meeting_official_name: values[11],
      year: parseInt(values[12]),
    };

    meetings.push(meeting);
  }

  return meetings;
}

async function migrate() {
  console.log("Starting CSV migration...");

  // Initialize database
  initializeDatabase();

  // Read CSV file
  const csvPath = path.join(process.cwd(), "meetings.csv");
  const csvContent = fs.readFileSync(csvPath, "utf-8");

  // Parse CSV
  const meetings = parseCSV(csvContent);
  console.log(`Found ${meetings.length} meetings in CSV`);

  // Insert into database
  upsertMeetings(meetings);

  // Verify
  const count = getMeetingCount();
  console.log(`Migration complete! ${count} meetings in database`);
}

migrate().catch(console.error);

