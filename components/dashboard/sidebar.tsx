import { BarChart3, Home, Calendar, Users, Clock, Settings, FileText, Lightbulb } from "lucide-react";

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}

interface SidebarProps {
  items: MenuItem[];
}

export function Sidebar({ items }: SidebarProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "layout-dashboard":
        return <BarChart3 className="w-5 h-5" />;
      case "chart-bar":
        return <Home className="w-5 h-5" />;
      case "calendar":
        return <Calendar className="w-5 h-5" />;
      case "users":
        return <Users className="w-5 h-5" />;
      case "clock":
        return <Clock className="w-5 h-5" />;
      case "file-text":
        return <FileText className="w-5 h-5" />;
      case "lightbulb":
        return <Lightbulb className="w-5 h-5" />;
      case "settings":
      case "gear":
        return <Settings className="w-5 h-5" />;
      default:
        return <Home className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold">Seller Dashboard</h1>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-6">
        <ul className="space-y-2 px-3">
          {items.map((item) => (
            <li key={item.id}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {getIcon(item.icon)}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-6 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">R</span>
          </div>
          <div>
            <p className="text-sm font-medium text-white">Russell C.</p>
            <p className="text-xs text-slate-400">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
