import { Menu, Calendar, Bell } from "lucide-react";
export function RightRail() {
  const items = [
    {
      icon: Menu,
      label: "Menu",
    },
    {
      icon: Calendar,
      label: "Calendar",
    },
    {
      icon: Bell,
      label: "Notifications",
    },
  ];

  return (
    <div className="w-14 flex-shrink-0 bg-teal-700 flex flex-col items-center pt-5 gap-6">
      {items.map(({ icon: Icon, label }) => (
        <button
          key={label}
          aria-label={label}
          className="text-teal-100 hover:text-white transition-colors"
        >
          <Icon className="w-5 h-5" />
        </button>
      ))}
    </div>
  );
}
