import { Award } from "lucide-react";
export function StatList() {
  const stats = [
    {
      label: "New lists",
      value: 112,
      color: "text-pink-500",
      bg: "bg-pink-100",
    },
    {
      label: "New leads",
      value: 42,
      color: "text-teal-500",
      bg: "bg-teal-100",
    },
    {
      label: "New Mails",
      value: 12,
      color: "text-yellow-400",
      bg: "bg-yellow-100",
    },
  ];

  return (
    <div className="space-y-4 mt-6">
      {stats.map((stat, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="relative">
            <Award className={`w-8 h-8 ${stat.color}`} strokeWidth={2.5} />
            {/* Little ribbon tails could be added here, but Award icon is close enough */}
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-indigo-900">
              {stat.value}
            </span>
            <span className="text-xl font-semibold text-indigo-900">
              {stat.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
