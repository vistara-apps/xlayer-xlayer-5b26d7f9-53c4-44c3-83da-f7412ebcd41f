import { Citation } from "@/lib/types";
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon,
  QuestionMarkCircleIcon,
  ArchiveBoxIcon
} from "@heroicons/react/24/outline";

interface CitationCardProps {
  citation: Citation;
}

export function CitationCard({ citation }: CitationCardProps) {
  const getStatusConfig = (status: Citation["status"]) => {
    switch (status) {
      case "valid":
        return {
          icon: CheckCircleIcon,
          borderColor: "border-green-500",
          bgColor: "bg-green-500",
          textColor: "text-green-500",
          label: "Valid",
        };
      case "redirected":
        return {
          icon: ExclamationTriangleIcon,
          borderColor: "border-yellow-500",
          bgColor: "bg-yellow-500",
          textColor: "text-yellow-500",
          label: "Redirected",
        };
      case "broken":
        return {
          icon: XCircleIcon,
          borderColor: "border-red-500",
          bgColor: "bg-red-500",
          textColor: "text-red-500",
          label: "Broken",
        };
      case "missing":
        return {
          icon: QuestionMarkCircleIcon,
          borderColor: "border-gray-500",
          bgColor: "bg-gray-500",
          textColor: "text-gray-400",
          label: "Missing DOI",
        };
    }
  };

  const config = getStatusConfig(citation.status);
  const Icon = config.icon;

  return (
    <div className={`bg-gray-800 rounded-lg border-l-4 ${config.borderColor} p-4 shadow-md hover:shadow-lg transition-shadow`}>
      <div className="flex items-start gap-3">
        <Icon className={`h-6 w-6 ${config.textColor} flex-shrink-0 mt-1`} />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium text-white ${config.bgColor}`}>
              {config.label}
            </span>
            <span className="text-xs text-gray-400">
              Score: {citation.healthScore}/100
            </span>
          </div>
          
          <p className="text-sm text-gray-300 mb-2 break-words">
            {citation.originalText}
          </p>
          
          {citation.doi && (
            <p className="text-xs text-gray-400 mb-1">
              DOI: <span className="text-blue-400">{citation.doi}</span>
            </p>
          )}
          
          {citation.url && (
            <p className="text-xs text-gray-400 mb-1 break-all">
              URL: <span className="text-blue-400">{citation.url}</span>
            </p>
          )}
          
          {citation.issue && (
            <div className="mt-2 p-2 bg-gray-900 rounded border border-gray-700">
              <p className="text-xs text-red-400 mb-1">
                <strong>Issue:</strong> {citation.issue}
              </p>
              {citation.recommendation && (
                <p className="text-xs text-gray-400">
                  <strong>Recommendation:</strong> {citation.recommendation}
                </p>
              )}
            </div>
          )}
          
          {citation.archivedVersion && (
            <div className="mt-2 flex items-center gap-2 text-xs text-blue-400">
              <ArchiveBoxIcon className="h-4 w-4" />
              <a href={citation.archivedVersion} target="_blank" rel="noopener noreferrer" className="hover:underline">
                View Archived Version
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
