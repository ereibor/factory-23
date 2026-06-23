import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { DashboardContent } from "./components/DashboardContent";
import { RightRail } from "./components/RightRail";
export function App() {
  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar />
        <div className="flex flex-1 min-h-0">
          <DashboardContent />
          <RightRail />
        </div>
      </div>
    </div>
  );
}
