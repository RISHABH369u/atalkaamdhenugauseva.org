import { motion } from "framer-motion";
import {
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart, UtensilsCrossed,
  Package, Dog, Siren, SignpostBig, Circle, Users, AlertTriangle, Ship, Lock, Factory, Lightbulb
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";

const serviceIcons = [
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart,
  UtensilsCrossed, Package, Dog, Siren, SignpostBig, Circle, Users,
];

const incidentIcons = [AlertTriangle, Ship, Lock, Lightbulb];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
};

const OurWork = () => {
  const { lang } = useLanguage();
  const services = translations.work.services;
  const incidents = translations.work.incidents;

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-forest-light to-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {t(translations.work.title, lang)}
            </h1>
            <div className="w-20 h-1 bg-secondary rounded-full mb-4" />
            <p className="text-lg text-muted-foreground font-body max-w-2xl">
              {t(translations.work.subtitle, lang)}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => {
              const Icon = serviceIcons[i] || Heart;
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  <Card className="h-full hover:shadow-md transition-shadow border-border/50">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold mb-1">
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
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 text-center">
            {lang === "hi" ? "उल्लेखनीय प्रयास" : "Notable Efforts"}
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {incidents.map((incident, i) => {
              const Icon = incidentIcons[i] || AlertTriangle;
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  <Card className="h-full border-l-4 border-l-primary">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <Icon className="h-5 w-5 text-primary shrink-0 mt-1" />
                        <div>
                          <h3 className="font-display text-lg font-semibold mb-2">
                            {t(incident.title, lang)}
                          </h3>
                          <p className="text-sm text-muted-foreground font-body leading-relaxed">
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
