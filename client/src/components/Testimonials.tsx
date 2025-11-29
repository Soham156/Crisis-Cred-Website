import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Testimonials = () => {
  const testimonials = [
    {
      quote: "CrisisCred has been an invaluable tool for our disaster response team. The real-time verification helps us make critical decisions with confidence.",
      author: "A. K. Singh",
      role: "Disaster Management Officer, Delhi",
    },
    {
      quote: "The speed and accuracy of their alerts help us communicate facts to the public faster than ever before. It's transformed our crisis communication.",
      author: "Priya Sharma",
      role: "Public Health Communicator, Mumbai",
    },
    {
      quote: "We've seen a significant reduction in panic-driven incidents since implementing CrisisCred's fact-checking service in our jurisdiction.",
      author: "Rajesh Kumar",
      role: "State Emergency Response Coordinator, Karnataka",
    },
  ];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Trusted by Leading Agencies
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            See how government agencies and organizations across India are using CrisisCred
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 0.2}>
              <Card className="p-8 h-full relative glass-card hover:shadow-card-hover transition-shadow">
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
