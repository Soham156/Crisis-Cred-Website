import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Search,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  BarChart3,
  Zap,
  Brain,
  Target,
  Activity,
  ArrowUpRight,
  ArrowRight,
  Users,
  FileText,
  Calendar,
  Upload
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";
  const [currentTime, setCurrentTime] = useState(new Date());

  // Check authentication
  const isAuthenticated = localStorage.getItem("isAuthenticated");
  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      label: "Total Verifications",
      value: "12,847",
      change: "+12.5%",
      trend: "up",
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
      link: "/history"
    },
    {
      label: "False Claims",
      value: "4,321",
      change: "+8.3%",
      trend: "up",
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-500/10",
      link: "/analytics"
    },
    {
      label: "Accuracy Rate",
      value: "98.7%",
      change: "+2.1%",
      trend: "up",
      icon: Target,
      color: "text-green-600",
      bgColor: "bg-green-500/10",
      link: "/analytics"
    },
    {
      label: "Active Users",
      value: "24.5K",
      change: "+23.4%",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-500/10",
      link: "/analytics"
    }
  ];

  const quickActions = [
    {
      title: "Verify Claim",
      description: "Check any claim instantly",
      icon: Search,
      gradient: "from-blue-500 to-cyan-500",
      link: "/verify-claim"
    },
    {
      title: "View Analytics",
      description: "Detailed insights & reports",
      icon: BarChart3,
      gradient: "from-purple-500 to-pink-500",
      link: "/analytics"
    },
    {
      title: "Trending Topics",
      description: "Latest misinformation trends",
      icon: TrendingUp,
      gradient: "from-orange-500 to-red-500",
      link: "/trends"
    },
    {
      title: "History",
      description: "Past verifications",
      icon: Clock,
      gradient: "from-green-500 to-emerald-500",
      link: "/history"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      claim: "Drinking hot water prevents COVID-19",
      verdict: "False",
      truthScore: 12,
      time: "5 mins ago"
    },
    {
      id: 2,
      claim: "New government relief scheme announced",
      verdict: "True",
      truthScore: 89,
      time: "12 mins ago"
    },
    {
      id: 3,
      claim: "5G towers cause health problems",
      verdict: "False",
      truthScore: 8,
      time: "18 mins ago"
    }
  ];

  const alerts = [
    {
      id: 1,
      title: "High Misinformation Activity",
      description: "COVID-19 vaccine claims increased by 45%",
      severity: "high",
      time: "2 hours ago"
    },
    {
      id: 2,
      title: "New Trending Topic",
      description: "Election fraud claims spreading rapidly",
      severity: "medium",
      time: "4 hours ago"
    }
  ];

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl sticky top-0 z-30 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black mb-1">
                Welcome back, <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{userName}</span>
              </h1>
              <p className="text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <Button 
              onClick={() => navigate("/verify-claim")}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg"
              size="lg"
            >
              <Zap className="w-5 h-5 mr-2" />
              Verify New Claim
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <Card 
              key={idx} 
              className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => navigate(stat.link)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50 dark:to-slate-900 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge variant="secondary" className="text-green-600">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    {stat.change}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-black">{stat.value}</p>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <Card className="lg:col-span-2 p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Zap className="w-6 h-6 text-purple-600" />
              Quick Actions
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(action.link)}
                  className="group relative p-6 rounded-xl border-2 border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 hover:shadow-xl text-left overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <action.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                    <ArrowRight className="w-5 h-5 mt-3 text-muted-foreground group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Alerts */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                Alerts
              </h2>
              <Badge variant="destructive">{alerts.length}</Badge>
            </div>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border-l-4 ${
                    alert.severity === "high" 
                      ? "border-red-500 bg-red-50 dark:bg-red-950/20" 
                      : "border-orange-500 bg-orange-50 dark:bg-orange-950/20"
                  }`}
                >
                  <h4 className="font-semibold mb-1">{alert.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {alert.time}
                  </span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4" onClick={() => navigate("/trends")}>
              View All Alerts
            </Button>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Activity className="w-6 h-6 text-blue-600" />
              Recent Activity
            </h2>
            <Button variant="outline" onClick={() => navigate("/history")}>
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all cursor-pointer hover:shadow-md group"
                onClick={() => navigate("/history")}
              >
                <div className={`p-2 rounded-lg ${
                  item.verdict === "True" ? "bg-green-500/10" : "bg-red-500/10"
                }`}>
                  {item.verdict === "True" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold line-clamp-1 group-hover:text-purple-600 transition-colors">
                    {item.claim}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <Badge variant={item.verdict === "True" ? "default" : "destructive"} className={item.verdict === "True" ? "bg-green-500" : ""}>
                      {item.verdict}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black">{item.truthScore}%</p>
                  <p className="text-xs text-muted-foreground">Truth Score</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* AI System Status */}
        <Card className="p-6 mt-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 border-purple-200 dark:border-purple-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AI System Status</h3>
                <p className="text-sm text-muted-foreground">All agents operational</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <Badge variant="secondary" className="bg-green-500/20 text-green-700">
                Active
              </Badge>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            {[
              { name: "Claim Extractor", load: 45 },
              { name: "Evidence Retriever", load: 67 },
              { name: "Fact Verifier", load: 82 },
              { name: "Sentiment Analyzer", load: 34 }
            ].map((agent, idx) => (
              <div key={idx} className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-2">
                  <svg className="transform -rotate-90 w-20 h-20">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-slate-200 dark:text-slate-700"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${2 * Math.PI * 36}`}
                      strokeDashoffset={`${2 * Math.PI * 36 * (1 - agent.load / 100)}`}
                      className="text-purple-600 transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{agent.load}%</span>
                  </div>
                </div>
                <p className="text-sm font-medium">{agent.name}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
