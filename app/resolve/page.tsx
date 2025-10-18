"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { MagnifyingGlassIcon, DocumentTextIcon, LockOpenIcon } from "@heroicons/react/24/outline";

interface SearchResult {
  title: string;
  authors: string;
  year: string;
  doi: string;
  journal: string;
  isOpenAccess: boolean;
  confidenceScore: number;
  accessOptions: Array<{
    type: string;
    url: string;
    source: string;
  }>;
}

export default function ResolvePage() {
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [formData, setFormData] = useState({
    author: "",
    year: "",
    title: "",
    journal: "",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);

    // Simulate API search
    setTimeout(() => {
      setSearchResults([
        {
          title: "Machine Learning Applications in Healthcare Diagnostics",
          authors: "Smith, J., Johnson, A., Williams, R.",
          year: "2023",
          doi: "10.1038/s41591-023-02345-6",
          journal: "Nature Medicine",
          isOpenAccess: true,
          confidenceScore: 95,
          accessOptions: [
            { type: "Publisher", url: "https://doi.org/10.1038/s41591-023-02345-6", source: "Nature" },
            { type: "Repository", url: "https://arxiv.org/abs/2301.12345", source: "arXiv" },
            { type: "PDF", url: "https://unpaywall.org/pdf/...", source: "Unpaywall" },
          ],
        },
        {
          title: "Deep Learning for Medical Image Analysis",
          authors: "Smith, J., Brown, K.",
          year: "2023",
          doi: "10.1109/TMI.2023.3289456",
          journal: "IEEE Transactions on Medical Imaging",
          isOpenAccess: false,
          confidenceScore: 78,
          accessOptions: [
            { type: "Publisher", url: "https://doi.org/10.1109/TMI.2023.3289456", source: "IEEE" },
          ],
        },
      ]);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Smart Citation Resolver
          </h1>
          <p className="text-gray-400">
            Find papers from partial metadata and get DOIs with free access links
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Search Form */}
            <form onSubmit={handleSearch} className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Author Name
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g., Smith, J."
                    className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Publication Year
                  </label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="e.g., 2023"
                    className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Title Fragment
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Machine Learning Healthcare"
                    className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Journal Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.journal}
                    onChange={(e) => setFormData({ ...formData, journal: e.target.value })}
                    placeholder="e.g., Nature Medicine"
                    className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSearching}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 transition-colors font-medium"
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
                {isSearching ? "Searching..." : "Search Citations"}
              </button>
            </form>

            {/* Search Results */}
            {isSearching && (
              <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-white font-medium">Searching databases...</p>
                <p className="text-gray-400 text-sm mt-2">Querying Crossref, OpenAlex, and PubMed</p>
              </div>
            )}

            {searchResults.length > 0 && !isSearching && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Found {searchResults.length} Results
                </h2>

                {searchResults.map((result, index) => (
                  <div key={index} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-semibold text-white flex-1">
                        {result.title}
                      </h3>
                      <div className="flex items-center gap-2 ml-4">
                        {result.isOpenAccess && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500 text-white rounded text-xs font-medium">
                            <LockOpenIcon className="h-3 w-3" />
                            Open Access
                          </span>
                        )}
                        <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs font-medium">
                          {result.confidenceScore}% match
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-2">
                      {result.authors} • {result.year}
                    </p>
                    <p className="text-gray-400 text-sm mb-3">
                      {result.journal}
                    </p>
                    <p className="text-blue-400 text-sm mb-4">
                      DOI: {result.doi}
                    </p>

                    <div className="border-t border-gray-700 pt-4">
                      <h4 className="text-white font-medium mb-3 text-sm">Access Options:</h4>
                      <div className="space-y-2">
                        {result.accessOptions.map((option, idx) => (
                          <a
                            key={idx}
                            href={option.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors group"
                          >
                            <div className="flex items-center gap-3">
                              <DocumentTextIcon className="h-5 w-5 text-blue-400" />
                              <div>
                                <p className="text-white text-sm font-medium">{option.type}</p>
                                <p className="text-gray-400 text-xs">{option.source}</p>
                              </div>
                            </div>
                            <span className="text-blue-400 text-sm group-hover:underline">
                              Access →
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                        Save to Library
                      </button>
                      <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                        Export to Zotero
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 sticky top-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Search Tips
              </h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span>Fill in at least 2 fields for best results</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span>Use partial titles - we'll find close matches</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span>Author format: Last name, First initial</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  <span>Results ranked by confidence score</span>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="text-white font-medium mb-3">Data Sources</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-400">Crossref API</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-400">OpenAlex</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-400">PubMed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-400">Unpaywall</span>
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
