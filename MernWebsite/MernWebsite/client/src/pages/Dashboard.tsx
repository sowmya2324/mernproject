import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import StatsCard from "@/components/dashboard/StatsCard";
import CalendarWidget from "@/components/dashboard/CalendarWidget";
import ActivityChart from "@/components/dashboard/ActivityChart";
import TaskCard from "@/components/tasks/TaskCard";
import MentorCard from "@/components/mentors/MentorCard";
import { Play, CheckCircle, FolderOpen } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { type Task, type Mentor } from "@shared/schema";

interface DashboardStats {
  runningTasks: number;
  completedTasks: number;
  totalProjects: number;
}

export default function Dashboard() {
  const { user } = useAuth();

  const { data: stats } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: mentors = [] } = useQuery<Mentor[]>({
    queryKey: ["/api/mentors"],
  });

  // Get current running task and upcoming tasks
  const runningTask = tasks.find((task) => task.status === "in_progress");
  const upcomingTasks = tasks.filter((task) => task.status !== "done").slice(0, 2);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1 p-8 bg-background">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-foreground mb-2">
              Hi, {user?.fullName}
            </h1>
            <p className="text-muted-foreground">Let's finish your tasks today!</p>
          </div>

          {/* Stats and Calendar Row */}
          <div className="grid grid-cols-12 gap-6 mb-8">
            {/* Task Statistics */}
            <div className="col-span-8 grid grid-cols-3 gap-4">
              <StatsCard
                title="Running Tasks"
                value={stats?.runningTasks || 0}
                icon={Play}
                change="+12% increase"
                changeType="positive"
              />
              <StatsCard
                title="Completed"
                value={stats?.completedTasks || 0}
                icon={CheckCircle}
                change="+8% increase"
                changeType="positive"
              />
              <StatsCard
                title="Total Projects"
                value={stats?.totalProjects || 0}
                icon={FolderOpen}
                change="+5% increase"
                changeType="positive"
              />
            </div>

            {/* Calendar Widget */}
            <div className="col-span-4">
              <CalendarWidget />
            </div>
          </div>

          {/* Current Task and Activity */}
          <div className="grid grid-cols-12 gap-6 mb-8">
            {/* Current Running Task */}
            <div className="col-span-8">
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-4">Current Running Task</h3>
                {runningTask ? (
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-xl p-6 border border-blue-100 dark:border-blue-800/20">
                    <TaskCard task={runningTask} />
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No running tasks at the moment</p>
                  </div>
                )}
              </div>
            </div>

            {/* Activity Chart */}
            <div className="col-span-4">
              <ActivityChart />
            </div>
          </div>

          {/* Mentors and Upcoming Tasks */}
          <div className="grid grid-cols-12 gap-6">
            {/* Monthly Mentors */}
            <div className="col-span-4">
              <div className="bg-card rounded-xl p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-4">Monthly Mentors</h3>
                
                {mentors.length > 0 && (
                  <div className="mb-6">
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 rounded-xl p-4 border border-yellow-100 dark:border-yellow-800/20">
                      <MentorCard mentor={mentors[0]} />
                    </div>
                  </div>
                )}

                {mentors.slice(1, 3).map((mentor) => (
                  <div key={mentor.id} className="mb-4">
                    <MentorCard mentor={mentor} />
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="col-span-8">
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-foreground">Upcoming Tasks</h3>
                  <button 
                    className="text-primary hover:text-primary/80 text-sm font-medium"
                    data-testid="button-view-all-tasks"
                  >
                    View All
                  </button>
                </div>
                
                <div className="space-y-4">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-xl border border-blue-100 dark:border-blue-800/20">
                      <TaskCard task={task} />
                    </div>
                  ))}
                  
                  {upcomingTasks.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No upcoming tasks</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
