import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Heart, Shield, Leaf, ArrowRight, MapPin, Users, Calendar, Stethoscope, Quote } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroBg from "@/assets/hero-bg.jpg";
import rescue1 from "@/assets/rescue-1.jpg";
import shelter1 from "@/assets/shelter-1.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";
import shelter2 from "@/assets/shelter-2.jpg";
import teamWork from "@/assets/team-work.jpg";
import natureService from "@/assets/nature-service.jpg";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const stats = [
  { value: "4000+", key: "statsRescues" as const, icon: Shield },
  { value: "10+", key: "statsCities" as const, icon: MapPin },
  { value: "7+", key: "statsYears" as const, icon: Calendar },
  { value: "350+", key: "statsNaad" as const, icon: Users },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const } }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const Index = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* HERO - Full Screen with overlay */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Rescued cows being fed at shelter" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-gold text-sm font-body font-semibold mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {lang === "hi" ? "2017 से सेवा में समर्पित" : "Dedicated to Service Since 2017"}
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-cream leading-[1.1] mb-6">
              {t(translations.home.heroTitle, lang)}
            </h1>
            <p className="text-xl md:text-2xl text-cream/80 font-body mb-10 max-w-2xl leading-relaxed">
              {t(translations.home.heroSubtitle, lang)}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="font-body text-lg px-10 py-6 rounded-xl shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
                <Link to="/donate">
                  <Heart className="h-5 w-5 mr-2" />
                  {t(translations.home.heroCta, lang)}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-lg px-10 py-6 rounded-xl border-cream/30 text-cream hover:bg-cream/10 backdrop-blur-sm">
                <Link to="/our-work">
                  {t(translations.home.heroCtaSecondary, lang)}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40"
        >
          <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-cream/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="py-16 bg-earth relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(15_80%_45%/0.1),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <stat.icon className="h-7 w-7 text-gold" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-body text-cream/60">
                  {t(translations.home[stat.key], lang)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview - Side by Side */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <div className="relative">
                <img src={cowPortrait} alt="Mother cow with calf" className="rounded-2xl shadow-2xl w-full" />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-5 shadow-xl">
                  <div className="font-display font-bold text-3xl">7+</div>
                  <div className="font-body text-xs opacity-80">{lang === "hi" ? "वर्षों से" : "Years"}</div>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <div className="inline-block px-4 py-1.5 bg-accent rounded-full text-accent-foreground text-sm font-body font-bold mb-4">
                {lang === "hi" ? "हमारे बारे में" : "ABOUT US"}
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
                {t(translations.home.missionTitle, lang)}
              </h2>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
                {t(translations.home.missionDesc, lang)}
              </p>
              <p className="text-base text-muted-foreground font-body leading-relaxed mb-8">
                {lang === "hi"
                  ? "शहडोल, सिंगरौली, धनपुरी, उमरिया, रीवा, सीहोर समेत 10 शहरों में बिना किसी सरकारी मदद से, केवल जनता के सहयोग से इनका रेस्क्यू कर, कल्याणपुर गौ हॉस्पिटल में परिवार के सदस्य की तरह उपचार और देखरेख करते हैं।"
                  : "Across 10 cities including Shahdol, Singrauli, Dhanpuri, Umaria, Rewa, and Sehore — without any government help, solely through public support — we rescue them and treat them like family at Kalyanpur Cow Hospital."}
              </p>
              <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl">
                <Link to="/about">
                  {lang === "hi" ? "और जानें" : "Learn More"} <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services - Big Cards with Images */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-body font-bold mb-4">
              {lang === "hi" ? "हमारी सेवाएं" : "OUR SERVICES"}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {t(translations.home.servicesTitle, lang)}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: rescue1,
                icon: Shield,
                titleKey: "rescueService" as const,
                descKey: "rescueDesc" as const,
                color: "from-primary to-saffron-dark",
              },
              {
                img: shelter1,
                icon: Heart,
                titleKey: "shelterService" as const,
                descKey: "shelterDesc" as const,
                color: "from-secondary to-forest-dark",
              },
              {
                img: natureService,
                icon: Leaf,
                titleKey: "natureService" as const,
                descKey: "natureDesc" as const,
                color: "from-forest to-secondary",
              },
            ].map((service, i) => (
              <motion.div
                key={service.titleKey}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full overflow-hidden group hover:shadow-2xl transition-all duration-500 border-none">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.img}
                      alt={t(translations.home[service.titleKey], lang)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-40`} />
                    <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-card/90 backdrop-blur-sm flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-display text-xl font-bold mb-3">
                      {t(translations.home[service.titleKey], lang)}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                      {t(translations.home[service.descKey], lang)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="font-body font-bold rounded-xl">
              <Link to="/our-work">
                {lang === "hi" ? "सभी सेवाएं देखें" : "View All Services"} <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Parallax Quote Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={shelter2} alt="Cow shelter panorama" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <Quote className="h-16 w-16 mx-auto mb-8 text-gold/40" />
            <blockquote className="text-2xl md:text-4xl font-display font-bold text-cream leading-relaxed max-w-4xl mx-auto mb-8">
              {lang === "hi"
                ? "गाय कोई सरकारी जीव नहीं, जिसकी संरक्षण की जिम्मेदारी केवल सरकार की हो। गाय हमारी माँ है, और अपनी माँ की रक्षा करना हम सबकी जिम्मेदारी है।"
                : "A cow is not a government animal whose protection is only the government's responsibility. The cow is our mother, and it is the responsibility of all of us to protect our mother."}
            </blockquote>
            <div className="w-16 h-0.5 bg-gold mx-auto mb-4" />
            <p className="text-gold font-body font-semibold">
              {lang === "hi" ? "— अटल कामधेनु गौसेवा संस्थान" : "— Atal Kaamdhenu Gauseva Sansthan"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full text-secondary text-sm font-body font-bold mb-4">
                {lang === "hi" ? "हमारी टीम" : "OUR TEAM"}
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
                {lang === "hi" ? "समर्पित सेवकों की टीम" : "A Team of Dedicated Servants"}
              </h2>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
                {lang === "hi"
                  ? "हमारी टीम में पशु चिकित्सक, सामाजिक कार्यकर्ता, और युवा स्वयंसेवक शामिल हैं जो दिन-रात गौमाता की सेवा में लगे रहते हैं। ये वो लोग हैं जो बिना किसी स्वार्थ के इन मूक प्राणियों की आवाज़ बने हैं।"
                  : "Our team includes veterinarians, social workers, and young volunteers who work day and night in service of cows. These are people who selflessly became the voice of these voiceless beings."}
              </p>
              <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl">
                <Link to="/team">
                  {lang === "hi" ? "टीम से मिलें" : "Meet the Team"} <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <img src={teamWork} alt="Team working together" className="rounded-2xl shadow-2xl w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Helpline */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--gold)/0.2),transparent_50%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-foreground/10 flex items-center justify-center">
              <Phone className="h-10 w-10 text-primary-foreground" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-3">
              {t(translations.home.helplineTitle, lang)}
            </h2>
            <p className="font-body text-primary-foreground/70 mb-10 text-lg">{t(translations.home.helplineDesc, lang)}</p>
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              {helplines.map((num) => (
                <a
                  key={num}
                  href={`tel:${num}`}
                  className="inline-flex items-center gap-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 px-6 py-4 rounded-xl font-body font-bold text-lg text-primary-foreground transition-all hover:scale-105"
                >
                  <Phone className="h-4 w-4" /> {num}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              {lang === "hi" ? "सोशल मीडिया पर जुड़ें" : "Follow Us on Social Media"}
            </h2>
            <p className="font-body text-muted-foreground mb-8">
              {lang === "hi" ? "हमारे काम की तस्वीरें और अपडेट पाएं" : "Get photos and updates of our work"}
            </p>
            <SocialLinks variant="card" size="lg" className="justify-center" />
          </motion.div>
        </div>
      </section>

      {/* Impact Gallery Strip */}
      <section className="py-4 bg-earth">
        <div className="flex overflow-hidden">
          {[rescue1, shelter1, cowPortrait, teamWork, natureService, shelter2].map((img, i) => (
            <div key={i} className="flex-shrink-0 w-64 h-40 mx-1 overflow-hidden rounded-lg opacity-70 hover:opacity-100 transition-opacity">
              <img src={img} alt={`Impact ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-saffron-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--primary)/0.08),transparent_60%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Stethoscope className="h-12 w-12 mx-auto mb-6 text-primary" />
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground leading-tight">
              {lang === "hi" ? "इनकी आवाज़ बनिए" : "Be Their Voice"}
            </h2>
            <p className="text-xl text-muted-foreground font-body mb-10 max-w-2xl mx-auto leading-relaxed">
              {lang === "hi"
                ? "आपका छोटा सा सहयोग किसी बेसहारा गौमाता की जान बचा सकता है। आज ही जुड़ें और इस पुण्य कार्य का हिस्सा बनें।"
                : "Your small contribution can save the life of a destitute cow. Join us today and be part of this noble cause."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="font-body text-lg px-10 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform">
                <Link to="/donate"><Heart className="h-5 w-5 mr-2" />{t(translations.home.heroCta, lang)}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-lg px-10 py-6 rounded-xl">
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
