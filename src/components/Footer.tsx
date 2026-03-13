import { Link } from "react-router-dom";
import { Phone, MapPin, Heart, ArrowUp, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import SocialLinks from "./SocialLinks";
import logo from "@/assets/logo.jpg";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const Footer = () => {
  const { lang } = useLanguage();

  return (
    <footer className="bg-earth text-cream">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">

             <img 
               src={logo} 
               alt="Atal Kaamdhenu Logo" 
               className="w-12 h-12 rounded-full object-cover" />
            
              <div>
                <div className="font-display font-bold text-lg text-gold">
                  {lang === "hi" ? "अटल कामधेनु" : "Atal Kaamdhenu"}
                </div>
                <div className="text-xs font-body opacity-60 tracking-wider uppercase">
                  {lang === "hi" ? "गौसेवा संस्थान" : "Gauseva Sansthan"}
                </div>
              </div>
            </div>
            <p className="text-sm opacity-60 font-body leading-relaxed mb-5">
              {lang === "hi"
                ? "2017 से घायल, बीमार और बेसहारा गौवंश की सेवा में समर्पित। 10+ शहरों में कार्यरत।"
                : "Dedicated to the service of injured, sick and destitute cattle since 2017. Active in 10+ cities."}
            </p>
            <SocialLinks variant="light" size="sm" />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-gold">
              {t(translations.footer.quickLinks, lang)}
            </h4>
            <div className="space-y-2.5 font-body text-sm">
              {[
                { to: "/", label: translations.nav.home },
                { to: "/about", label: translations.nav.about },
                { to: "/our-work", label: translations.nav.work },
                { to: "/goals", label: translations.nav.goals },
                { to: "/team", label: translations.nav.team },
                { to: "/gallery", label: translations.nav.gallery },
                { to: "/stories", label: translations.nav.stories },
                { to: "/volunteer", label: translations.nav.volunteer },
                { to: "/faq", label: translations.nav.faq },
                { to: "/donate", label: translations.nav.donate },
                { to: "/contact", label: translations.nav.contact },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block opacity-60 hover:opacity-100 hover:text-gold transition-all hover:translate-x-1 duration-200"
                >
                  → {t(link.label, lang)}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-gold">
              {t(translations.footer.contactUs, lang)}
            </h4>
            <div className="space-y-3 font-body text-sm">
              {helplines.map((num) => (
                <a key={num} href={`tel:${num}`} className="flex items-center gap-2 opacity-60 hover:opacity-100 hover:text-gold transition-all">
                  <Phone className="h-3.5 w-3.5 text-primary" /> {num}
                </a>
              ))}
              <div className="flex items-start gap-2 opacity-60 mt-4">
                <MapPin className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <span>{t(translations.contact.location, lang)}</span>
              </div>
            </div>
          </div>

          {/* Tagline */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-gold">
              {lang === "hi" ? "हमारा संकल्प" : "Our Resolve"}
            </h4>
            <p className="font-body text-sm opacity-60 italic leading-relaxed mb-6">
              "{t(translations.footer.tagline, lang)}"
            </p>
            <div className="bg-primary/20 rounded-xl p-4 text-center">
              <p className="text-xl font-display font-bold text-gold">
                {t(translations.donate.tagline, lang)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs opacity-40 font-body flex items-center gap-1">
            {t(translations.footer.copyright, lang)}
            <Heart className="h-3 w-3 text-primary fill-primary" />
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs opacity-40 font-body flex items-center gap-1">
              {lang === "hi" ? "डेवलप्ड बाय" : "Developed by"}{" "}
              <a
                href="https://www.instagram.com/d.rishabh64"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-primary transition-colors font-semibold inline-flex items-center gap-1"
              >
                Rishabh <Instagram className="h-3 w-3" />
              </a>
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1 text-xs opacity-40 hover:opacity-80 transition-opacity font-body"
            >
              <ArrowUp className="h-3 w-3" /> {lang === "hi" ? "ऊपर जाएं" : "Back to Top"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
