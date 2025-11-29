import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Radio, TrendingUp, Shield, Users, BarChart3 } from "lucide-react";

const Authorities = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              The CrisisCred Dashboard
            </h1>
            <p className="text-xl mb-8 text-primary-foreground/90">
              From Reactive to Proactive Crisis Communication
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Feature 1 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Real-Time Situational Awareness
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Track emerging rumors in your jurisdiction before they go viral. Our AI-powered system monitors social media, messaging apps, and public reports to identify misinformation in real-time.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Geographic heat maps of rumor spread</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Early warning alerts for trending misinformation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Source tracking and virality metrics</span>
                  </li>
                </ul>
              </div>
              <Card className="bg-secondary p-8">
                <div className="aspect-video bg-card rounded-lg flex items-center justify-center">
                  <MapPin className="h-24 w-24 text-muted-foreground" />
                </div>
                <p className="text-sm text-center text-muted-foreground mt-4">
                  Interactive Dashboard Preview
                </p>
              </Card>
            </div>

            {/* Feature 2 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <Card className="bg-secondary p-8 md:order-1">
                <div className="aspect-video bg-card rounded-lg flex items-center justify-center">
                  <Radio className="h-24 w-24 text-muted-foreground" />
                </div>
                <p className="text-sm text-center text-muted-foreground mt-4">
                  Broadcasting Interface
                </p>
              </Card>
              <div className="md:order-2">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Radio className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Rapid & Trusted Broadcasting
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Generate and push verified advisories to the public and media instantly. Build trust through consistent, authoritative communication.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Multi-channel distribution (SMS, WhatsApp, social media)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Pre-approved message templates for speed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Reach metrics and engagement tracking</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Data-Driven Insights
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Understand misinformation patterns to inform your public communications strategy. Make decisions based on real data, not assumptions.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Trend analysis and pattern recognition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Demographic insights on rumor vulnerability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Impact reports and effectiveness metrics</span>
                  </li>
                </ul>
              </div>
              <Card className="bg-secondary p-8">
                <div className="aspect-video bg-card rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-24 w-24 text-muted-foreground" />
                </div>
                <p className="text-sm text-center text-muted-foreground mt-4">
                  Analytics Dashboard
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Who Uses It */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Trusted By</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="p-6 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Government Agencies</h3>
                <p className="text-sm text-muted-foreground">
                  State and national disaster management authorities
                </p>
              </Card>
              <Card className="p-6 text-center">
                <Radio className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">News Organizations</h3>
                <p className="text-sm text-muted-foreground">
                  Leading newsrooms and fact-checking units
                </p>
              </Card>
              <Card className="p-6 text-center">
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Public Health Departments</h3>
                <p className="text-sm text-muted-foreground">
                  Health authorities combating medical misinformation
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              See how CrisisCred can transform your crisis communication strategy
            </p>
            <Button size="lg" className="text-lg px-8">
              Request a Demo
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Contact us at enterprise@crisiscred.org
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Authorities;
