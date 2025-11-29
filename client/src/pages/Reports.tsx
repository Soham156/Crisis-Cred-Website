import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Download,
  FileText,
  BarChart3,
  TrendingUp,
  Globe,
  Share2,
  Mail
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const Reports = () => {
  const navigate = useNavigate();
  const [reportType, setReportType] = useState("summary");
  const [dateRange, setDateRange] = useState("7days");
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTemplates = [
    {
      id: "summary",
      title: "Summary Report",
      description: "Overview of all verifications and key metrics",
      icon: FileText,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "detailed",
      title: "Detailed Analysis",
      description: "In-depth analysis with charts and breakdowns",
      icon: BarChart3,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "trends",
      title: "Trends Report",
      description: "Misinformation trends and patterns",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500"
    },
    {
      id: "regional",
      title: "Regional Report",
      description: "Geographic distribution and regional insights",
      icon: Globe,
      color: "from-green-500 to-emerald-500"
    }
  ];

  const recentReports = [
    {
      id: 1,
      title: "Weekly Summary - Nov 20-27",
      type: "Summary Report",
      date: "Nov 27, 2025",
      size: "2.4 MB",
      format: "PDF"
    },
    {
      id: 2,
      title: "Detailed Analysis - November",
      type: "Detailed Analysis",
      date: "Nov 25, 2025",
      size: "5.8 MB",
      format: "PDF"
    },
    {
      id: 3,
      title: "Trends Report - Q4 2025",
      type: "Trends Report",
      date: "Nov 20, 2025",
      size: "3.2 MB",
      format: "PDF"
    }
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.success("Report generated successfully!");
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground text-lg">
            Generate comprehensive reports and export data
          </p>
        </div>

        {/* Report Generator */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-purple-500 to-blue-600 text-white border-0 shadow-2xl">
          <h2 className="text-2xl font-bold mb-6">Generate New Report</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label className="text-white mb-2 block">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary Report</SelectItem>
                  <SelectItem value="detailed">Detailed Analysis</SelectItem>
                  <SelectItem value="trends">Trends Report</SelectItem>
                  <SelectItem value="regional">Regional Report</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-white mb-2 block">Date Range</Label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className="bg-white text-purple-600 hover:bg-white/90 font-bold flex-1"
              size="lg"
            >
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  <Download className="w-5 h-5 mr-2" />
                  Generate Report
                </>
              )}
            </Button>
            <Button
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-white/20"
              size="lg"
            >
              <Mail className="w-5 h-5 mr-2" />
              Email Report
            </Button>
          </div>
        </Card>

        {/* Report Templates */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Report Templates</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reportTemplates.map((template) => (
              <Card
                key={template.id}
                className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 group"
                onClick={() => setReportType(template.id)}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <template.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{template.title}</h3>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Reports</h2>
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{report.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <Badge variant="outline">{report.type}</Badge>
                      <span className="text-sm text-muted-foreground">{report.date}</span>
                      <span className="text-sm text-muted-foreground">{report.size}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
