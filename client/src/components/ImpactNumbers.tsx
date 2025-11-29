import AnimatedCounter from "./AnimatedCounter";
import ScrollReveal from "./ScrollReveal";
import { TrendingUp, MapPin, CheckCircle2 } from "lucide-react";

const ImpactNumbers = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: 10000,
      suffix: "+",
      label: "Rumors Analyzed",
    },
    {
      icon: MapPin,
      value: 5,
      label: "Cities Actively Monitored",
    },
    {
      icon: CheckCircle2,
      value: 99.8,
      suffix: "%",
      decimals: 1,
      label: "Verification Accuracy",
    },
  ];

  return (
    <section className="py-20 hero-gradient text-primary-foreground">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Impact in Numbers
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.2}>
              <div className="text-center">
                <div className="bg-primary-foreground/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
                <p className="mt-2 text-lg text-primary-foreground/90">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactNumbers;
