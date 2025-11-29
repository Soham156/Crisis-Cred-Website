import { Card } from "@/components/ui/card";
import { Shield, Cpu, Users, Target, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const About = () => {
  const partners = [
    { name: "Press Information Bureau", type: "Government", icon: "🏛️" },
    { name: "World Health Organization", type: "International", icon: "🌍" },
    { name: "NDMA", type: "Government", icon: "🚨" },
    { name: "Ministry of Health", type: "Government", icon: "⚕️" },
  ];

  const timeline = [
    { year: "2024", title: "Foundation", description: "CrisisCred was founded with a mission to combat misinformation during crises" },
    { year: "2024", title: "WhatsApp Launch", description: "Launched our AI-powered WhatsApp verification service" },
    { year: "2025", title: "1M+ Verifications", description: "Reached milestone of 1 million fact-checks across India" },
    { year: "2025", title: "Government Partnership", description: "Official partnerships with PIB and NDMA" },
  ];

  const faqItems = [
    {
      question: "Is this service completely free for the public?",
      answer: "Yes! CrisisCred's WhatsApp verification service is completely free for the general public. We believe everyone deserves access to verified information during crises, regardless of their ability to pay.",
    },
    {
      question: "What are your official data sources?",
      answer: "We cross-reference all claims with trusted government and international organizations including the Press Information Bureau (PIB), World Health Organization (WHO), National Disaster Management Authority (NDMA), Ministry of Health, and other verified official sources.",
    },
    {
      question: "How does the AI verification work?",
      answer: "Our AI system uses natural language processing to understand claims, then cross-references them with our real-time database of official sources. The system considers context, timing, and geography to provide accurate fact-checks. All results are verified against multiple sources before being sent to users.",
    },
    {
      question: "How can my organization partner with you?",
      answer: "We welcome partnerships with government agencies, newsrooms, and public health organizations. Please contact us at enterprise@crisiscred.org to discuss how we can work together to combat misinformation in your jurisdiction.",
    },
  ];

  return (
    <div className="min-h-screen py-16 relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-96 mesh-bg opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <h1 className="text-6xl md:text-7xl font-extrabold mb-8 gradient-text">Our Mission</h1>
          </ScrollReveal>

          {/* Mission Statement */}
          <ScrollReveal delay={0.1}>
            <Card className="p-10 mb-16 hero-gradient text-primary-foreground shadow-2xl rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="flex items-start gap-6 relative z-10">
                <div className="bg-primary-foreground/20 rounded-2xl p-4">
                  <Target className="h-14 w-14 flex-shrink-0" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-6">What We Do</h2>
                  <p className="text-xl leading-relaxed">
                    To use artificial intelligence to reduce panic, prevent harm, and save lives during crises by providing fast, accessible, and verified information to the people of India.
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          {/* Why We Exist */}
          <ScrollReveal delay={0.2}>
            <section className="mb-16">
              <h2 className="text-4xl font-bold mb-8">Why We Exist</h2>
              <div className="prose prose-lg max-w-none space-y-6">
                <p className="text-muted-foreground text-lg leading-relaxed">
                  During crises—whether natural disasters, health emergencies, or civil unrest—misinformation spreads faster than facts. False rumors can cause panic, lead to poor decisions, and even cost lives.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  CrisisCred was founded to address this critical gap. We believe that everyone deserves access to accurate, verified information, especially when it matters most.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  By combining cutting-edge artificial intelligence with trusted official sources, we empower individuals, communities, and institutions to make informed decisions during times of crisis.
                </p>
              </div>
            </section>
          </ScrollReveal>

          {/* Timeline */}
          <ScrollReveal delay={0.25}>
            <section className="mb-16">
              <h2 className="text-4xl font-bold mb-8 text-center">Our Journey</h2>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-primary/50 to-primary/20"></div>

                <div className="space-y-12">
                  {timeline.map((item, index) => (
                    <div key={index} className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                      <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                        <Card className="p-6 glass-card hover:shadow-card-hover transition-all duration-500">
                          <p className="text-3xl font-bold text-primary mb-2">{item.year}</p>
                          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                          <p className="text-muted-foreground">{item.description}</p>
                        </Card>
                      </div>
                      <div className="relative z-10">
                        <div className="w-6 h-6 bg-primary rounded-full border-4 border-background shadow-lg"></div>
                      </div>
                      <div className="flex-1"></div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Technology */}
          <ScrollReveal delay={0.3}>
            <section className="mb-16">
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl w-20 h-20 flex items-center justify-center flex-shrink-0">
                  <Cpu className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-4xl font-bold mb-4">Our Technology</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    CrisisCred is powered by a sophisticated AI agent that analyzes content and cross-references it with a real-time database of trusted sources.
                  </p>
                </div>
              </div>

              <Card className="p-8 mb-8 glass-card rounded-2xl">
                <h3 className="font-bold mb-6 text-2xl">How Our AI Works:</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors">
                    <div className="bg-primary/10 rounded-lg p-2">
                      <Shield className="h-6 w-6 text-primary flex-shrink-0" />
                    </div>
                    <div>
                      <strong className="text-foreground text-lg">Content Analysis:</strong>
                      <p className="mt-1">Natural language processing to understand claims and context</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors">
                    <div className="bg-primary/10 rounded-lg p-2">
                      <Shield className="h-6 w-6 text-primary flex-shrink-0" />
                    </div>
                    <div>
                      <strong className="text-foreground text-lg">Source Verification:</strong>
                      <p className="mt-1">Cross-referencing with official databases from PIB, WHO, NDMA, and other trusted authorities</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors">
                    <div className="bg-primary/10 rounded-lg p-2">
                      <Shield className="h-6 w-6 text-primary flex-shrink-0" />
                    </div>
                    <div>
                      <strong className="text-foreground text-lg">Real-Time Updates:</strong>
                      <p className="mt-1">Continuous monitoring of official announcements and emergency alerts</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors">
                    <div className="bg-primary/10 rounded-lg p-2">
                      <Shield className="h-6 w-6 text-primary flex-shrink-0" />
                    </div>
                    <div>
                      <strong className="text-foreground text-lg">Contextual Understanding:</strong>
                      <p className="mt-1">Regional and temporal context for accurate fact-checking</p>
                    </div>
                  </li>
                </ul>
              </Card>

              <p className="text-muted-foreground text-lg">
                Our system is designed to be fast, accurate, and accessible—delivering verified information in seconds through familiar platforms like WhatsApp.
              </p>
            </section>
          </ScrollReveal>

          {/* Partners */}
          <ScrollReveal delay={0.4}>
            <section className="mb-16">
              <div className="flex items-start gap-6 mb-8">
                <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl w-20 h-20 flex items-center justify-center flex-shrink-0">
                  <Users className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-4xl font-bold mb-4">Our Partners</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    We collaborate with trusted institutions to ensure the accuracy and reliability of our fact-checking service.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {partners.map((partner, index) => (
                  <Card key={index} className="p-8 hover:shadow-card-hover transition-all duration-500 hover:scale-105 glass-card group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{partner.icon}</div>
                        <div>
                          <h3 className="font-bold text-xl">{partner.name}</h3>
                          <p className="text-sm text-muted-foreground font-medium">{partner.type}</p>
                        </div>
                      </div>
                      <Shield className="h-8 w-8 text-muted-foreground/30 group-hover:text-primary/50 transition-colors" />
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </ScrollReveal>

          {/* Values */}
          <ScrollReveal delay={0.5}>
            <section className="mb-16">
              <h2 className="text-4xl font-bold mb-8 text-center">Our Values</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-8 glass-card hover:shadow-card-hover transition-all duration-500 hover:scale-105 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-primary/10 rounded-xl p-3 group-hover:bg-primary/20 transition-colors">
                      <CheckCircle2 className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-2xl">Accuracy First</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Every fact-check is verified against multiple trusted sources before publication
                  </p>
                </Card>
                <Card className="p-8 glass-card hover:shadow-card-hover transition-all duration-500 hover:scale-105 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-primary/10 rounded-xl p-3 group-hover:bg-primary/20 transition-colors">
                      <Users className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-2xl">Accessibility</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Information should be free and available to everyone, in every language
                  </p>
                </Card>
                <Card className="p-8 glass-card hover:shadow-card-hover transition-all duration-500 hover:scale-105 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-primary/10 rounded-xl p-3 group-hover:bg-primary/20 transition-colors">
                      <Shield className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-2xl">Transparency</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    We clearly cite our sources and explain our verification process
                  </p>
                </Card>
                <Card className="p-8 glass-card hover:shadow-card-hover transition-all duration-500 hover:scale-105 group">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="bg-primary/10 rounded-xl p-3 group-hover:bg-primary/20 transition-colors">
                      <Target className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-2xl">Independence</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Our fact-checking is objective and free from political or commercial influence
                  </p>
                </Card>
              </div>
            </section>
          </ScrollReveal>

          {/* FAQ Section */}
          <ScrollReveal delay={0.6}>
            <section>
              <h2 className="text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqItems.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="glass-card rounded-2xl px-6 border-0">
                    <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2 pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default About;
