import { MonitoredPaper } from "@/lib/types";
import { HealthScoreBadge } from "./HealthScoreBadge";
import { CalendarIcon, BellIcon, ChartBarIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

interface MonitoredPaperCardProps {
  paper: MonitoredPaper;
}

export function MonitoredPaperCard({ paper }: MonitoredPaperCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">
            {paper.paperTitle}
          </h3>
          <p className="text-sm text-blue-400 mb-2">
            DOI: {paper.paperDOI}
          </p>
        </div>
        <HealthScoreBadge score={paper.overallHealthScore} size="sm" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <CalendarIcon className="h-4 w-4" />
          <span>Published: {paper.publicationDate.toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <ChartBarIcon className="h-4 w-4" />
          <span>{paper.citations.length} citations tracked</span>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 text-sm">
        <BellIcon className={`h-4 w-4 ${paper.alertsEnabled ? "text-green-500" : "text-gray-500"}`} />
        <span className="text-gray-400">
          Alerts: {paper.alertsEnabled ? "Enabled" : "Disabled"}
        </span>
        <span className="text-gray-500">•</span>
        <span className="text-gray-400">
          Frequency: {paper.monitoringFrequency}
        </span>
      </div>

      <div className="flex gap-2">
        <Link
          href={`/monitor/${paper.id}`}
          className="flex-1 px-4 py-2 bg-blue-500 text-white text-center rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
        >
          View Details
        </Link>
        <a
          href={`https://www.okx.com/explorer/xlayer/tx/${paper.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
        >
          Explorer
        </a>
      </div>
    </div>
  );
}
