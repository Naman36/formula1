"use client";

import { useState, useEffect } from "react";
import MeetingCard from "@/components/MeetingCard";
import type { Meeting } from "@/lib/db";

interface ApiResponse {
  success: boolean;
  data: Meeting[];
  count: number;
  availableYears: number[];
  synced: boolean;
}

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch meetings from API
  const fetchMeetings = async (year?: number, sync = false) => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (year) params.append("year", year.toString());
      if (sync) params.append("sync", "true");

      const response = await fetch(`/api/meetings?${params.toString()}`);
      const data: ApiResponse = await response.json();

      if (data.success) {
        setMeetings(data.data);
        setAvailableYears(data.availableYears);
        if (sync) setLastSync(new Date());
      } else {
        setError("Failed to fetch meetings");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  // Sync meetings from OpenF1 API
  const handleSync = async () => {
    try {
      setSyncing(true);
      setError(null);
      await fetchMeetings(
        selectedYear === "all" ? undefined : selectedYear,
        true
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sync failed");
    } finally {
      setSyncing(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchMeetings();
  }, []);

  // Filter by year
  useEffect(() => {
    if (!loading) {
      fetchMeetings(selectedYear === "all" ? undefined : selectedYear);
    }
  }, [selectedYear]);

  const filteredMeetings = meetings;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Race Calendar</h1>
        <p className="text-f1-silver text-lg">
          Complete schedule of Formula 1 race meetings
        </p>
      </div>

      {/* Controls */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        {/* Year Filter */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-semibold text-f1-silver">
            Filter by Year:
          </label>
          <select
            value={selectedYear}
            onChange={(e) =>
              setSelectedYear(
                e.target.value === "all" ? "all" : parseInt(e.target.value)
              )
            }
            className="bg-f1-darkGray border border-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-f1-red"
          >
            <option value="all">All Years</option>
            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Sync Button */}
        <div className="flex items-center gap-4">
          {lastSync && (
            <span className="text-xs text-f1-silver">
              Last synced: {lastSync.toLocaleTimeString()}
            </span>
          )}
          <button
            onClick={handleSync}
            disabled={syncing}
            className="btn-primary flex items-center gap-2"
          >
            {syncing ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Syncing...
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Sync Data
              </>
            )}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-f1-darkGray rounded-lg p-4 border-l-4 border-f1-red">
          <div className="text-2xl font-bold text-f1-red">
            {filteredMeetings.length}
          </div>
          <div className="text-xs text-f1-silver">Total Meetings</div>
        </div>
        <div className="bg-f1-darkGray rounded-lg p-4 border-l-4 border-f1-red">
          <div className="text-2xl font-bold text-f1-red">
            {new Set(filteredMeetings.map((m) => m.country_code)).size}
          </div>
          <div className="text-xs text-f1-silver">Countries</div>
        </div>
        <div className="bg-f1-darkGray rounded-lg p-4 border-l-4 border-f1-red">
          <div className="text-2xl font-bold text-f1-red">
            {new Set(filteredMeetings.map((m) => m.circuit_key)).size}
          </div>
          <div className="text-xs text-f1-silver">Circuits</div>
        </div>
        <div className="bg-f1-darkGray rounded-lg p-4 border-l-4 border-f1-red">
          <div className="text-2xl font-bold text-f1-red">
            {availableYears.length}
          </div>
          <div className="text-xs text-f1-silver">Years</div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 bg-red-900/50 border border-red-500 text-white px-4 py-3 rounded-lg">
          <p className="font-semibold">Error:</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-f1-red"></div>
        </div>
      ) : (
        <>
          {/* Meetings Grid */}
          {filteredMeetings.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMeetings.map((meeting) => (
                <MeetingCard key={meeting.meeting_key} meeting={meeting} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-f1-silver text-lg">No meetings found</p>
              <button
                onClick={handleSync}
                className="btn-primary mt-4"
              >
                Sync from OpenF1 API
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

