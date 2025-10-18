"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { UploadZone } from "@/components/UploadZone";
import { CitationCard } from "@/components/CitationCard";
import { mockCitations } from "@/lib/mock-data";
import { Citation } from "@/lib/types";
import { ArrowDownTrayIcon, FunnelIcon } from "@heroicons/react/24/outline";

export default function ValidatePage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<Citation[]>([]);
  const [filter, setFilter] = useState<"all" | "valid" | "broken" | "warning">("all");

  const handleFileSelect = (file: File) => {
    setIsScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setScanResults(mockCitations);
      setIsScanning(false);
    }, 2000);
  };

  const handleTextPaste = (text: string) => {
    setIsScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setScanResults(mockCitations);
      setIsScanning(false);
    }, 2000);
  };

  const filteredResults = scanResults.filter((citation) => {
    if (filter === "all") return true;
    if (filter === "valid") return citation.status === "valid";
    if (filter === "broken") return citation.status === "broken";
    if (filter === "warning") return citation.status === "redirected" || citation.status === "missing";
    return true;
  });

  const stats = {
    total: scanResults.length,
    valid: scanResults.filter((c) => c.status === "valid").length,
    broken: scanResults.filter((c) => c.status === "broken").length,
    warning: scanResults.filter((c) => c.status === "redirected" || c.status === "missing").length,
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Pre-Publication Link Validator
          </h1>
          <p className="text-gray-400">
            Upload your manuscript or paste text to validate all citations in 60 seconds
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <UploadZone onFileSelect={handleFileSelect} onTextPaste={handleTextPaste} />

            {isScanning && (
              <div className="mt-8 bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-white font-medium">Scanning citations...</p>
                <p className="text-gray-400 text-sm mt-2">Checking DOIs and URLs</p>
              </div>
            )}

            {scanResults.length > 0 && !isScanning && (
              <div className="mt-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">
                    Scan Results ({filteredResults.length})
                  </h2>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                      <ArrowDownTrayIcon className="h-4 w-4" />
                      Export Report
                    </button>
                  </div>
                </div>

                <div className="flex gap-2 mb-6 overflow-x-auto">
                  <button
                    onClick={() => setFilter("all")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      filter === "all"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    All ({stats.total})
                  </button>
                  <button
                    onClick={() => setFilter("valid")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      filter === "valid"
                        ? "bg-green-500 text-white"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    Valid ({stats.valid})
                  </button>
                  <button
                    onClick={() => setFilter("broken")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      filter === "broken"
                        ? "bg-red-500 text-white"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    Broken ({stats.broken})
                  </button>
                  <button
                    onClick={() => setFilter("warning")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      filter === "warning"
                        ? "bg-yellow-500 text-white"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }`}
                  >
                    Warnings ({stats.warning})
                  </button>
                </div>

                <div className="space-y-4">
                  {filteredResults.map((citation) => (
                    <CitationCard key={citation.id} citation={citation} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 sticky top-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                How It Works
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <div>
                    <p className="text-white font-medium">Upload or Paste</p>
                    <p className="text-gray-400 text-sm">
                      Add your manuscript (.docx, .pdf, or text)
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <div>
                    <p className="text-white font-medium">Auto-Extract</p>
                    <p className="text-gray-400 text-sm">
                      We find all DOIs, URLs, and citations
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  <div>
                    <p className="text-white font-medium">Validate</p>
                    <p className="text-gray-400 text-sm">
                      Check against DOI.org, Crossref, and HTTP status
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </span>
                  <div>
                    <p className="text-white font-medium">Get Report</p>
                    <p className="text-gray-400 text-sm">
                      Instant results with recommendations
                    </p>
                  </div>
                </li>
              </ol>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="text-white font-medium mb-2">Status Legend</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-400">Valid - Citation is accessible</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-400">Redirected - URL has changed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-gray-400">Broken - Link is dead</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    <span className="text-gray-400">Missing - No DOI found</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
