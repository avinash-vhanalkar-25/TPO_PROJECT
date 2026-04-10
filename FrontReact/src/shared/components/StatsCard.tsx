import './StatsCard.css';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  severity?: "primary" | "success" | "info" | "warning" | "danger" | "help" | "secondary" | string;
  subtitle?: string;
}

const colorMap: any = {
  primary: "bg-[#3b82f6]",
  success: "bg-[#4ade80]",  // Soft green matching screenshot
  info: "bg-[#3b82f6]",     // Blue matching training sessions
  warning: "bg-[#fbbf24]",  // Yellow matching placement rate
  danger: "bg-[#ef4444]",
  help: "bg-[#b861cc]",     // Proper purple for total students
  secondary: "bg-[#64748b]",
};

export default function StatsCard({
  title,
  value,
  icon,
  severity = "primary",
  subtitle = "Live snapshot",
}: StatsCardProps) {
  
  return (
    <div className={`${colorMap[severity] || colorMap.primary} text-white rounded-xl p-4 md:p-5 shadow-lg flex justify-between items-center transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] cursor-default`}>
      <div className="flex flex-col">
        <div className="text-xs font-medium opacity-90 tracking-wide mb-1">{title}</div>
        <div className="text-3xl font-bold tracking-wider">{value}</div>
        <div className="text-[10px] mt-3 opacity-80 flex items-center gap-1">
          {subtitle}
        </div>
      </div>
      <i className={`pi ${icon} text-4xl opacity-40 ml-4`}></i>
    </div>
  );
}
