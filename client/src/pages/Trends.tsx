import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/DashboardLayout";
import {
  TrendingUp,
  AlertTriangle,
  Clock,
  Flame,
  Activity
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Trends = () => {
  const navigate = useNavigate();

  const trendingTopics = [
    {
      id: 1,
      topic: "COVID-19 Vaccine Side Effects",
      claims: 1247,
      falseRate: 78,
      velocity: "Very High",
      timeframe: "Last 24 hours",
      status: "critical"
    },
    {
      id: 2,
      topic: "Government Relief Schemes",
      claims: 892,
      falseRate: 45,
      velocity: "High",
      timeframe: "Last 48 hours",
      status: "warning"
    },
    {
      id: 3,
      topic: "5G Technology Health Risks",
      claims: 654,
      falseRate: 92,
      velocity: "Medium",
      timeframe: "Last week",
      status: "critical"
    },
    {
      id: 4,
      topic: "Election Fraud Claims",
      claims: 543,
      falseRate: 67,
      velocity: "High",
      timeframe: "Last 3 days",
      status: "warning"
    },
    {
      id: 5,
      topic: "Natural Disaster Predictions",
      claims: 432,
      falseRate: 88,
      velocity: "Medium",
      timeframe: "Last week",
      status: "critical"
    }
  ];

  const emergingThreats = [
    {
      title: "Deepfake Videos Surge",
      description: "AI-generated fake videos increasing by 340% this month",
      severity: "high",
      affectedRegions: ["Maharashtra", "Delhi", "Karnataka"]
    },
    {
      title: "Financial Scam Messages",
      description: "Fake banking messages targeting senior citizens",
      severity: "critical",
      affectedRegions: ["All India"]
    },
    {
      title: "Health Misinformation Spike",
      description: "False cure claims spreading rapidly on WhatsApp",
      severity: "high",
      affectedRegions: ["Kerala", "Tamil Nadu", "West Bengal"]
    }
  ];

  const getVelocityColor = (velocity: string) => {
    if (velocity === "Very High") return "text-red-600 bg-red-500/10";
    if (velocity === "High") return "text-orange-600 bg-orange-500/10";
    return "text-yellow-600 bg-yellow-500/10";
  };

  const getStatusColor = (status: string) => {
    if (status === "critical") return "bg-red-500";
    if (status === "warning") return "bg-orange-500";
    return "bg-yellow-500";
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Misinformation Trends
          </h1>
          <p className="text-muted-foreground text-lg">
            Real-time tracking of emerging misinformation patterns
          </p>
        </div>

        {/* Trending Topics */}
        <Card className="p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-500/10 rounded-xl">
              <Flame className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Trending Misinformation Topics</h2>
              <p className="text-sm text-muted-foreground">Most active false claims right now</p>
            </div>
          </div>

          <div className="space-y-4">
            {trendingTopics.map((topic, idx) => (
              <div
                key={topic.id}
                className="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border-l-4"
                style={{ borderColor: getStatusColor(topic.status) }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-black text-muted-foreground">#{idx + 1}</span>
                      <h3 className="text-xl font-bold">{topic.topic}</h3>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge variant="outline">{topic.claims} claims</Badge>
                      <Badge className={getVelocityColor(topic.velocity)}>
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {topic.velocity} Velocity
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {topic.timeframe}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">False Rate</p>
                    <p className="text-3xl font-black text-red-600">{topic.falseRate}%</p>
                  </div>
                  <div className="p-4 bg-white dark:bg-slate-900 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Status</p>
                    <Badge
                      variant="destructive"
                      className={topic.status === "critical" ? "bg-red-500" : "bg-orange-500"}
                    >
                      {topic.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Emerging Threats */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-orange-500/10 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Emerging Threats</h2>
              <p className="text-sm text-muted-foreground">New patterns detected by AI</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {emergingThreats.map((threat, idx) => (
              <div
                key={idx}
                className="p-6 bg-gradient-to-br from-slate-50 to-red-50 dark:from-slate-800 dark:to-red-950 rounded-xl border-2 border-red-200 dark:border-red-800"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-5 h-5 text-red-600" />
                  <Badge
                    variant="destructive"
                    className={threat.severity === "critical" ? "bg-red-500" : "bg-orange-500"}
                  >
                    {threat.severity}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold mb-2">{threat.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{threat.description}</p>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-2">Affected Regions:</p>
                  <div className="flex flex-wrap gap-2">
                    {threat.affectedRegions.map((region, ridx) => (
                      <Badge key={ridx} variant="outline" className="text-xs">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Trends;
