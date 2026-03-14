import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Heart, Shield, Leaf, ArrowRight, MapPin, Users, Calendar, Stethoscope, Quote, Sparkles, BookOpen, HelpCircle } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";
import AnimatedCounter from "@/components/AnimatedCounter";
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
import recovery1 from "@/assets/recovery-1.jpg";
import donateBg from "@/assets/donate-bg.jpg";
import recovery2 from "@/assets/recovery-2.jpg";
import team from "@/assets/team.jpg";
import recovery3 from "@/assets/recovery-3.jpg";
import moneyaward1 from "@/assets/moneyaward-1.jpg";
import moneyaward2 from "@/assets/moneyaward-2.jpg";
import radimun1 from "@/assets/radiumbelt-1.jpg";
import award1 from "@/assets/award-1.jpg";
import cattle1 from "@/assets/cattle-1.jpg";
import { useRef } from "react";
import recovery4 from "@/assets/frutparty-1.jpg";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const stats = [
  { target: 25000, suffix: "+", key: "statsRescues" as const, icon: Shield },
  { target: 10, suffix: "+", key: "statsCities" as const, icon: MapPin },
  { target: 9, suffix: "+", key: "statsYears" as const, icon: Calendar },
  { target: 550, suffix: "+", key: "statsNaad" as const, icon: Users },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const } }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const Index = () => {
  const { lang } = useLanguage();
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start end", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div>
      {/* HERO - Full Screen with overlay */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ scale: 1.1 }}>
          <motion.img
            src={heroBg}
            alt="Rescued cows being fed at shelter"
            className="w-full h-full object-cover"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" as const }}
          />
          <div className="absolute inset-0 bg-hero-overlay" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" as const }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-gold text-sm font-body font-semibold mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {lang === "hi" ? "2017 से सेवा में समर्पित" : "Dedicated to Service Since 2017"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-cream leading-[1.1] mb-6"
            >
              {t(translations.home.heroTitle, lang)}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="text-xl md:text-2xl text-cream/80 font-body mb-10 max-w-2xl leading-relaxed"
            >
              {t(translations.home.heroSubtitle, lang)}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button asChild size="lg" className="font-body text-lg px-10 py-6 rounded-xl shadow-2xl shadow-primary/30 group relative overflow-hidden">
                <Link to="/donate">
                  <span className="relative z-10 flex items-center">
                    <Heart className="h-5 w-5 mr-2 group-hover:scale-125 transition-transform duration-300" />
                    {t(translations.home.heroCta, lang)}
                  </span>
                  <span className="absolute inset-0 bg-primary-foreground/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-lg px-10 py-6 rounded-xl border-gold/50 text-gold bg-gold/10 hover:bg-gold/20 hover:text-cream backdrop-blur-sm group transition-all duration-300">
                <Link to="/our-work">
                  {t(translations.home.heroCtaSecondary, lang)}
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" as const }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/40"
        >
          <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3], y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-3 bg-cream/50 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Marquee Ticker */}
      <div className="bg-primary py-3 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap gap-8"
        >
          {[...Array(2)].map((_, j) => (
            <div key={j} className="flex gap-8 items-center">
              {[
                lang === "hi" ? "🐄 24×7 हेल्पलाइन: 9691567542" : "🐄 24×7 Helpline: 9691567542",
                lang === "hi" ? "🏥 25000+ गौवंश रेस्क्यू" : "🏥 25000+ Cattle Rescued",
                lang === "hi" ? "📍 10+ शहरों में सेवा" : "📍 Active in 10+ Cities",
                lang === "hi" ? "💚 2017 से कार्यरत" : "💚 Active Since 2017",
                lang === "hi" ? "🙏 जय गौमाता" : "🙏 Jai Gaumata",
              ].map((text, i) => (
                <span key={i} className="text-primary-foreground font-body font-bold text-sm px-4">
                  {text}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Stats Bar — Animated Counters */}
      <section className="py-20 bg-earth relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(15_80%_45%/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                variants={scaleUp}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors"
                >
                  <stat.icon className="h-8 w-8 text-gold" />
                </motion.div>
                <div className="text-4xl md:text-6xl font-display font-bold text-gold mb-2">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-body text-cream/60 uppercase tracking-wider">
                  {t(translations.home[stat.key], lang)}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Preview - Side by Side */}
      <section className="py-28 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
              <div className="relative">
                <motion.img
                  src={cowPortrait}
                  alt="Mother cow with calf"
                  className="rounded-2xl shadow-2xl w-full"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-5 shadow-xl"
                >
                  <div className="font-display font-bold text-3xl"><AnimatedCounter target={9} suffix="+" /></div>
                  <div className="font-body text-xs opacity-80">{lang === "hi" ? "वर्षों से" : "Years"}</div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight}>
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
              <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl group">
                <Link to="/about">
                  {lang === "hi" ? "और जानें" : "Learn More"}
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services - Big Cards with Images */}
      <section className="py-28 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "3rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 bg-primary mx-auto mb-6 rounded-full"
            />
            <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary text-sm font-body font-bold mb-4">
              {lang === "hi" ? "हमारी सेवाएं" : "OUR SERVICES"}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {t(translations.home.servicesTitle, lang)}
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { img: rescue1, icon: Shield, titleKey: "rescueService" as const, descKey: "rescueDesc" as const, color: "from-primary to-saffron-dark" },
              { img: shelter1, icon: Heart, titleKey: "shelterService" as const, descKey: "shelterDesc" as const, color: "from-secondary to-forest-dark" },
              { img: natureService, icon: Leaf, titleKey: "natureService" as const, descKey: "natureDesc" as const, color: "from-forest to-secondary" },
            ].map((service) => (
              <motion.div key={service.titleKey} variants={scaleUp}>
                <Card className="h-full overflow-hidden group hover:shadow-2xl transition-all duration-500 border-none">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.img}
                      alt={t(translations.home[service.titleKey], lang)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-40`} />
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: -5 }}
                      className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-card/90 backdrop-blur-sm flex items-center justify-center"
                    >
                      <service.icon className="h-6 w-6 text-primary" />
                    </motion.div>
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <Button asChild size="lg" variant="outline" className="font-body font-bold rounded-xl group">
              <Link to="/our-work">
                {lang === "hi" ? "सभी सेवाएं देखें" : "View All Services"}
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Parallax Quote Section */}
      <section ref={parallaxRef} className="relative py-36 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
          <img src={shelter2} alt="Cow shelter panorama" className="w-full h-[120%] object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </motion.div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <motion.div
              initial={{ rotate: 0 }}
              whileInView={{ rotate: [0, -10, 10, 0] }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <Quote className="h-16 w-16 mx-auto mb-8 text-gold/40" />
            </motion.div>
            <blockquote className="text-2xl md:text-4xl font-display font-bold text-cream leading-relaxed max-w-4xl mx-auto mb-8">
              {lang === "hi"
                ? "गाय कोई सरकारी जीव नहीं, जिसकी संरक्षण की जिम्मेदारी केवल सरकार की हो। गाय हमारी माँ है, और अपनी माँ की रक्षा करना हम सबकी जिम्मेदारी है।"
                : "A cow is not a government animal whose protection is only the government's responsibility. The cow is our mother, and it is the responsibility of all of us to protect our mother."}
            </blockquote>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-0.5 bg-gold mx-auto mb-4"
            />
            <p className="text-gold font-body font-semibold">
              {lang === "hi" ? "— अटल कामधेनु गौसेवा संस्थान" : "— Atal Kaamdhenu Gauseva Sansthan"}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Success Stories Preview */}
      <section className="py-28 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-gold/10 rounded-full text-gold text-sm font-body font-bold mb-4">
              <Sparkles className="h-4 w-4 inline mr-1" />
              {lang === "hi" ? "सफलता की कहानियाँ" : "SUCCESS STORIES"}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              {lang === "hi" ? "बदलाव की कहानियाँ" : "Stories of Change"}
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { img: recovery1, title: { hi: "लक्ष्मी — सड़क दुर्घटना से बचाव", en: "Lakshmi — Road Accident Rescue" }, result: { hi: "पूर्ण स्वस्थ ✅", en: "Fully Recovered ✅" } },
              { img: recovery2, title: { hi: "गोपी — पॉलिथीन से बचाव", en: "Gopi — Polythene Rescue" }, result: { hi: "पूर्ण स्वस्थ ✅", en: "Fully Recovered ✅" } },
              { img: recovery3, title: { hi: "नंदिनी — सड़क दुर्घटना से बचाव", en: "Nandini — Road Accident Rescue" }, result: { hi: "उपचार सफल ✅", en: "Treatment Successful ✅" } },
            ].map((story, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-none h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img src={story.img} alt={story.title[lang]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-earth/80 to-transparent" />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-display font-bold text-base mb-2">{story.title[lang]}</h3>
                    <span className="text-xs font-body font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full">{story.result[lang]}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl group">
              <Link to="/stories">
                {lang === "hi" ? "सभी कहानियाँ पढ़ें" : "Read All Stories"}
                <BookOpen className="h-4 w-4 ml-2 group-hover:scale-110 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-28 bg-muted overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
              <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full text-secondary text-sm font-body font-bold mb-4">
                {lang === "hi" ? "हमारी टीम" : "OUR TEAM"}
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
                {lang === "hi" ? "समर्पित सेवकों की टीम" : "A Team of Dedicated Servants"}
              </h2>
              <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
                {lang === "hi"
                  ? "हमारी टीम में पशु चिकित्सक, सामाजिक कार्यकर्ता, और युवा स्वयंसेवक शामिल हैं जो दिन-रात गौमाता की सेवा में लगे रहते हैं।"
                  : "Our team includes veterinarians, social workers, and young volunteers who work day and night in service of cows."}
              </p>
              <div className="flex gap-3">
                <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl group">
                  <Link to="/team">
                    {lang === "hi" ? "टीम से मिलें" : "Meet the Team"}
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </Button>
                <Button asChild size="lg" className="font-body font-bold rounded-xl group">
                  <Link to="/volunteer">
                    <Users className="h-4 w-4 mr-2" />
                    {lang === "hi" ? "जुड़ें" : "Join Us"}
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight}>
              <motion.img
                src={team}
                alt="Team working together"
                className="rounded-2xl shadow-2xl w-full"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Helpline */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--gold)/0.2),transparent_50%)]" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          className="absolute -right-40 -top-40 w-96 h-96 rounded-full border border-primary-foreground/5"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={scaleUp} className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary-foreground/10 flex items-center justify-center">
              <Phone className="h-10 w-10 text-primary-foreground" />
            </motion.div>
            <motion.h2 variants={scaleUp} className="text-3xl md:text-5xl font-display font-bold text-primary-foreground mb-3">
              {t(translations.home.helplineTitle, lang)}
            </motion.h2>
            <motion.p variants={scaleUp} className="font-body text-primary-foreground/70 mb-10 text-lg">
              {t(translations.home.helplineDesc, lang)}
            </motion.p>
            <motion.div variants={staggerContainer} className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              {helplines.map((num) => (
                <motion.a
                  key={num}
                  variants={scaleUp}
                  whileHover={{ scale: 1.08, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  href={`tel:${num}`}
                  className="inline-flex items-center gap-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 px-6 py-4 rounded-xl font-body font-bold text-lg text-primary-foreground transition-colors"
                >
                  <Phone className="h-4 w-4" /> {num}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 bg-background">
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

      {/* Impact Gallery Strip - with infinite scroll */}
      <section className="py-4 bg-earth overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex"
        >
          {[...Array(2)].map((_, j) => (
            <div key={j} className="flex">
              {[rescue1, shelter1, moneyaward1, cowPortrait, teamWork, moneyaward2, radimun1, award1, cattle1, natureService, shelter2].map((img, i) => (
                <div key={`${j}-${i}`} className="flex-shrink-0 w-64 h-40 mx-1 overflow-hidden rounded-lg opacity-70 hover:opacity-100 transition-opacity">
                  <img src={img} alt={`Impact ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* Quick Links Row */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { to: "/stories", icon: BookOpen, label: { hi: "सफलता की कहानियाँ", en: "Success Stories" }, color: "bg-primary" },
              { to: "/volunteer", icon: Users, label: { hi: "स्वयंसेवक बनें", en: "Become Volunteer" }, color: "bg-secondary" },
              { to: "/faq", icon: HelpCircle, label: { hi: "सामान्य प्रश्न", en: "FAQ" }, color: "bg-gold" },
              { to: "/gallery", icon: Sparkles, label: { hi: "गैलरी देखें", en: "View Gallery" }, color: "bg-earth" },
            ].map((item, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link to={item.to} className="block group">
                  <Card className="border-none shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 text-center p-6">
                    <div className={`w-14 h-14 mx-auto mb-3 rounded-2xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <item.icon className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-bold text-sm">{item.label[lang]}</h3>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 bg-saffron-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--primary)/0.08),transparent_60%)]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.div variants={scaleUp}>
              <Stethoscope className="h-12 w-12 mx-auto mb-6 text-primary" />
            </motion.div>
            <motion.h2 variants={scaleUp} className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground leading-tight">
              {lang === "hi" ? "इनकी आवाज़ बनिए" : "Be Their Voice"}
            </motion.h2>
            <motion.p variants={scaleUp} className="text-xl text-muted-foreground font-body mb-10 max-w-2xl mx-auto leading-relaxed">
              {lang === "hi"
                ? "आपका छोटा सा सहयोग किसी बेसहारा गौमाता की जान बचा सकता है। आज ही जुड़ें और इस पुण्य कार्य का हिस्सा बनें।"
                : "Your small contribution can save the life of a destitute cow. Join us today and be part of this noble cause."}
            </motion.p>
            <motion.div variants={scaleUp} className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="font-body text-lg px-10 py-6 rounded-xl shadow-xl group relative overflow-hidden">
                <Link to="/donate">
                  <span className="relative z-10 flex items-center">
                    <Heart className="h-5 w-5 mr-2 group-hover:scale-125 transition-transform duration-300" />
                    {t(translations.home.heroCta, lang)}
                  </span>
                  <span className="absolute inset-0 bg-primary-foreground/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-lg px-10 py-6 rounded-xl group">
                <Link to="/contact">
                  {t(translations.nav.contact, lang)}
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
