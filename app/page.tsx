import { Header } from "@/components/Header";
import Link from "next/link";
import { 
  ShieldCheckIcon, 
  ChartBarIcon, 
  MagnifyingGlassIcon,
  ArchiveBoxIcon,
  DocumentCheckIcon
} from "@heroicons/react/24/outline";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-6">
              Keep Your Academic Citations
              <span className="block text-blue-500 mt-2">Alive and Trusted, Forever</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              RefGuard helps researchers validate, monitor, and recover academic citations 
              before and after publication to prevent link rot and preserve research integrity.
            </p>
            <p className="text-sm text-gray-400 mb-8">
              Built on X Layer (OKX L2) • Chain ID: 196 • Powered by OKB
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/validate"
                className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold shadow-lg"
              >
                Validate Manuscript
              </Link>
              <Link
                href="/dashboard"
                className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold border border-gray-700"
              >
                View Dashboard
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gray-800 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white text-center mb-12">
              Comprehensive Citation Management
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-colors">
                <DocumentCheckIcon className="h-12 w-12 text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Pre-Publication Validator
                </h3>
                <p className="text-gray-400 mb-4">
                  Upload manuscripts and get instant reports on citation health. 
                  Catch broken links before submission.
                </p>
                <Link href="/validate" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                  Start Validating →
                </Link>
              </div>

              {/* Feature 2 */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-colors">
                <ChartBarIcon className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Citation Health Dashboard
                </h3>
                <p className="text-gray-400 mb-4">
                  Monitor published papers weekly. Get alerts when references break. 
                  Export integrity reports.
                </p>
                <Link href="/monitor" className="text-green-400 hover:text-green-300 text-sm font-medium">
                  Start Monitoring →
                </Link>
              </div>

              {/* Feature 3 */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-yellow-500 transition-colors">
                <MagnifyingGlassIcon className="h-12 w-12 text-yellow-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Smart Citation Resolver
                </h3>
                <p className="text-gray-400 mb-4">
                  Find papers from partial metadata. Get DOIs and free access links 
                  via Crossref and OpenAlex.
                </p>
                <Link href="/resolve" className="text-yellow-400 hover:text-yellow-300 text-sm font-medium">
                  Resolve Citations →
                </Link>
              </div>

              {/* Feature 4 */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-red-500 transition-colors">
                <ArchiveBoxIcon className="h-12 w-12 text-red-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Wayback Auto-Recovery
                </h3>
                <p className="text-gray-400 mb-4">
                  Automatically find archived versions of dead links via Internet Archive 
                  and institutional repositories.
                </p>
                <div className="text-red-400 text-sm font-medium">
                  Coming Soon
                </div>
              </div>

              {/* Feature 5 */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-colors">
                <ShieldCheckIcon className="h-12 w-12 text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  Bulk Citation Fixer
                </h3>
                <p className="text-gray-400 mb-4">
                  Export corrected .bib, .ris files with fixed DOIs. 
                  Integrate with Zotero and Mendeley.
                </p>
                <div className="text-blue-400 text-sm font-medium">
                  Coming Soon
                </div>
              </div>

              {/* Feature 6 */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-colors">
                <ChartBarIcon className="h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  X Layer Integration
                </h3>
                <p className="text-gray-400 mb-4">
                  Built on X Layer with 5,000 TPS capability and negligible gas fees. 
                  Full EVM compatibility.
                </p>
                <a 
                  href="https://www.okx.com/explorer/xlayer" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 text-sm font-medium"
                >
                  View on Explorer →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Simple, Transparent Pricing
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Tier */}
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
              <p className="text-gray-400 mb-6">For individual researchers</p>
              <div className="text-4xl font-bold text-white mb-6">
                $0<span className="text-lg text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  10 citation checks/month
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Basic validation reports
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Community support
                </li>
              </ul>
              <button className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors">
                Get Started
              </button>
            </div>

            {/* Pro Tier */}
            <div className="bg-blue-500 bg-opacity-10 rounded-lg p-8 border-2 border-blue-500 relative">
              <div className="absolute top-0 right-0 bg-blue-500 text-white px-3 py-1 rounded-bl-lg rounded-tr-lg text-sm font-semibold">
                Popular
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
              <p className="text-gray-400 mb-6">For active researchers</p>
              <div className="text-4xl font-bold text-white mb-6">
                $9<span className="text-lg text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Unlimited citation scans
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Continuous monitoring
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Email alerts
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Priority support
                </li>
              </ul>
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                Upgrade to Pro
              </button>
            </div>

            {/* Institution Tier */}
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-2">Institution</h3>
              <p className="text-gray-400 mb-6">For research teams</p>
              <div className="text-4xl font-bold text-white mb-6">
                $49<span className="text-lg text-gray-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Everything in Pro
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Team dashboard
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  API access
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-500 mt-1">✓</span>
                  Dedicated support
                </li>
              </ul>
              <button className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-500 bg-opacity-10 border-t border-b border-blue-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Protect Your Research?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Start validating citations today on X Layer
            </p>
            <Link
              href="/validate"
              className="inline-block px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold shadow-lg"
            >
              Get Started Free
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 RefGuard. Built on X Layer (Chain ID: 196)
            </p>
            <div className="flex gap-6">
              <a href="https://www.okx.com/explorer/xlayer" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm">
                Block Explorer
              </a>
              <a href="https://rpc.xlayer.tech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm">
                RPC Endpoint
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
