import { Link } from "react-router-dom";
import { Phone, MapPin, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const Footer = () => {
  const { lang } = useLanguage();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <p className="font-display text-lg italic opacity-80">
            "{t(translations.footer.tagline, lang)}"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold mb-4 text-primary">
              {lang === "hi" ? "अटल कामधेनु गौसेवा संस्थान" : "Atal Kaamdhenu Gauseva Sansthan"}
            </h3>
            <p className="text-sm opacity-70 font-body leading-relaxed">
              {lang === "hi"
                ? "घायल, बीमार और बेसहारा गौवंश की सेवा में समर्पित"
                : "Dedicated to the service of injured, sick and destitute cattle"}
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              {t(translations.footer.quickLinks, lang)}
            </h4>
            <div className="grid grid-cols-2 gap-2 font-body text-sm">
              <Link to="/" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.home, lang)}</Link>
              <Link to="/about" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.about, lang)}</Link>
              <Link to="/our-work" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.work, lang)}</Link>
              <Link to="/goals" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.goals, lang)}</Link>
              <Link to="/gallery" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.gallery, lang)}</Link>
              <Link to="/donate" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.donate, lang)}</Link>
              <Link to="/contact" className="opacity-70 hover:opacity-100 transition-opacity">{t(translations.nav.contact, lang)}</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">
              {t(translations.footer.contactUs, lang)}
            </h4>
            <div className="space-y-2 font-body text-sm">
              {helplines.slice(0, 3).map((num) => (
                <a key={num} href={`tel:${num}`} className="flex items-center gap-2 opacity-70 hover:opacity-100">
                  <Phone className="h-3.5 w-3.5" /> {num}
                </a>
              ))}
              <div className="flex items-center gap-2 opacity-70 mt-3">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {t(translations.contact.location, lang)}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 text-center">
          <p className="text-sm opacity-60 font-body flex items-center justify-center gap-1">
            {t(translations.footer.copyright, lang)}
            <Heart className="h-3 w-3 text-primary fill-primary" />
          </p>
          <p className="text-lg font-display font-bold text-primary mt-2">
            {t(translations.donate.tagline, lang)}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
