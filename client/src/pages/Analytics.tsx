import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/DashboardLayout";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Globe,
  AlertTriangle,
  CheckCircle2,
  Download
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";

const Analytics = () => {
  const navigate = useNavigate();

  const topCategories = [
    { name: "Health Misinformation", count: 1245, percentage: 43, trend: "+12%" },
    { name: "Political Claims", count: 892, percentage: 31, trend: "+8%" },
    { name: "Financial Scams", count: 456, percentage: 16, trend: "-3%" },
    { name: "Technology Myths", count: 254, percentage: 10, trend: "+5%" }
  ];

  const regionalData = [
    { region: "Maharashtra", claims: 2847, falseRate: 34 },
    { region: "Delhi", claims: 2134, falseRate: 41 },
    { region: "Karnataka", claims: 1923, falseRate: 28 },
    { region: "Tamil Nadu", claims: 1756, falseRate: 31 },
    { region: "West Bengal", claims: 1543, falseRate: 38 }
  ];

  const platformData = [
    { platform: "WhatsApp", share: 45, color: "bg-green-500" },
    { platform: "Facebook", share: 28, color: "bg-blue-500" },
    { platform: "Twitter", share: 18, color: "bg-sky-500" },
    { platform: "Instagram", share: 9, color: "bg-pink-500" }
  ];

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Analytics Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">
              Comprehensive insights into misinformation patterns
            </p>
          </div>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/10 rounded-xl">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <Badge variant="secondary" className="text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12%
              </Badge>
            </div>
            <p className="text-3xl font-black mb-1">8,542</p>
            <p className="text-sm text-muted-foreground">Total Claims Analyzed</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-500/10 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <Badge variant="secondary" className="text-red-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8%
              </Badge>
            </div>
            <p className="text-3xl font-black mb-1">2,847</p>
            <p className="text-sm text-muted-foreground">False Claims Detected</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/10 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <Badge variant="secondary" className="text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +15%
              </Badge>
            </div>
            <p className="text-3xl font-black mb-1">4,923</p>
            <p className="text-sm text-muted-foreground">Verified True</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/10 rounded-xl">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <Badge variant="secondary" className="text-purple-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +23%
              </Badge>
            </div>
            <p className="text-3xl font-black mb-1">12.4M</p>
            <p className="text-sm text-muted-foreground">People Reached</p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Top Categories */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-purple-600" />
              Top Misinformation Categories
            </h2>
            <div className="space-y-6">
              {topCategories.map((category, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <p className="font-semibold">{category.name}</p>
                      <p className="text-sm text-muted-foreground">{category.count} claims</p>
                    </div>
                    <Badge variant={category.trend.startsWith("+") ? "destructive" : "secondary"}>
                      {category.trend}
                    </Badge>
                  </div>
                  <Progress value={category.percentage} className="h-3" />
                  <p className="text-xs text-muted-foreground mt-1">{category.percentage}% of total</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Regional Distribution */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Globe className="w-6 h-6 text-blue-600" />
              Regional Distribution
            </h2>
            <div className="space-y-4">
              {regionalData.map((region, idx) => (
                <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold">{region.region}</p>
                    <Badge variant="outline">{region.claims} claims</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">False Rate</span>
                      <span className="font-bold text-red-600">{region.falseRate}%</span>
                    </div>
                    <Progress value={region.falseRate} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Platform Distribution */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Platform Distribution</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {platformData.map((platform, idx) => (
              <div key={idx} className="text-center">
                <div className={`w-32 h-32 mx-auto rounded-full ${platform.color} flex items-center justify-center mb-4`}>
                  <span className="text-4xl font-black text-white">{platform.share}%</span>
                </div>
                <p className="font-semibold">{platform.platform}</p>
                <p className="text-sm text-muted-foreground">of misinformation spread</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
