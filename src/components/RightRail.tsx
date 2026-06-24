import { Menu, Calendar, Bell } from "lucide-react";
export function RightRail({
  menuToggled,
  setMenuToggled,
}: {
  menuToggled: boolean;
  setMenuToggled: (value: boolean) => void;
}) {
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
  console.log("menuToggled in RightRail:", menuToggled);
  return (
    <div className="w-14 flex-shrink-0 bg-teal-700 flex flex-col items-center pt-5 gap-6">
      {items.map(({ icon: Icon, label }) => (
        <button
          onClick={
            label === "Menu" ? () => setMenuToggled(!menuToggled) : undefined
          }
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
