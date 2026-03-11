import { motion } from "framer-motion";
import {
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart, UtensilsCrossed,
  Package, Dog, Siren, SignpostBig, Disc, Users, AlertTriangle, Ship, Lock, Lightbulb
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import rescue1 from "@/assets/rescue-1.jpg";
import rescue2 from "@/assets/rescue-2.jpg";
import shelter1 from "@/assets/shelter-1.jpg";
import event1 from "@/assets/event-1.jpg";

const serviceIcons = [
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart,
  UtensilsCrossed, Package, Dog, Siren, SignpostBig, Disc, Users,
];
const incidentIcons = [AlertTriangle, Ship, Lock, Lightbulb];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.5 } }),
};

const OurWork = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={rescue2} alt="Rescue operation" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-secondary/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "सेवा कार्य" : "SERVICE WORK"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {t(translations.work.title, lang)}
              </h1>
              <div className="w-20 h-1 bg-secondary rounded-full mb-6" />
              <p className="text-xl text-cream/70 font-body max-w-2xl">
                {t(translations.work.subtitle, lang)}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlight Images */}
      <section className="py-6 bg-earth">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[rescue1, shelter1, event1, rescue2].map((img, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <img src={img} alt={`Work ${i + 1}`} className="w-full h-40 md:h-48 object-cover rounded-xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {lang === "hi" ? "हमारी 15+ सेवाएं" : "Our 15+ Services"}
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              {lang === "hi" ? "संस्थान द्वारा विभिन्न प्रकार की सेवाएं प्रदान की जाती हैं" : "The organization provides various types of services"}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {translations.work.services.map((service, i) => {
              const Icon = serviceIcons[i] || Heart;
              return (
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Card className="h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-border/50 group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-xl shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold mb-2">
                            {t(service.title, lang)}
                          </h3>
                          <p className="text-sm text-muted-foreground font-body leading-relaxed">
                            {t(service.desc, lang)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notable Incidents */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-body font-bold mb-4">
              {lang === "hi" ? "उल्लेखनीय प्रयास" : "NOTABLE EFFORTS"}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              {lang === "hi" ? "बड़े रेस्क्यू ऑपरेशन" : "Major Rescue Operations"}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {translations.work.incidents.map((incident, i) => {
              const Icon = incidentIcons[i] || AlertTriangle;
              return (
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Card className="h-full border-l-4 border-l-primary hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary p-3 rounded-xl shrink-0">
                          <Icon className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold mb-3">
                            {t(incident.title, lang)}
                          </h3>
                          <p className="text-base text-muted-foreground font-body leading-relaxed">
                            {t(incident.desc, lang)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;
