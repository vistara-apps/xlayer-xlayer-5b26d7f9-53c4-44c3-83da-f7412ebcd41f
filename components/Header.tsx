"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { BeakerIcon } from "@heroicons/react/24/outline";

export function Header() {
  return (
    <header className="border-b border-gray-700 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <BeakerIcon className="h-8 w-8 text-blue-500" />
            <div>
              <h1 className="text-xl font-bold text-white">RefGuard</h1>
              <p className="text-xs text-gray-400">on X Layer</p>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/validate" className="text-gray-300 hover:text-white transition-colors">
              Validate
            </Link>
            <Link href="/monitor" className="text-gray-300 hover:text-white transition-colors">
              Monitor
            </Link>
            <Link href="/resolve" className="text-gray-300 hover:text-white transition-colors">
              Resolve
            </Link>
            <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
              Dashboard
            </Link>
          </nav>

          <ConnectButton />
        </div>
      </div>
    </header>
  );
}
