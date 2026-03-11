import { motion } from "framer-motion";
import {
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart, UtensilsCrossed,
  Package, Dog, Siren, SignpostBig, Disc, Users, AlertTriangle, Ship, Lock, Lightbulb,
  TrendingUp, Clock, Target
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import rescue1 from "@/assets/rescue-1.jpg";
import rescue2 from "@/assets/rescue-2.jpg";
import shelter1 from "@/assets/shelter-1.jpg";
import shelter2 from "@/assets/shelter-2.jpg";
import event1 from "@/assets/event-1.jpg";
import natureService from "@/assets/nature-service.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";
import teamWork from "@/assets/team-work.jpg";

const serviceIcons = [
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart,
  UtensilsCrossed, Package, Dog, Siren, SignpostBig, Disc, Users,
];
const incidentIcons = [AlertTriangle, Ship, Lock, Lightbulb];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.5 } }),
};

const slideIn = {
  hidden: { opacity: 0, x: -60 },
  visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const } }),
};

const impactStats = [
  { value: "4000+", label: { hi: "गौवंश रेस्क्यू", en: "Cattle Rescued" }, icon: Heart },
  { value: "350+", label: { hi: "नाद लगवाई", en: "Water Troughs" }, icon: Droplets },
  { value: "10+", label: { hi: "शहरों में सेवा", en: "Cities Served" }, icon: Target },
  { value: "24×7", label: { hi: "हेल्पलाइन सेवा", en: "Helpline Active" }, icon: Clock },
];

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

      {/* Impact Stats */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(var(--gold)/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} className="text-center group">
                <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
                  <stat.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-1">{stat.value}</div>
                <div className="text-sm font-body text-primary-foreground/70">{stat.label[lang]}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Images */}
      <section className="py-8 bg-earth">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { img: rescue1, label: { hi: "रेस्क्यू ऑपरेशन", en: "Rescue Operation" } },
              { img: shelter1, label: { hi: "गौ आश्रम", en: "Cow Shelter" } },
              { img: event1, label: { hi: "सामुदायिक कार्यक्रम", en: "Community Events" } },
              { img: natureService, label: { hi: "प्रकृति सेवा", en: "Nature Service" } },
            ].map((item, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative group overflow-hidden rounded-xl">
                <img src={item.img} alt={item.label.en} className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-earth/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <span className="font-display font-bold text-cream text-sm">{item.label[lang]}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work - Process */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full text-secondary text-sm font-body font-bold mb-4">
              {lang === "hi" ? "हमारी कार्यप्रणाली" : "HOW WE WORK"}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              {lang === "hi" ? "रेस्क्यू से उपचार तक" : "From Rescue to Recovery"}
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} custom={0}>
              <img src={cowPortrait} alt="Rescue process" className="rounded-2xl shadow-2xl w-full" />
            </motion.div>
            <div className="space-y-6">
              {[
                { step: "01", title: { hi: "सूचना प्राप्ति", en: "Receive Report" }, desc: { hi: "24×7 हेल्पलाइन पर घायल/बीमार गौवंश की सूचना मिलती है", en: "Information about injured/sick cattle is received on 24×7 helpline" } },
                { step: "02", title: { hi: "त्वरित रेस्क्यू", en: "Quick Rescue" }, desc: { hi: "टीम तुरंत मौके पर पहुँचती है और गौवंश को सुरक्षित निकालती है", en: "Team immediately reaches the spot and safely rescues the cattle" } },
                { step: "03", title: { hi: "उपचार और देखभाल", en: "Treatment & Care" }, desc: { hi: "कल्याणपुर गौ हॉस्पिटल में परिवार की तरह उपचार और देखभाल", en: "Treatment and care like family at Kalyanpur Cow Hospital" } },
                { step: "04", title: { hi: "पुनर्वास", en: "Rehabilitation" }, desc: { hi: "स्वस्थ होने पर गौ आश्रम में आजीवन देखभाल", en: "Lifelong care at cow shelter after recovery" } },
              ].map((item, i) => (
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} className="flex gap-4 group">
                  <div className="bg-primary text-primary-foreground w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-lg shrink-0 group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg mb-1">{item.title[lang]}</h4>
                    <p className="font-body text-sm text-muted-foreground">{item.desc[lang]}</p>
                  </div>
                </motion.div>
              ))}
            </div>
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
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn}>
                  <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-border/50 group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-xl shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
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

      {/* Before/After - Team in Action */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={teamWork} alt="Team in action" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} custom={0}>
              <div className="inline-block px-4 py-1.5 bg-gold/20 rounded-full text-gold text-sm font-body font-bold mb-4">
                {lang === "hi" ? "वास्तविक प्रभाव" : "REAL IMPACT"}
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">
                {lang === "hi" ? "हर जान अनमोल है" : "Every Life is Precious"}
              </h2>
              <p className="font-body text-lg text-cream/70 leading-relaxed mb-8">
                {lang === "hi"
                  ? "हमने अब तक 4000+ गौवंश को बचाया है। हर रेस्क्यू एक कहानी है — दर्द से राहत की, अंधेरे से उजाले की। बिना किसी सरकारी मदद के, केवल जनता के सहयोग से ये सब संभव हुआ है।"
                  : "We have rescued 4000+ cattle so far. Every rescue is a story — from pain to relief, from darkness to light. All of this has been possible without government help, solely through public support."}
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg" className="font-body font-bold rounded-xl hover:scale-105 transition-transform">
                  <Link to="/donate">
                    <Heart className="h-5 w-5 mr-2" />
                    {lang === "hi" ? "सहयोग करें" : "Support Us"}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl border-cream/30 text-cream hover:bg-cream/10">
                  <Link to="/gallery">
                    {lang === "hi" ? "गैलरी देखें" : "See Gallery"}
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} custom={1}>
              <div className="grid grid-cols-2 gap-4">
                <img src={rescue1} alt="Before" className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                <img src={shelter1} alt="After" className="rounded-2xl shadow-xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                <img src={shelter2} alt="Shelter" className="rounded-2xl shadow-xl w-full h-48 object-cover col-span-2 hover:scale-105 transition-transform duration-500" />
              </div>
            </motion.div>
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
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn}>
                  <Card className="h-full border-l-4 border-l-primary hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4">
                        <div className="bg-primary p-3 rounded-xl shrink-0 group-hover:scale-110 transition-transform">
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

      {/* CTA */}
      <section className="py-20 bg-saffron-light">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <TrendingUp className="h-12 w-12 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {lang === "hi" ? "हमारे साथ जुड़ें" : "Join Our Mission"}
            </h2>
            <p className="font-body text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              {lang === "hi"
                ? "आपका एक कदम किसी बेसहारा गौमाता की जान बचा सकता है"
                : "Your one step can save the life of a destitute cow"}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="font-body text-lg px-10 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform">
                <Link to="/donate"><Heart className="h-5 w-5 mr-2" />{lang === "hi" ? "दान करें" : "Donate Now"}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-lg px-10 py-6 rounded-xl">
                <Link to="/contact">{lang === "hi" ? "संपर्क करें" : "Contact Us"}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;
