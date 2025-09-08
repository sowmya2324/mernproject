import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  change?: string;
  changeType?: "positive" | "negative";
}

export default function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  change = "+12% increase",
  changeType = "positive" 
}: StatsCardProps) {
  return (
    <Card className="task-card-hover cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-foreground">{title}</h3>
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="text-3xl font-bold text-foreground mb-2">
          {value}
        </div>
        <div className={`text-sm flex items-center gap-1 ${
          changeType === "positive" ? "text-green-600" : "text-red-600"
        }`}>
          <span className="text-xs">↑</span>
          <span>{change}</span>
        </div>
      </CardContent>
    </Card>
  );
}
