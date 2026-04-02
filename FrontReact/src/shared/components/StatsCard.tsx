import { Card } from "primereact/card";
import './StatsCard.css';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  severity?: "primary" | "success" | "info" | "warning" | "danger" | "help" | "secondary" | string;
  subtitle?: string;
}


 const colorMap:any = {
    primary: "var(--primary-color)",
    success: "var(--green-500)",
    info: "var(--blue-500)",
    warning: "var(--yellow-500)",
    danger: "var(--red-500)",
    help: "var(--purple-500)",
    secondary: "var(--bluegray-500)",
  };


export default function StatsCard({
  title,
  value,
  icon,
  severity ="primary",
  subtitle = "Live snapshot",
}: StatsCardProps) {
  
  return (
    <Card className="shadow-4 border-round-xl stats-card-hover"
    style={{ background: colorMap[severity], color: 'white', transition: 'transform 0.2s, box-shadow 0.2s' }}>
      <div className="flex justify-content-between align-items-center">
        
        {/* Left Section */}
        <div>
          <div className="text-sm opacity-80">{title}</div>
          <div className="text-4xl font-bold mt-2">{value}</div>
          <div className="text-sm mt-2 opacity-80">{subtitle}</div>
        </div>

        {/* Icon */}
        <i className={`pi ${icon} text-5xl opacity-50`}></i>
      </div>
    </Card>
  );
}
