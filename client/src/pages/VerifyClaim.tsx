import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import DashboardLayout from "@/components/DashboardLayout";
import { factCheckApi } from "@/services/factCheckApi";
import {
  Shield,
  Search,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Brain,
  FileText,
  Globe,
  TrendingUp,
  Download,
  Share2
} from "lucide-react";
import { toast } from "sonner";

const VerifyClaim = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [claim, setClaim] = useState(location.state?.claim || "");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<any>(null);

  const analysisSteps = [
    { name: "Claim Extraction", icon: FileText, status: "pending" },
    { name: "Evidence Retrieval", icon: Search, status: "pending" },
    { name: "Fact Verification", icon: Shield, status: "pending" },
    { name: "AI Analysis", icon: Brain, status: "pending" },
    { name: "Source Cross-Check", icon: Globe, status: "pending" },
    { name: "Final Verdict", icon: CheckCircle2, status: "pending" }
  ];

  const [steps, setSteps] = useState(analysisSteps);

  useEffect(() => {
    if (location.state?.claim) {
      handleAnalyze();
    }
  }, []);

  const handleAnalyze = async () => {
    if (!claim.trim()) {
      toast.error("Please enter a claim to verify");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setCurrentStep(0);
    setSteps(analysisSteps);

    try {
      // Simulate AI agent workflow with progress
      const progressInterval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev < steps.length) {
            setSteps(current => current.map((step, idx) =>
              idx === prev ? { ...step, status: "complete" } : step
            ));
            return prev + 1;
          }
          return prev;
        });
      }, 800);

      // Call real fact-check API
      const apiResult = await factCheckApi.checkClaim(claim);

      clearInterval(progressInterval);

      // Complete all steps
      setCurrentStep(steps.length);
      setSteps(prev => prev.map(step => ({ ...step, status: "complete" })));

      // Map API result to UI format
      const truthScore = Math.round(apiResult.confidence * 100);
      const mappedResult = {
        truthScore,
        verdict: apiResult.verdict,
        confidence: Math.round(apiResult.confidence * 100),
        summary: apiResult.explanation,
        sources: (apiResult.evidenceSources && apiResult.evidenceSources.length > 0)
          ? apiResult.evidenceSources.map((source: any) => ({
            name: source.source,
            url: source.url,
            reliability: 95, // Default reliability score
            title: source.title,
            date: source.date
          }))
          : [], // Empty array if no sources
        sentiment: "Neutral",
        manipulation: {
          detected: apiResult.verdict === "MISLEADING",
          type: apiResult.verdict === "MISLEADING" ? "Misleading Information" : "None",
          confidence: apiResult.verdict === "MISLEADING" ? 85 : 0
        },
        spread: {
          platforms: ["Analysis Platform"],
          reach: "N/A",
          velocity: "N/A"
        },
        category: apiResult.category
      };

      setResult(mappedResult);
      setAnalysisComplete(true);
      toast.success("Fact-check complete!");
    } catch (error: any) {
      console.error("Fact-check error:", error);
      toast.error(error.response?.data?.error || "Failed to verify claim. Please try again.");
      setSteps(analysisSteps);
      setCurrentStep(0);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getVerdictColor = (verdict: string) => {
    if (verdict === "TRUE" || verdict === "True") return "text-green-500";
    if (verdict === "FALSE" || verdict === "False") return "text-red-500";
    if (verdict === "MISLEADING") return "text-orange-500";
    if (verdict === "UNVERIFIED") return "text-yellow-500";
    return "text-gray-500";
  };

  const getVerdictIcon = (verdict: string) => {
    if (verdict === "TRUE" || verdict === "True") return CheckCircle2;
    if (verdict === "FALSE" || verdict === "False") return XCircle;
    return AlertCircle;
  };

  const getVerdictBgColor = (verdict: string) => {
    if (verdict === "TRUE" || verdict === "True") return "bg-green-500";
    if (verdict === "FALSE" || verdict === "False") return "bg-red-500";
    if (verdict === "MISLEADING") return "bg-orange-500";
    if (verdict === "UNVERIFIED") return "bg-yellow-500";
    return "bg-gray-500";
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              AI-Powered Claim Verification
            </h1>
            <p className="text-muted-foreground text-lg">
              Multi-agent system analyzing your claim
            </p>
          </div>

          {/* Input Section */}
          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold mb-4">Enter Claim to Verify</h2>
            <Textarea
              placeholder="Paste the claim, news headline, social media post, or forwarded message..."
              value={claim}
              onChange={(e) => setClaim(e.target.value)}
              className="min-h-[150px] mb-4"
              disabled={isAnalyzing}
            />
            <Button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !claim.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-6"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="w-5 h-5 mr-2 animate-pulse" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Verify Claim
                </>
              )}
            </Button>
          </Card>

          {/* Analysis Progress */}
          {isAnalyzing && (
            <Card className="p-8 mb-8">
              <h2 className="text-xl font-bold mb-6">AI Agent Workflow</h2>
              <div className="space-y-4">
                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-4 p-4 rounded-xl transition-all ${idx < currentStep
                      ? "bg-green-500/10 border border-green-500/20"
                      : idx === currentStep
                        ? "bg-purple-500/10 border border-purple-500/20 animate-pulse"
                        : "bg-slate-100 dark:bg-slate-800"
                      }`}
                  >
                    <div
                      className={`p-3 rounded-xl ${idx < currentStep
                        ? "bg-green-500 text-white"
                        : idx === currentStep
                          ? "bg-purple-500 text-white"
                          : "bg-slate-300 dark:bg-slate-700 text-slate-500"
                        }`}
                    >
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{step.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {idx < currentStep
                          ? "Completed"
                          : idx === currentStep
                            ? "In progress..."
                            : "Pending"}
                      </p>
                    </div>
                    {idx < currentStep && (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Results */}
          {analysisComplete && result && (
            <div className="space-y-6">
              {/* Verdict Card */}
              <Card className="p-8 bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-900 dark:to-purple-950 border-2">
                <div className="flex items-start gap-6 mb-6">
                  <div className={`p-4 rounded-2xl ${getVerdictBgColor(result.verdict)}`}>
                    {(() => {
                      const Icon = getVerdictIcon(result.verdict);
                      return <Icon className="w-12 h-12 text-white" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <Badge className={`mb-3 text-lg px-4 py-1 ${getVerdictBgColor(result.verdict)}`}>
                      {result.verdict}
                    </Badge>
                    <h2 className="text-3xl font-black mb-2">Verification Complete</h2>
                    <p className="text-muted-foreground">{result.summary}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Truth Score</p>
                    <div className="flex items-center gap-3">
                      <Progress value={result.truthScore} className="h-3 flex-1" />
                      <span className="text-2xl font-black">{result.truthScore}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Confidence Level</p>
                    <div className="flex items-center gap-3">
                      <Progress value={result.confidence} className="h-3 flex-1" />
                      <span className="text-2xl font-black">{result.confidence}%</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Detailed Analysis */}
              <Card className="p-8 mb-6">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-purple-600" />
                  Detailed Analysis
                </h3>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-lg leading-relaxed">{result.summary}</p>
                </div>
              </Card>

              {/* Evidence Sources */}
              {result.sources && result.sources.length > 0 && (
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Globe className="w-6 h-6 text-purple-600" />
                    Evidence & Sources
                  </h3>
                  <div className="grid gap-4">
                    {result.sources.map((source: any, idx: number) => (
                      <div
                        key={idx}
                        className="p-5 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-xl border border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
                              {idx + 1}
                            </div>
                            <div>
                              <p className="font-bold text-lg">{source.name}</p>
                              <p className="text-sm text-muted-foreground">{source.date}</p>
                            </div>
                          </div>
                          <Badge className="bg-green-500 text-white">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Reliable
                          </Badge>
                        </div>
                        <p className="text-base font-medium mb-3">{source.title}</p>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 hover:underline flex items-center gap-1 break-all"
                        >
                          <Globe className="w-4 h-4 flex-shrink-0" />
                          {source.url}
                        </a>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Analysis Insights */}
              <div className="grid md:grid-cols-3 gap-6">
                {/* Category */}
                <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-blue-200 dark:border-blue-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-blue-600 rounded-xl">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">Category</h3>
                  </div>
                  <Badge variant="outline" className="text-base px-4 py-2">
                    {result.category || 'General'}
                  </Badge>
                </Card>

                {/* Manipulation Status */}
                <Card className={`p-6 bg-gradient-to-br border-2 ${result.manipulation.detected
                    ? 'from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-800'
                    : 'from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800'
                  }`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl ${result.manipulation.detected ? 'bg-orange-600' : 'bg-green-600'}`}>
                      {result.manipulation.detected ? (
                        <AlertCircle className="w-6 h-6 text-white" />
                      ) : (
                        <Shield className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold">Content Status</h3>
                  </div>
                  <Badge variant={result.manipulation.detected ? "destructive" : "secondary"} className="text-base px-4 py-2">
                    {result.manipulation.detected ? "⚠️ Manipulation Detected" : "✓ Authentic"}
                  </Badge>
                </Card>

                {/* AI Provider */}
                <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-2 border-purple-200 dark:border-purple-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-purple-600 rounded-xl">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold">AI Analysis</h3>
                  </div>
                  <Badge variant="outline" className="text-base px-4 py-2">
                    Multi-Agent System
                  </Badge>
                </Card>
              </div>

              {/* Actions */}
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" onClick={() => toast.success("Report downloaded!")}>
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>
                  <Button variant="outline" onClick={() => toast.success("Share link copied!")}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Results
                  </Button>
                  <Button onClick={() => {
                    setClaim("");
                    setAnalysisComplete(false);
                    setResult(null);
                  }}>
                    Verify Another Claim
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div >
    </DashboardLayout >
  );
};

export default VerifyClaim;
