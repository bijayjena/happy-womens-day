import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-16 px-6 bg-gradient-to-t from-soft-pink/40 to-background text-center">
    <div className="flex justify-center gap-2 mb-6">
      {[16, 20, 24, 20, 16].map((size, i) => (
        <Heart
          key={i}
          className="text-primary/50 animate-float-particle"
          size={size}
          fill="currentColor"
          style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${3 + i}s` }}
        />
      ))}
    </div>
    <p className="text-xl sm:text-2xl font-serif italic text-foreground">
      Happy Women's Day to the woman who inspires me every day.
    </p>
    <p className="text-sm text-muted-foreground font-body mt-4">Made with ♥ for Nanu by Biju</p>
  </footer>
);

export default Footer;
