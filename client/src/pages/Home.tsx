import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Zap,
  Brain,
  Search,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Globe,
  Users,
  BarChart3,
  FileText,
  Image as ImageIcon,
  Mic,
  Upload,
  Target,
  Activity
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Verification",
      description: "Advanced multi-agent AI system analyzes claims with 98.7% accuracy",
      gradient: "from-purple-500 to-blue-500"
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get verification results in seconds, not hours",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Verify claims in English, Hindi, and Marathi",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: TrendingUp,
      title: "Trend Detection",
      description: "Track misinformation patterns and emerging threats",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const inputFormats = [
    {
      icon: FileText,
      title: "Text Messages",
      description: "Paste any text claim"
    },
    {
      icon: ImageIcon,
      title: "Images",
      description: "Upload screenshots"
    },
    {
      icon: Mic,
      title: "Voice Notes",
      description: "Audio transcription"
    },
    {
      icon: Upload,
      title: "Batch Upload",
      description: "Multiple claims at once"
    }
  ];

  const stats = [
    { value: "12.8K+", label: "Claims Verified", icon: Activity },
    { value: "98.7%", label: "Accuracy Rate", icon: Target },
    { value: "24.5K", label: "Active Users", icon: Users },
    { value: "Real-time", label: "Analysis", icon: Zap }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Submit Claim",
      description: "Enter text, upload image, or record voice",
      icon: Upload
    },
    {
      step: "2",
      title: "AI Analysis",
      description: "Multi-agent system verifies against trusted sources",
      icon: Brain
    },
    {
      step: "3",
      title: "Get Results",
      description: "Receive truth score, verdict, and verified sources",
      icon: CheckCircle2
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center text-white">
            {/* Badge */}
            <Badge className="mb-6 px-6 py-2 text-sm font-semibold bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              AI-Powered Misinformation Detection
            </Badge>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              Stop Crisis
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Misinformation
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Verify any claim instantly with our advanced AI system. Get truth scores, confidence ratings, and verified sources in seconds.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button
                size="lg"
                onClick={() => navigate("/signup")}
                className="text-lg px-10 py-7 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-2xl font-bold shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                <Zap className="w-5 h-5 mr-2" />
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/about")}
                className="text-lg px-10 py-7 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 rounded-2xl font-bold transition-all duration-300"
              >
                Learn More
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <p className="text-3xl md:text-4xl font-black mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-2 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200">
              <Shield className="w-4 h-4 mr-2 inline" />
              Powerful Features
            </Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              Why Choose CrisisCred?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced AI technology meets user-friendly design
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {features.map((feature, idx) => (
              <Card key={idx} className="p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-purple-300 dark:hover:border-purple-700">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
              <Brain className="w-4 h-4 mr-2 inline" />
              Simple Process
            </Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to verify any claim
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {howItWorks.map((item, idx) => (
              <div key={idx} className="relative">
                <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-6 text-white text-2xl font-black shadow-lg">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
                {idx < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-purple-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Input Formats */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 px-4 py-2 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200">
              <Upload className="w-4 h-4 mr-2 inline" />
              Multi-Format Support
            </Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              Verify Any Format
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Text, images, voice notes, or batch uploads
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {inputFormats.map((format, idx) => (
              <Card key={idx} className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <format.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{format.title}</h3>
                <p className="text-sm text-muted-foreground">{format.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;
