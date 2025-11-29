import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  BarChart3,
  TrendingUp,
  Clock,
  FileText,
  Upload,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  HelpCircle,
  Menu,
  X
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";
  const userEmail = localStorage.getItem("userEmail") || "";

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const menuItems = [
    {
      title: "Main",
      items: [
        { icon: Search, label: "Verify Claim", path: "/verify-claim", badge: null },
        { icon: BarChart3, label: "Analytics", path: "/analytics", badge: null },
        { icon: TrendingUp, label: "Trends", path: "/trends", badge: "Hot" },
      ]
    },
    {
      title: "Data",
      items: [
        { icon: Clock, label: "History", path: "/history", badge: null },
        { icon: FileText, label: "Reports", path: "/reports", badge: null },
        { icon: Upload, label: "Batch Upload", path: "/batch-upload", badge: "New" },
      ]
    },
    {
      title: "System",
      items: [
        { icon: Settings, label: "Settings", path: "/settings", badge: null },
      ]
    }
  ];

  const isActive = (path: string) => location.pathname === path;

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-6 border-b ${collapsed ? "justify-center" : ""}`}>
        <div className="relative">
          <div className="absolute inset-0 bg-purple-500/30 blur-xl rounded-full"></div>
          <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-xl">
            <Shield className="w-6 h-6 text-white" />
          </div>
        </div>
        {!collapsed && (
          <div>
            <h2 className="font-black text-lg bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              CrisisCred
            </h2>
            <p className="text-xs text-muted-foreground">AI Verification</p>
          </div>
        )}
      </div>

      {/* User Profile */}
      <div className={`px-4 py-4 border-b ${collapsed ? "text-center" : ""}`}>
        <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-blue-600 text-white font-bold">
              {userName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{userName}</p>
              <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((section, idx) => (
          <div key={idx} className="mb-6">
            {!collapsed && (
              <h3 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                {section.title}
              </h3>
            )}
            <div className="space-y-1 px-2">
              {section.items.map((item, itemIdx) => (
                <Link
                  key={itemIdx}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive(item.path)
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                      : "text-muted-foreground hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-foreground"
                  } ${collapsed ? "justify-center" : ""}`}
                >
                  <item.icon className={`w-5 h-5 ${isActive(item.path) ? "" : "group-hover:scale-110 transition-transform"}`} />
                  {!collapsed && (
                    <>
                      <span className="flex-1 font-medium">{item.label}</span>
                      {item.badge && (
                        <Badge variant="secondary" className="text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="border-t p-4 space-y-2">
        <Button
          variant="ghost"
          className={`w-full ${collapsed ? "px-2" : "justify-start"}`}
          onClick={() => navigate("/help")}
        >
          <HelpCircle className="w-5 h-5" />
          {!collapsed && <span className="ml-3">Help & Support</span>}
        </Button>
        <Button
          variant="ghost"
          className={`w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 ${collapsed ? "px-2" : "justify-start"}`}
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="ml-3">Logout</span>}
        </Button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-slate-800 border-2 border-border rounded-full items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-lg"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-lg">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-lg bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              CrisisCred
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white dark:bg-slate-900 border-r border-border z-40 transition-all duration-300 flex flex-col ${
          collapsed ? "w-20" : "w-72"
        } ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-72"
        } pt-16 lg:pt-0`}
      >
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
