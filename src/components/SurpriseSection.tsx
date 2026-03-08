import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

const SurpriseSection = () => {
  const [showSurprise, setShowSurprise] = useState(false);

  return (
    <>
      <section className="py-24 px-6 bg-background text-center">
        <Sparkles className="text-gold mx-auto mb-4" size={32} />
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-8">
          One More Thing…
        </h2>
        <button
          onClick={() => setShowSurprise(true)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-deep-pink text-primary-foreground px-10 py-4 rounded-full font-body text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          <Heart size={20} fill="currentColor" />
          Click for a Surprise
        </button>
      </section>

      {/* Surprise overlay */}
      {showSurprise && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
          onClick={() => setShowSurprise(false)}
        >
          {/* Floating hearts */}
          {Array.from({ length: 30 }).map((_, i) => (
            <Heart
              key={i}
              className="absolute text-primary animate-surprise-heart pointer-events-none"
              size={16 + Math.random() * 30}
              fill="currentColor"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}

          <div className="relative z-10 bg-card/95 backdrop-blur-md rounded-3xl p-8 sm:p-12 mx-6 max-w-lg text-center border border-primary/20 shadow-2xl animate-fade-up">
            <Heart className="text-primary mx-auto mb-6" size={48} fill="currentColor" />
            <p className="text-xl sm:text-2xl font-serif italic text-foreground leading-relaxed">
              "You are capable of achieving anything.{" "}
              <span className="text-primary font-semibold">
                The world just hasn't caught up to your brilliance yet.
              </span>
              "
            </p>
            <p className="text-sm text-muted-foreground mt-6 font-body">
              Tap anywhere to close ♥
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default SurpriseSection;
