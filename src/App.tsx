import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { DashboardContent } from "./components/DashboardContent";
import { RightRail } from "./components/RightRail";
import { useState } from "react";
export function App() {
  const [menuToggled, setMenuToggled] = useState(false);

  function toggleMenu() {
    setMenuToggled(!menuToggled);
  }

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans">
      <Sidebar menuToggled={menuToggled} />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar />
        <div className="flex flex-1 min-h-0">
          <DashboardContent />
          <RightRail menuToggled={menuToggled} setMenuToggled={toggleMenu} />
        </div>
      </div>
    </div>
  );
}
