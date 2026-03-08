import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Heart, Flame, Sparkles, Shield, Star } from "lucide-react";

const cards = [
  {
    icon: Shield,
    title: "Your Strength",
    message:
      "You carry so much with grace. Even when the weight feels unbearable, you stand tall. That is strength most people only dream of.",
  },
  {
    icon: Flame,
    title: "Your Determination",
    message:
      "You never stop trying. Rejection after rejection, you dust yourself off and go again. That fire in you? It's unstoppable.",
  },
  {
    icon: Heart,
    title: "Your Kind Heart",
    message:
      "Despite everything, you still care deeply. You still give love freely. The world needs more hearts like yours.",
  },
  {
    icon: Sparkles,
    title: "Your Courage",
    message:
      "It takes real bravery to keep going when the path is uncertain. You do it every single day, and I'm in awe of you.",
  },
  {
    icon: Star,
    title: "Your Dreams",
    message:
      "You dream big and work hard to make them real. Never let anyone dim that light — your dreams are worth every effort.",
  },
];

const AdmireSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-soft-pink/30">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-1000 ${visible ? "animate-fade-up" : "opacity-0 translate-y-8"}`}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground text-center mb-16">
          Things I <span className="text-primary italic">Admire</span> About You
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="group relative bg-card rounded-2xl p-8 border border-border cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 animate-glow-pulse"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <card.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500 overflow-hidden">
                  {card.message}
                </p>
                <span className="text-xs text-primary/60 mt-2 group-hover:opacity-0 transition-opacity font-body">
                  Hover to read more ♥
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdmireSection;
