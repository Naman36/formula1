import { NextRequest, NextResponse } from "next/server";
import {
  getAllMeetings,
  getMeetingsByYear,
  upsertMeetings,
  initializeDatabase,
  getAvailableYears,
} from "@/lib/db";
import { openf1Client } from "@/lib/openf1";

// Initialize database on startup
initializeDatabase();

export const dynamic = "force-dynamic";

// GET /api/meetings - Get meetings from database or sync from API
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const year = searchParams.get("year");
    const sync = searchParams.get("sync") === "true";

    // If sync is requested, fetch fresh data from OpenF1 API
    if (sync) {
      console.log("Syncing meetings from OpenF1 API...");
      
      const yearToSync = year ? parseInt(year) : undefined;
      const meetings = yearToSync
        ? await openf1Client.fetchMeetings(yearToSync)
        : await openf1Client.fetchAllMeetings(2023);

      // Store in database
      upsertMeetings(meetings);
      
      console.log(`Synced ${meetings.length} meetings`);
      
      return NextResponse.json({
        success: true,
        data: meetings,
        synced: true,
        count: meetings.length,
      });
    }

    // Otherwise, return data from database
    const meetings = year
      ? getMeetingsByYear(parseInt(year))
      : getAllMeetings();

    const availableYears = getAvailableYears();

    return NextResponse.json({
      success: true,
      data: meetings,
      count: meetings.length,
      availableYears,
      synced: false,
    });
  } catch (error) {
    console.error("Error in /api/meetings:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// POST /api/meetings/sync - Manually sync meetings from OpenF1
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { year, startYear, endYear } = body;

    let meetings;
    if (year) {
      meetings = await openf1Client.fetchMeetings(year);
    } else if (startYear && endYear) {
      meetings = await openf1Client.fetchAllMeetings(startYear, endYear);
    } else {
      meetings = await openf1Client.fetchAllMeetings(2023);
    }

    // Store in database
    upsertMeetings(meetings);

    return NextResponse.json({
      success: true,
      message: "Meetings synced successfully",
      count: meetings.length,
      data: meetings,
    });
  } catch (error) {
    console.error("Error syncing meetings:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

