import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Clock, Users } from "lucide-react";
import { type Task } from "@shared/schema";

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const priorityColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800", 
  high: "bg-orange-100 text-orange-800",
  urgent: "bg-red-100 text-red-800",
};

const statusColors = {
  todo: "bg-gray-100 text-gray-800",
  in_progress: "bg-blue-100 text-blue-800",
  review: "bg-purple-100 text-purple-800", 
  done: "bg-green-100 text-green-800",
};

export default function TaskCard({ task, onClick }: TaskCardProps) {
  const timeSpentHours = Math.floor((task.timeSpent || 0) / 60);
  const timeSpentMinutes = (task.timeSpent || 0) % 60;
  const estimatedHours = Math.floor((task.estimatedTime || 0) / 60);
  const estimatedMinutes = (task.estimatedTime || 0) % 60;

  const daysLeft = task.dueDate 
    ? Math.ceil((new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <Card 
      className="task-card-hover cursor-pointer" 
      onClick={onClick}
      data-testid={`task-card-${task.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center">
            <div className="w-8 h-8 bg-primary/40 rounded-lg"></div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-foreground">{task.title}</h4>
              <Badge className={priorityColors[task.priority as keyof typeof priorityColors]}>
                {task.priority}
              </Badge>
            </div>
            
            <div className="text-sm text-muted-foreground mb-2">{task.category}</div>
            
            <div className="flex items-center gap-4 mb-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-foreground">Progress</span>
                <span className="text-primary font-semibold">{task.progress || 0}%</span>
              </div>
              <div className="w-24 bg-secondary/50 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full progress-bar" 
                  style={{ width: `${task.progress || 0}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                {daysLeft !== null && (
                  <span>{daysLeft} Days Left</span>
                )}
                <Badge className={statusColors[task.status as keyof typeof statusColors]}>
                  {task.status.replace('_', ' ')}
                </Badge>
              </div>
              
              <div className="flex -space-x-1">
                {/* Placeholder team member avatars */}
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face" 
                  alt="Team member"
                  className="w-6 h-6 rounded-full border border-white object-cover" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" 
                  alt="Team member"
                  className="w-6 h-6 rounded-full border border-white object-cover" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" 
                  alt="Team member"
                  className="w-6 h-6 rounded-full border border-white object-cover" 
                />
              </div>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <div className="flex items-center gap-1 mb-1">
              <Clock className="w-3 h-3" />
              <span>
                {timeSpentHours}:{timeSpentMinutes.toString().padStart(2, '0')}/
                {estimatedHours}:{estimatedMinutes.toString().padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
