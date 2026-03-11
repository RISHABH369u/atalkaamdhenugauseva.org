import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Heart, Shield, Leaf, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const stats = [
  { value: "4000+", key: "statsRescues" as const },
  { value: "10+", key: "statsCities" as const },
  { value: "7+", key: "statsYears" as const },
  { value: "350+", key: "statsNaad" as const },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Index = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-saffron-light via-background to-forest-light">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--saffron)/0.08),transparent_70%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-body font-medium mb-6">
              {lang === "hi" ? "🙏 सेवा में समर्पित — 2017 से" : "🙏 Dedicated to Service — Since 2017"}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6">
              {t(translations.home.heroTitle, lang)}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-body mb-8 max-w-2xl">
              {t(translations.home.heroSubtitle, lang)}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="font-body text-base px-8">
                <Link to="/donate">
                  <Heart className="h-5 w-5 mr-2" />
                  {t(translations.home.heroCta, lang)}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-base px-8">
                <Link to="/our-work">
                  {t(translations.home.heroCtaSecondary, lang)}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center"
              >
                <div className="text-3xl md:text-5xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base font-body opacity-70">
                  {t(translations.home[stat.key], lang)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              {t(translations.home.missionTitle, lang)}
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              {t(translations.home.missionDesc, lang)}
            </p>
          </motion.div>

          {/* Services Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, titleKey: "rescueService" as const, descKey: "rescueDesc" as const, color: "bg-primary/10 text-primary" },
              { icon: Heart, titleKey: "shelterService" as const, descKey: "shelterDesc" as const, color: "bg-secondary/10 text-secondary" },
              { icon: Leaf, titleKey: "natureService" as const, descKey: "natureDesc" as const, color: "bg-forest/10 text-forest" },
            ].map((service, i) => (
              <motion.div
                key={service.titleKey}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-border/50">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                      <service.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">
                      {t(translations.home[service.titleKey], lang)}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body">
                      {t(translations.home[service.descKey], lang)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Helpline */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Phone className="h-10 w-10 mx-auto mb-4 opacity-80" />
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
              {t(translations.home.helplineTitle, lang)}
            </h2>
            <p className="font-body opacity-80 mb-8">{t(translations.home.helplineDesc, lang)}</p>
            <div className="flex flex-wrap justify-center gap-4">
              {helplines.map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="inline-flex items-center gap-2 bg-primary-foreground/15 hover:bg-primary-foreground/25 px-5 py-3 rounded-lg font-body font-semibold text-lg transition-colors"
                >
                  <Phone className="h-4 w-4" /> {num}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-saffron-light">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              {lang === "hi" ? "इनकी आवाज़ बनिए" : "Be Their Voice"}
            </h2>
            <p className="text-lg text-muted-foreground font-body mb-8 max-w-xl mx-auto">
              {lang === "hi"
                ? "आपका छोटा सा सहयोग किसी बेसहारा गौमाता की जान बचा सकता है"
                : "Your small contribution can save the life of a destitute cow"}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="font-body text-base px-8">
                <Link to="/donate"><Heart className="h-5 w-5 mr-2" />{t(translations.home.heroCta, lang)}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-base px-8">
                <Link to="/contact">{t(translations.nav.contact, lang)}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
