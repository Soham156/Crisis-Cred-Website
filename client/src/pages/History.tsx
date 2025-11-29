import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Download,
  Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const History = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const verificationHistory = [
    {
      id: 1,
      claim: "Drinking hot water prevents COVID-19 infection",
      verdict: "False",
      truthScore: 12,
      confidence: 98,
      date: "2025-03-15",
      time: "10:30 AM",
      category: "Health",
      sources: 12
    },
    {
      id: 2,
      claim: "New government relief scheme announced for farmers",
      verdict: "True",
      truthScore: 89,
      confidence: 94,
      date: "2025-03-15",
      time: "09:15 AM",
      category: "Government",
      sources: 8
    },
    {
      id: 3,
      claim: "5G towers cause health problems and spread diseases",
      verdict: "False",
      truthScore: 8,
      confidence: 99,
      date: "2025-03-14",
      time: "04:45 PM",
      category: "Technology",
      sources: 15
    },
    {
      id: 4,
      claim: "Earthquake predicted for next week in Delhi",
      verdict: "False",
      truthScore: 5,
      confidence: 97,
      date: "2025-03-14",
      time: "02:20 PM",
      category: "Disaster",
      sources: 10
    },
    {
      id: 5,
      claim: "WHO declares new health emergency",
      verdict: "Misleading",
      truthScore: 45,
      confidence: 87,
      date: "2025-03-14",
      time: "11:30 AM",
      category: "Health",
      sources: 9
    },
    {
      id: 6,
      claim: "Government announces tax relief for middle class",
      verdict: "True",
      truthScore: 92,
      confidence: 96,
      date: "2025-03-13",
      time: "03:15 PM",
      category: "Government",
      sources: 11
    },
    {
      id: 7,
      claim: "Drinking lemon water cures cancer",
      verdict: "False",
      truthScore: 3,
      confidence: 99,
      date: "2025-03-13",
      time: "01:45 PM",
      category: "Health",
      sources: 14
    },
    {
      id: 8,
      claim: "New education policy changes announced",
      verdict: "True",
      truthScore: 88,
      confidence: 93,
      date: "2025-03-13",
      time: "10:00 AM",
      category: "Education",
      sources: 7
    }
  ];

  const getVerdictIcon = (verdict: string) => {
    if (verdict === "True") return CheckCircle2;
    if (verdict === "False") return XCircle;
    return AlertCircle;
  };

  const getVerdictColor = (verdict: string) => {
    if (verdict === "True") return "text-green-500 bg-green-500/10";
    if (verdict === "False") return "text-red-500 bg-red-500/10";
    return "text-yellow-500 bg-yellow-500/10";
  };

  const filteredHistory = verificationHistory.filter(item => {
    const matchesSearch = item.claim.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === "all" || item.verdict.toLowerCase() === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Verification History
          </h1>
          <p className="text-muted-foreground text-lg">
            All your past claim verifications
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search claims..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterType === "all" ? "default" : "outline"}
                onClick={() => setFilterType("all")}
              >
                All
              </Button>
              <Button
                variant={filterType === "true" ? "default" : "outline"}
                onClick={() => setFilterType("true")}
                className={filterType === "true" ? "bg-green-500 hover:bg-green-600" : ""}
              >
                True
              </Button>
              <Button
                variant={filterType === "false" ? "default" : "outline"}
                onClick={() => setFilterType("false")}
                className={filterType === "false" ? "bg-red-500 hover:bg-red-600" : ""}
              >
                False
              </Button>
              <Button
                variant={filterType === "misleading" ? "default" : "outline"}
                onClick={() => setFilterType("misleading")}
                className={filterType === "misleading" ? "bg-yellow-500 hover:bg-yellow-600" : ""}
              >
                Misleading
              </Button>
            </div>
          </div>
        </Card>

        {/* History List */}
        <div className="space-y-4">
          {filteredHistory.map((item) => {
            const VerdictIcon = getVerdictIcon(item.verdict);
            return (
              <Card key={item.id} className="p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${getVerdictColor(item.verdict)}`}>
                    <VerdictIcon className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-2">{item.claim}</h3>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge
                            variant={item.verdict === "True" ? "default" : "destructive"}
                            className={
                              item.verdict === "True"
                                ? "bg-green-500"
                                : item.verdict === "False"
                                ? "bg-red-500"
                                : "bg-yellow-500"
                            }
                          >
                            {item.verdict}
                          </Badge>
                          <Badge variant="outline">{item.category}</Badge>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.date} at {item.time}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Truth Score</p>
                        <div className="flex items-center gap-2">
                          <Progress value={item.truthScore} className="h-2 flex-1" />
                          <span className="text-sm font-bold">{item.truthScore}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                        <div className="flex items-center gap-2">
                          <Progress value={item.confidence} className="h-2 flex-1" />
                          <span className="text-sm font-bold">{item.confidence}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Sources Checked</p>
                        <p className="text-sm font-bold">{item.sources} sources</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Download Report
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredHistory.length === 0 && (
          <Card className="p-12 text-center">
            <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-bold mb-2">No results found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default History;
