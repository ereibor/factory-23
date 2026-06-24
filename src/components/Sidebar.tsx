import {
  Home,
  Search,
  Users,
  Building2,
  List,
  Mail,
  Phone,
  UserPlus,
  CheckSquare,
  Settings,
  ChevronDown,
  ChevronLeft,
  Cloud,
} from "lucide-react";
import { useState } from "react";

export function Sidebar({ menuToggled }: { menuToggled: boolean }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  function toggleSidebar() {
    setIsCollapsed(!isCollapsed);
  }

  return (
    <>
      {isCollapsed ? null : (
        <div
          className={`${menuToggled ? "flex" : "hidden lg:flex"} w-64 h-screen bg-gradient-to-b from-teal-500 to-teal-900 text-white flex-col relative flex-shrink-0}`}
        >
          {/* Logo */}
          <div className="p-6 flex items-center gap-1 text-2xl font-bold tracking-wider">
            <span>FACT</span>
            <Cloud className="w-6 h-6 text-cyan-300 fill-cyan-300" />
            <span>RY 23</span>
          </div>

          {/* Collapse Button */}
          <button
            onClick={toggleSidebar}
            className="absolute -right-3 top-20 bg-teal-600 rounded-full p-1 shadow-md"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6 custom-scrollbar">
            {/* Dashboard */}
            <div>
              <a
                href="#"
                className="flex items-center gap-3 px-4 py-2 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
              >
                <Home className="w-5 h-5" />
                Dashboard
              </a>
            </div>

            {/* Lead Search */}
            <div>
              <div className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-100 uppercase tracking-wider mb-1">
                <ChevronDown className="w-4 h-4" />
                Lead Search
              </div>
              <div className="space-y-1">
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <Search className="w-4 h-4" />
                  Discover
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <Users className="w-4 h-4" />
                  People
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <Building2 className="w-4 h-4" />
                  Company
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <List className="w-4 h-4" />
                  List
                </a>
              </div>
            </div>

            {/* Engage */}
            <div>
              <div className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-teal-100 uppercase tracking-wider mb-1">
                <ChevronDown className="w-4 h-4" />
                Engage
              </div>
              <div className="space-y-1">
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <Mail className="w-4 h-4" />
                  Mails
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <Phone className="w-4 h-4" />
                  Calls
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <UserPlus className="w-4 h-4" />
                  Leads
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors ml-4"
                >
                  <CheckSquare className="w-4 h-4" />
                  Tasks
                </a>
              </div>
            </div>

            {/* Magic Button */}
            <div className="px-4 py-4">
              <button className="w-full py-2 px-4 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center gap-2 text-orange-400 font-bold hover:bg-white/20 transition-colors">
                <span className="text-orange-500">🪄</span> MAGIC
              </button>
            </div>
          </div>

          {/* Settings */}
          <div className="p-4 mt-auto">
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2 text-teal-50 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5" />
              Settings
            </a>
          </div>
        </div>
      )}
    </>
  );
}
