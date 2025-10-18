"use client";

import { Header } from "@/components/Header";
import { MonitoredPaperCard } from "@/components/MonitoredPaperCard";
import { mockMonitoredPapers } from "@/lib/mock-data";
import { PlusIcon, ChartBarIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

export default function MonitorPage() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Citation Health Dashboard
            </h1>
            <p className="text-gray-400">
              Monitor your published papers and get alerts when citations break
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <PlusIcon className="h-5 w-5" />
            Add Paper
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400 text-sm">Total Papers</h3>
              <ChartBarIcon className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-white">{mockMonitoredPapers.length}</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400 text-sm">Avg Health Score</h3>
              <ChartBarIcon className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              {Math.round(
                mockMonitoredPapers.reduce((acc, p) => acc + p.overallHealthScore, 0) /
                  mockMonitoredPapers.length
              )}
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400 text-sm">Citations Tracked</h3>
              <ChartBarIcon className="h-5 w-5 text-yellow-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              {mockMonitoredPapers.reduce((acc, p) => acc + p.citations.length, 0)}
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-400 text-sm">Active Alerts</h3>
              <ChartBarIcon className="h-5 w-5 text-red-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              {mockMonitoredPapers.filter((p) => p.alertsEnabled).length}
            </p>
          </div>
        </div>

        {/* Monitored Papers Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {mockMonitoredPapers.map((paper) => (
            <MonitoredPaperCard key={paper.id} paper={paper} />
          ))}
        </div>

        {/* Add Paper Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-lg p-6 max-w-md w-full border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-4">Add Paper to Monitor</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Paper DOI
                  </label>
                  <input
                    type="text"
                    placeholder="10.1038/s41586-023-06789-1"
                    className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Monitoring Frequency
                  </label>
                  <select className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none">
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="alerts"
                    defaultChecked
                    className="w-4 h-4 text-blue-500 bg-gray-900 border-gray-700 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="alerts" className="text-sm text-gray-300">
                    Enable email alerts for broken citations
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Start Monitoring
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
