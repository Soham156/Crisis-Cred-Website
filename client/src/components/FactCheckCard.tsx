import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Share2, CheckCircle, XCircle } from "lucide-react";

interface FactCheckCardProps {
  id: string;
  myth: string;
  fact: string;
  category: string;
  date: string;
  region?: string;
}

const FactCheckCard = ({ myth, fact, category, date, region }: FactCheckCardProps) => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "CrisisCred Fact-Check",
        text: `MYTH: ${myth}\n\nFACT: ${fact}`,
      });
    }
  };

  return (
    <Card className="p-8 glass-card hover:shadow-card-hover transition-all duration-500 hover:scale-[1.03] group relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500"></div>

      <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline" className="text-sm px-3 py-1 font-semibold">
              {category}
            </Badge>
            {region && (
              <Badge variant="outline" className="text-sm px-3 py-1 font-semibold">
                📍 {region}
              </Badge>
            )}
          </div>

          <div className="space-y-4">
            <div className="bg-destructive/10 border-2 border-destructive/30 rounded-xl p-4 hover:border-destructive/50 transition-colors">
              <div className="flex items-start gap-3">
                <div className="bg-destructive/20 rounded-lg p-1.5">
                  <XCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                </div>
                <div>
                  <p className="text-xs font-bold text-destructive mb-2 tracking-wide">MYTH</p>
                  <p className="text-sm text-foreground leading-relaxed font-medium">{myth}</p>
                </div>
              </div>
            </div>

            <div className="bg-success/10 border-2 border-success/30 rounded-xl p-4 hover:border-success/50 transition-colors">
              <div className="flex items-start gap-3">
                <div className="bg-success/20 rounded-lg p-1.5">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                </div>
                <div>
                  <p className="text-xs font-bold text-success mb-2 tracking-wide">FACT</p>
                  <p className="text-sm text-foreground leading-relaxed font-medium">{fact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-5 border-t-2 relative z-10">
        <span className="text-sm text-muted-foreground font-medium">{date}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleShare}
          className="gap-2 hover:bg-primary/10 transition-all duration-300 hover:scale-105 rounded-lg px-4 py-2"
        >
          <Share2 className="h-4 w-4" />
          Share
        </Button>
      </div>
    </Card>
  );
};

export default FactCheckCard;
