import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ActivityChart() {
  const activityData = [
    { day: "S", value: 40 },
    { day: "M", value: 60 },
    { day: "T", value: 70 },
    { day: "W", value: 30 },
    { day: "T", value: 100 },
    { day: "F", value: 25 },
    { day: "S", value: 15 },
  ];

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">Activity</h3>
          <Select defaultValue="this-week">
            <SelectTrigger className="w-32" data-testid="select-activity-period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="last-week">Last Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        {/* Activity Chart */}
        <div className="h-48 flex items-end justify-between gap-2 mb-4">
          {activityData.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-2 flex-1">
              <div className="bg-primary/20 rounded-t w-full h-16 flex items-end">
                <div 
                  className="bg-primary rounded-t w-full transition-all duration-500" 
                  style={{ height: `${item.value}%` }}
                ></div>
              </div>
              <span className="text-xs text-muted-foreground">{item.day}</span>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">15</div>
          <div className="text-sm text-muted-foreground">Tasks completed this week</div>
        </div>
      </CardContent>
    </Card>
  );
}
