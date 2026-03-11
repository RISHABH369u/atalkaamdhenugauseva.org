import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "home" as const, path: "/" },
  { key: "about" as const, path: "/about" },
  { key: "work" as const, path: "/our-work" },
  { key: "goals" as const, path: "/goals" },
  { key: "team" as const, path: "/team" },
  { key: "gallery" as const, path: "/gallery" },
  { key: "stories" as const, path: "/stories" },
  { key: "volunteer" as const, path: "/volunteer" },
  { key: "donate" as const, path: "/donate" },
  { key: "contact" as const, path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const location = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="bg-earth text-primary-foreground text-xs py-1.5 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:9691567542" className="flex items-center gap-1 hover:text-gold transition-colors">
              <Phone className="h-3 w-3" /> 24×7: 9691567542
            </a>
            <span className="opacity-50">|</span>
            <span>{lang === "hi" ? "कल्याणपुर, शहडोल, म.प्र." : "Kalyanpur, Shahdol, M.P."}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>{lang === "hi" ? "जय गौमाता 🙏" : "Jai Gaumata 🙏"}</span>
          </div>
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-18">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                अ
              </div>
              <div className="hidden sm:block">
                <div className="text-base font-display font-bold text-foreground leading-tight">
                  {lang === "hi" ? "अटल कामधेनु" : "Atal Kaamdhenu"}
                </div>
                <div className="text-[10px] font-body text-muted-foreground tracking-wider uppercase">
                  {lang === "hi" ? "गौसेवा संस्थान" : "Gauseva Sansthan"}
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-semibold transition-all duration-200 font-body",
                    location.pathname === item.path
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {t(translations.nav[item.key], lang)}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLang}
                className="gap-1.5 font-body font-bold border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Globe className="h-4 w-4" />
                {lang === "hi" ? "EN" : "हिं"}
              </Button>

              <Button asChild size="sm" className="hidden md:inline-flex font-body font-bold">
                <Link to="/donate">{lang === "hi" ? "दान करें" : "Donate"}</Link>
              </Button>

              <button
                className="lg:hidden p-2 rounded-md hover:bg-muted"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {isOpen && (
            <div className="lg:hidden pb-4 border-t border-border mt-2 pt-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-4 py-3 rounded-lg text-base font-semibold transition-colors font-body",
                    location.pathname === item.path
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent"
                  )}
                >
                  {t(translations.nav[item.key], lang)}
                </Link>
              ))}
              <Link
                to="/donate"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 mt-2 rounded-lg text-base font-bold bg-primary text-primary-foreground text-center"
              >
                {lang === "hi" ? "❤️ दान करें" : "❤️ Donate Now"}
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
