"use client";

import { Header } from "@/components/Header";
import { useAccount, useBalance } from "wagmi";
import { xLayer } from "@/lib/wagmi";
import { formatEther } from "viem";
import { 
  DocumentCheckIcon, 
  ChartBarIcon, 
  BellIcon,
  ClockIcon 
} from "@heroicons/react/24/outline";

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const { data: balance } = useBalance({
    address: address,
    chainId: xLayer.id,
  });

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-900">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-gray-800 rounded-lg p-12 text-center border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-4">
              Connect Your Wallet
            </h2>
            <p className="text-gray-400 mb-6">
              Please connect your wallet to view your dashboard
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Dashboard
          </h1>
          <p className="text-gray-400">
            Overview of your RefGuard activity on X Layer
          </p>
        </div>

        {/* Wallet Info */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Wallet Information</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-gray-400 text-sm mb-1">Address</p>
              <p className="text-white font-mono text-sm">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Network</p>
              <p className="text-white">X Layer (Chain ID: 196)</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Balance</p>
              <p className="text-white">
                {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} OKB` : "0 OKB"}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <DocumentCheckIcon className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold text-white">12</span>
            </div>
            <h3 className="text-gray-400 text-sm">Manuscripts Scanned</h3>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <ChartBarIcon className="h-8 w-8 text-green-500" />
              <span className="text-2xl font-bold text-white">5</span>
            </div>
            <h3 className="text-gray-400 text-sm">Papers Monitored</h3>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <BellIcon className="h-8 w-8 text-yellow-500" />
              <span className="text-2xl font-bold text-white">3</span>
            </div>
            <h3 className="text-gray-400 text-sm">Active Alerts</h3>
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <ClockIcon className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold text-white">38</span>
            </div>
            <h3 className="text-gray-400 text-sm">Credits Remaining</h3>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg">
              <DocumentCheckIcon className="h-6 w-6 text-blue-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-white font-medium">Manuscript Scanned</p>
                <p className="text-gray-400 text-sm">AI Applications in Healthcare - 42 citations validated</p>
              </div>
              <span className="text-gray-500 text-sm">2 hours ago</span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg">
              <BellIcon className="h-6 w-6 text-yellow-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-white font-medium">Citation Alert</p>
                <p className="text-gray-400 text-sm">1 broken link detected in "Deep Learning for Medical Diagnosis"</p>
              </div>
              <span className="text-gray-500 text-sm">1 day ago</span>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-lg">
              <ChartBarIcon className="h-6 w-6 text-green-500 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-white font-medium">Monitoring Started</p>
                <p className="text-gray-400 text-sm">Added "Climate Change Impact" to monitoring dashboard</p>
              </div>
              <span className="text-gray-500 text-sm">3 days ago</span>
            </div>
          </div>
        </div>

        {/* Subscription Info */}
        <div className="bg-blue-500 bg-opacity-10 rounded-lg p-6 border border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Free Plan</h3>
              <p className="text-gray-400">
                You have 38 credits remaining this month
              </p>
            </div>
            <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
