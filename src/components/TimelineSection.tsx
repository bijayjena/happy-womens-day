import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Send, BookOpen, Sun, Trophy } from "lucide-react";

const milestones = [
  {
    icon: Send,
    title: "Trying Again and Again",
    desc: "Every application you sent was an act of courage. You didn't let silence or rejection stop you from reaching for more.",
  },
  {
    icon: BookOpen,
    title: "Preparing for Interviews",
    desc: "The hours of research, the practice, the nerves — you faced it all head-on, determined to show the world what you're made of.",
  },
  {
    icon: Sun,
    title: "Staying Hopeful",
    desc: "Even on the hardest days, you found a reason to keep believing. That hope is your superpower.",
  },
  {
    icon: Trophy,
    title: "Never Giving Up",
    desc: "Through every setback, you chose to keep going. That choice is what separates dreamers from achievers — and you are both.",
  },
];

const TimelineSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-background">
      <div ref={ref} className={`max-w-3xl mx-auto transition-all duration-1000 ${visible ? "animate-fade-up" : "opacity-0 translate-y-8"}`}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground text-center mb-16">
          Your <span className="text-primary italic">Journey</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 via-lavender to-gold/40" />

          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div key={i} className="relative flex gap-6 sm:gap-8">
                <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center shrink-0 shadow-md">
                  <m.icon className="text-primary" size={22} />
                </div>
                <div className="pt-2 sm:pt-3">
                  <h3 className="text-lg sm:text-xl font-serif font-semibold text-foreground mb-2">
                    {m.title}
                  </h3>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl sm:text-2xl font-serif italic text-primary">
            "Your struggles don't define you —{" "}
            <span className="font-semibold">your persistence does.</span>"
          </p>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
