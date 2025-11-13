import { format, parseISO } from "date-fns";
import type { Meeting } from "@/lib/db";

interface MeetingCardProps {
  meeting: Meeting;
}

export default function MeetingCard({ meeting }: MeetingCardProps) {
  const date = parseISO(meeting.date_start);
  const formattedDate = format(date, "MMM dd, yyyy");
  const formattedTime = format(date, "HH:mm");

  return (
    <div className="card racing-stripe group">
      <div className="pl-4">
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-f1-red transition-colors">
              {meeting.meeting_name}
            </h3>
            <p className="text-sm text-f1-silver mt-1">{meeting.year}</p>
          </div>
          <span className="text-xs bg-f1-red px-2 py-1 rounded font-semibold">
            {meeting.meeting_code}
          </span>
        </div>

        {/* Location */}
        <div className="mb-3">
          <div className="flex items-center gap-2 text-f1-silver">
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
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-sm">
              {meeting.location}, {meeting.country_name}
            </span>
          </div>
          <div className="text-xs text-gray-400 mt-1 ml-6">
            {meeting.circuit_short_name}
          </div>
        </div>

        {/* Date and Time */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-2 text-f1-silver">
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
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm">{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-f1-silver">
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
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-sm">{formattedTime}</span>
          </div>
        </div>

        {/* Official Name */}
        <div className="pt-3 border-t border-gray-700">
          <p className="text-xs text-gray-400 line-clamp-2">
            {meeting.meeting_official_name}
          </p>
        </div>
      </div>
    </div>
  );
}

