import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";

export const ngoSocials = [
  { icon: Instagram, label: "Instagram", url: "https://www.instagram.com/atalkamdhenusdl", color: "hover:text-pink-500" },
  { icon: Facebook, label: "Facebook", url: "https://www.facebook.com/atalkamdhenusdl", color: "hover:text-blue-600" },
  { icon: Twitter, label: "X (Twitter)", url: "https://x.com/atalkaamdhenu", color: "hover:text-foreground" },
  { icon: Youtube, label: "YouTube", url: "https://www.youtube.com/@Atalkaamdhenugausevasansthan", color: "hover:text-red-600" },
];

interface SocialLinksProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "default" | "light" | "card";
}

const sizeMap = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-6 w-6" };
const containerMap = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

const SocialLinks = ({ size = "md", className = "", variant = "default" }: SocialLinksProps) => {
  if (variant === "card") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {ngoSocials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${containerMap[size]} rounded-xl bg-primary/10 flex items-center justify-center text-primary ${s.color} hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110`}
            aria-label={s.label}
          >
            <s.icon className={sizeMap[size]} />
          </a>
        ))}
      </div>
    );
  }

  if (variant === "light") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {ngoSocials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${containerMap[size]} rounded-xl bg-cream/10 flex items-center justify-center text-cream/60 hover:text-gold hover:bg-cream/20 transition-all duration-300 hover:scale-110`}
            aria-label={s.label}
          >
            <s.icon className={sizeMap[size]} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {ngoSocials.map((s) => (
        <a
          key={s.label}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-muted-foreground ${s.color} transition-colors duration-200`}
          aria-label={s.label}
        >
          <s.icon className={sizeMap[size]} />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
