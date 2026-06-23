import { Search, Zap, HelpCircle } from "lucide-react";
export function Topbar() {
  return (
    <div className="h-16 bg-teal-700 flex items-center justify-between px-6 shadow-sm z-10 relative">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-full leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:border-white sm:text-sm transition-colors"
            placeholder="Magic Search"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-5 text-white">
        <div className="flex items-center gap-2 font-semibold">
          <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          <span>364</span>
        </div>

        <button
          className="text-teal-100 hover:text-white transition-colors"
          aria-label="Help"
        >
          <HelpCircle className="w-6 h-6" />
        </button>

        <button
          className="rounded-full overflow-hidden w-8 h-8 border-2 border-white/40 hover:border-white transition-colors"
          aria-label="Account"
        >
          <img
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=80&h=80&fit=crop"
            alt="John's avatar"
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </div>
  );
}
