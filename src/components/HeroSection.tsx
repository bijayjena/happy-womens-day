import { Heart } from "lucide-react";

const particles = Array.from({ length: 15 }, (_, i) => i);

const HeroSection = () => {
  const scrollDown = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-soft-pink via-background to-lavender">
      {/* Floating particles */}
      {particles.map((i) => (
        <div
          key={i}
          className="absolute animate-float-particle pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDuration: `${4 + Math.random() * 6}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          <Heart
            className="text-primary/30"
            size={12 + Math.random() * 20}
            fill="currentColor"
          />
        </div>
      ))}

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div className="inline-block mb-6">
          <Heart className="text-primary mx-auto" size={48} fill="currentColor" />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-tight mb-6">
          Happy Women's Day,{" "}
          <span className="text-primary italic">My Strongest Woman</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground font-body max-w-xl mx-auto mb-10">
          Today isn't just about celebrating women.{" "}
          <span className="text-foreground font-medium">It's about celebrating YOU.</span>
        </p>
        <button
          onClick={scrollDown}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-body text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          <Heart size={18} fill="currentColor" />
          Why You Are Special
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
