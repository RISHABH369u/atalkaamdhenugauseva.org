import { motion } from "framer-motion";
import { MapPin, Calendar, Quote, Heart, Users, Building2, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import cowPortrait from "@/assets/cow-portrait.jpg";
import teamWork from "@/assets/team-work.jpg";
import shelter2 from "@/assets/shelter-2.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import rescueteam401 from "@/assets/rescueteam401.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const About = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={shelter2} alt="About us" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "हमारी कहानी" : "OUR STORY"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {t(translations.about.title, lang)}
              </h1>
              <div className="w-20 h-1 bg-gold rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction with Image */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
                {t(translations.about.introTitle, lang)}
              </h2>
              <div className="font-body text-lg text-muted-foreground leading-relaxed space-y-5">
                {t(translations.about.intro, lang).split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="sticky top-24">
              <img src={cowPortrait} alt="Mother cow with calf" className="rounded-2xl shadow-2xl w-full" />
              <div className="mt-6 bg-accent rounded-2xl p-6 text-center">
                <div className="font-display font-bold text-4xl text-primary">80%</div>
                <div className="font-body text-sm text-muted-foreground mt-1">
                  {lang === "hi" ? "पशुधन सड़कों पर बेसहारा है" : "Livestock is destitute on streets"}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Establishment */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <img src={heroBg} alt="Gauseva establishment" className="rounded-2xl shadow-xl w-full" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <Card className="border-none shadow-xl">
                <CardContent className="p-8 md:p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-primary p-3 rounded-xl">
                      <Calendar className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold">
                      {t(translations.about.establishTitle, lang)}
                    </h2>
                  </div>
                  <p className="font-body text-lg text-muted-foreground leading-relaxed mb-6">
                    {t(translations.about.establish, lang)}
                  </p>
                  <div className="bg-muted/80 border border-border rounded-xl p-4 mb-6 space-y-1.5 font-body text-sm">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <Building2 className="h-4 w-4 text-primary shrink-0" />
                      <span>M/S. Atal Kaamdhenu Gausewa Sansthan</span>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed pl-6">
                      134/3 Kalyanpur, Shahdol, Tehsil Sohagpur, District Shahdol, Madhya Pradesh, India - 484001
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pl-6 text-xs">
                      <a href="mailto:gauravbharat10@gmail.com" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                        <Mail className="h-3 w-3" /> gauravbharat10@gmail.com
                      </a>
                      <a href="tel:+919340503534" className="inline-flex items-center gap-1 text-primary hover:underline font-medium">
                        <Phone className="h-3 w-3" /> +91 9340503534
                      </a>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <div className="bg-primary/10 px-5 py-2.5 rounded-full">
                      <span className="font-body font-bold text-primary">
                        📅 {lang === "hi" ? "19 जुलाई 2017" : "July 19, 2017"}
                      </span>
                    </div>
                    <div className="bg-secondary/10 px-5 py-2.5 rounded-full">
                      <span className="font-body font-bold text-secondary">
                        📍 {lang === "hi" ? "कल्याणपुर, शहडोल" : "Kalyanpur, Shahdol"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expansion / Cities */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {t(translations.about.expansionTitle, lang)}
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              {t(translations.about.expansion, lang)}
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {translations.about.cities[lang].map((city, i) => (
              <motion.div
                key={city}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex items-center gap-2 bg-card shadow-md border border-border px-6 py-3 rounded-xl font-body font-semibold text-base hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <MapPin className="h-4 w-4 text-primary" />
                {city}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-8 w-8 text-secondary" />
                <h2 className="text-2xl md:text-3xl font-display font-bold">
                  {lang === "hi" ? "हमारा परिवार" : "Our Family"}
                </h2>
              </div>
              <p className="font-body text-lg text-muted-foreground leading-relaxed">
                {lang === "hi"
                  ? "संस्थान एक छोटी सी टीम है जो इन प्यारी गौमाता और पशुओं की मदद करना चाहती है। हम में इतना सामर्थ्य नहीं जो सबके कष्ट दूर कर सके, लेकिन हम इतने कमजोर भी नहीं कि किसी के कष्ट को देख उसे अनदेखा कर दें।"
                  : "The organization is a small team that wants to help these lovely cows and animals. We may not have the power to end everyone's suffering, but we are not so weak that we can ignore someone's pain."}
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <img src={rescueteam401} alt="Our team" className="rounded-2xl shadow-2xl w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Message */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={cowPortrait} alt="Message background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Quote className="h-14 w-14 mx-auto mb-8 text-gold/50" />
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 text-gold">
              {t(translations.about.messageTitle, lang)}
            </h2>
            <div className="font-body text-xl text-cream/80 leading-relaxed space-y-5">
              {t(translations.about.message, lang).split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-10 flex items-center justify-center gap-2">
              <Heart className="h-5 w-5 text-primary fill-primary" />
              <span className="font-display font-bold text-2xl text-gold">
                {t(translations.donate.tagline, lang)}
              </span>
              <Heart className="h-5 w-5 text-primary fill-primary" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
