import { Link } from "react-router-dom";
import { Phone, MapPin, Heart, ArrowUp, Instagram, Mail } from "lucide-react";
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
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
            <p className="text-xs font-body font-semibold text-gold/90 mb-2">
              M/S. Atal Kaamdhenu Gausewa Sansthan
            </p>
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

          {/* Policies & Info */}
          <div>
            <h4 className="font-display text-lg font-bold mb-5 text-gold">
              {lang === "hi" ? "नीतियाँ एवं जानकारी" : "Policies & Info"}
            </h4>
            <div className="space-y-2.5 font-body text-sm">
              {[
                { to: "/about", hi: "हमारे बारे में (About Us)", en: "About Us" },
                { to: "/contact", hi: "संपर्क करें (Contact Us)", en: "Contact Us" },
                { to: "/privacy-policy", hi: "गोपनीयता नीति (Privacy Policy)", en: "Privacy Policy" },
                { to: "/terms-and-conditions", hi: "नियम एवं शर्तें (Terms & Conditions)", en: "Terms & Conditions" },
                { to: "/refund-policy", hi: "रिफंड नीति (Refund Policy)", en: "Refund Policy" },
                { to: "/cancellation-policy", hi: "रद्दीकरण नीति (Cancellation Policy)", en: "Cancellation Policy" },
                { to: "/return-policy", hi: "रिटर्न नीति (Return Policy)", en: "Return Policy" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block opacity-60 hover:opacity-100 hover:text-gold transition-all hover:translate-x-1 duration-200"
                >
                  → {lang === "hi" ? item.hi : item.en}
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
              <a
                href="tel:+919340503534"
                className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-gold transition-all font-semibold"
              >
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" /> +91 9340503534
              </a>
              <a
                href="mailto:gauravbharat10@gmail.com"
                className="flex items-center gap-2 opacity-80 hover:opacity-100 hover:text-gold transition-all break-all"
              >
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" /> gauravbharat10@gmail.com
              </a>
              <div className="flex items-start gap-2 opacity-75 pt-1">
                <MapPin className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <span className="leading-relaxed">
                  134/3 Kalyanpur, Shahdol, Tehsil Sohagpur, District Shahdol, Madhya Pradesh, India - 484001
                </span>
              </div>
              <div className="pt-2 border-t border-cream/10 space-y-2">
                <span className="text-xs uppercase tracking-wider opacity-50 block">
                  {lang === "hi" ? "24×7 रेस्क्यू हेल्पलाइन" : "24×7 Rescue Helplines"}
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                  {helplines.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num}`}
                      className="text-xs opacity-60 hover:opacity-100 hover:text-gold transition-all"
                    >
                      {num}
                    </a>
                  ))}
                </div>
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
