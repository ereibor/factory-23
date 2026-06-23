import { ChevronRight } from "lucide-react";
import { ProfileRing } from "./ProfileRing";
import { StatList } from "./StatList";
import { PerformanceCharts } from "./PerformanceCharts";
export function DashboardContent() {
  return (
    <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        {/* Top Section: Greeting & Profile */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          {/* Left: Greeting & Stats */}
          <div className="flex-1 w-full">
            <h1 className="text-4xl font-bold text-indigo-950 mb-4">
              Hi John!
            </h1>

            <div className="flex items-center gap-6 mb-8">
              <h2 className="text-2xl font-semibold text-indigo-900">
                Here are your statistics
              </h2>
              <button className="flex items-center gap-2 bg-indigo-900 hover:bg-indigo-800 text-white px-4 py-2 rounded-xl transition-colors font-medium">
                <ChevronRight className="w-4 h-4" />
                This Week
              </button>
            </div>

            <StatList />
          </div>

          {/* Right: Profile Ring */}
          <div className="w-full lg:w-auto flex justify-center lg:justify-end">
            <ProfileRing />
          </div>
        </div>

        {/* Bottom Section: Charts */}
        <PerformanceCharts />
      </div>
    </div>
  );
}
