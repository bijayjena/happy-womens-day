import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Heart } from "lucide-react";

const PersonalMessage = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background via-soft-pink/20 to-lavender/20">
      <div ref={ref} className={`max-w-2xl mx-auto text-center transition-all duration-1000 ${visible ? "animate-fade-up" : "opacity-0 translate-y-8"}`}>
        <Heart className="text-primary mx-auto mb-6" size={36} fill="currentColor" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-10">
          A Message <span className="text-primary italic">From My Heart</span>
        </h2>
        <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-border shadow-lg space-y-6 text-lg text-muted-foreground font-body leading-relaxed text-left">
          <p>My love,</p>
          <p>
            I know this journey hasn't been easy. I know there are days when you wonder if it's all
            worth it, when the waiting feels endless and the silence feels loud. But I need you to
            know something —{" "}
            <span className="text-foreground font-medium">
              you are so much stronger than you believe.
            </span>
          </p>
          <p>
            Every effort you've made matters. Every step you've taken, no matter how small, has
            brought you closer to where you're meant to be. The right opportunity isn't just coming —
            it's looking for someone exactly like you.
          </p>
          <p>
            <span className="text-foreground font-medium">I believe in you completely.</span> Not
            because I have to, but because I've watched you fight through things that would have
            broken most people. And here you are — still standing, still dreaming, still going.
          </p>
          <p>
            You are never alone in this. I am here — today, tomorrow, and every day after. Your
            dreams are my dreams, and I will walk beside you until every single one of them comes
            true.
          </p>
          <p className="text-primary font-serif text-xl italic text-center pt-4">
            With all my love, always ♥
          </p>
        </div>
      </div>
    </section>
  );
};

export default PersonalMessage;
