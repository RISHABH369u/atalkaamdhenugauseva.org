import { motion } from "framer-motion";
import { MapPin, Calendar, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const About = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-saffron-light to-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {t(translations.about.title, lang)}
            </h1>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
              {t(translations.about.introTitle, lang)}
            </h2>
            <div className="prose prose-lg max-w-none font-body text-muted-foreground leading-relaxed">
              {t(translations.about.intro, lang).split("\n\n").map((para, i) => (
                <p key={i} className="mb-4">{para}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Establishment */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Card className="border-none shadow-md">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-display font-bold mb-3">
                      {t(translations.about.establishTitle, lang)}
                    </h2>
                    <p className="font-body text-muted-foreground leading-relaxed">
                      {t(translations.about.establish, lang)}
                    </p>
                    <div className="mt-4 inline-block px-4 py-2 bg-primary/10 rounded-full">
                      <span className="font-body font-semibold text-primary">
                        {lang === "hi" ? "19 जुलाई 2017" : "July 19, 2017"}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Expansion / Cities */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              {t(translations.about.expansionTitle, lang)}
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              {t(translations.about.expansion, lang)}
            </p>
            <div className="flex flex-wrap gap-3">
              {translations.about.cities[lang].map((city, i) => (
                <motion.div
                  key={city}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex items-center gap-1.5 bg-accent px-4 py-2 rounded-full font-body text-sm font-medium"
                >
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {city}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Message */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Quote className="h-10 w-10 mx-auto mb-6 text-primary opacity-60" />
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
              {t(translations.about.messageTitle, lang)}
            </h2>
            <div className="font-body text-lg leading-relaxed opacity-80">
              {t(translations.about.message, lang).split("\n\n").map((para, i) => (
                <p key={i} className="mb-4">{para}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
