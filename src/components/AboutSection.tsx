import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
          visible ? "animate-fade-up" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-8">
          About the Woman I <span className="text-primary italic">Admire</span>
        </h2>
        <div className="space-y-6 text-lg text-muted-foreground font-body leading-relaxed">
          <p>
            You are the kind of woman who doesn't wait for the world to be fair — you show up anyway.
            Every application you send, every interview you prepare for, every morning you choose to
            try again… it all speaks to a strength most people will never understand.
          </p>
          <p>
            I see how hard you work. I see the late nights, the moments of doubt, the frustration
            when things don't go as planned. But I also see something you sometimes forget to see in
            yourself —{" "}
            <span className="text-foreground font-medium">
              an incredible woman who refuses to give up.
            </span>
          </p>
          <p>
            Your kindness hasn't faded despite the challenges. Your heart remains open, your dreams
            remain alive, and your courage continues to inspire everyone around you — especially me.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
