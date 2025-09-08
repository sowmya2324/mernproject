import { Link, useLocation } from "wouter";
import { 
  BarChart3, 
  CheckSquare, 
  Users, 
  MessageSquare, 
  Settings, 
  HardDrive 
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Progress } from "@/components/ui/progress";

export default function Sidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { icon: BarChart3, label: "Overview", path: "/" },
    { icon: CheckSquare, label: "Tasks", path: "/tasks" },
    { icon: Users, label: "Mentors", path: "/mentors" },
    { icon: MessageSquare, label: "Messages", path: "/messages" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  return (
    <div className="sidebar-gradient w-80 min-h-screen p-6 text-white flex-shrink-0">
      {/* Logo and Brand */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <CheckSquare className="text-white w-5 h-5" />
        </div>
        <span className="font-semibold text-xl">TaskFlow Vista</span>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3 mb-8 p-3 rounded-lg bg-black/20">
        <img 
          src={user?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"}
          alt={user?.fullName || "User"} 
          className="w-12 h-12 rounded-full object-cover" 
        />
        <div>
          <div className="font-medium">{user?.fullName}</div>
          <div className="text-sm text-gray-300">{user?.role}</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <div 
                className={`nav-item px-4 py-3 rounded-lg cursor-pointer flex items-center gap-3 ${
                  isActive ? 'active' : ''
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Storage Usage */}
      <div className="mt-auto pt-8">
        <div className="bg-black/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Storage</span>
            <span className="text-sm text-gray-300">68%</span>
          </div>
          <Progress value={68} className="h-2 mb-2" />
          <div className="text-xs text-gray-400">6.8 GB of 10 GB used</div>
        </div>
        
        <button 
          onClick={logout}
          className="w-full mt-4 px-4 py-2 text-sm bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
          data-testid="button-logout"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
