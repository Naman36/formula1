import type { Meeting } from "./db";

const OPENF1_API_BASE = "https://api.openf1.org/v1";

export interface OpenF1Meeting {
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

export class OpenF1Client {
  private baseUrl: string;

  constructor(baseUrl: string = OPENF1_API_BASE) {
    this.baseUrl = baseUrl;
  }

  async fetchMeetings(year?: number): Promise<Meeting[]> {
    try {
      const url = year
        ? `${this.baseUrl}/meetings?year=${year}`
        : `${this.baseUrl}/meetings`;

      const response = await fetch(url, {
        next: { revalidate: 3600 }, // Cache for 1 hour
      });

      if (!response.ok) {
        throw new Error(`OpenF1 API error: ${response.status} ${response.statusText}`);
      }

      const data: OpenF1Meeting[] = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching meetings from OpenF1:", error);
      throw error;
    }
  }

  async fetchAllMeetings(startYear: number = 2023, endYear?: number): Promise<Meeting[]> {
    const currentYear = endYear || new Date().getFullYear();
    const allMeetings: Meeting[] = [];

    for (let year = startYear; year <= currentYear; year++) {
      try {
        const meetings = await this.fetchMeetings(year);
        allMeetings.push(...meetings);
        console.log(`Fetched ${meetings.length} meetings for year ${year}`);
      } catch (error) {
        console.error(`Failed to fetch meetings for year ${year}:`, error);
      }
    }

    return allMeetings;
  }

  async fetchMeetingsByCountry(countryCode: string): Promise<Meeting[]> {
    try {
      const url = `${this.baseUrl}/meetings?country_code=${countryCode}`;
      const response = await fetch(url, {
        next: { revalidate: 3600 },
      });

      if (!response.ok) {
        throw new Error(`OpenF1 API error: ${response.status}`);
      }

      const data: OpenF1Meeting[] = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching meetings by country:", error);
      throw error;
    }
  }
}

export const openf1Client = new OpenF1Client();

