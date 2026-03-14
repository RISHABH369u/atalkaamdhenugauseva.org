import { motion } from "framer-motion";
import { Heart, MapPin, Calendar, ArrowRight, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedCounter from "@/components/AnimatedCounter";
import rescue1 from "@/assets/cow-2.jpg";
import rescue2 from "@/assets/bakiya-bairaj.jpg";
import shelter1 from "@/assets/recovery-2.jpg";
import shelter2 from "@/assets/shelter-2.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const } }),
};

const stories = [
  {
    img: rescue1,
    title: { hi: "लक्ष्मी — सड़क दुर्घटना से बचाव", en: "Lakshmi — Road Accident Rescue" },
    location: { hi: "शहडोल", en: "Shahdol" },
    date: { hi: "मार्च 2023", en: "March 2023" },
    desc: {
      hi: "लक्ष्मी नामक गाय को शहडोल-रीवा हाइवे पर ट्रक ने टक्कर मार दी थी। उसका पैर टूट गया था और वह सड़क किनारे तड़प रही थी। हमारी टीम ने रात 2 बजे रेस्क्यू किया, कल्याणपुर गौ हॉस्पिटल में 3 महीने इलाज किया। आज लक्ष्मी पूरी तरह स्वस्थ है और गौ आश्रम में खुशी से रहती है।",
      en: "A cow named Lakshmi was hit by a truck on the Shahdol-Rewa highway. Her leg was broken and she was writhing in pain by the roadside. Our team rescued her at 2 AM, treated her for 3 months at Kalyanpur Cow Hospital. Today Lakshmi is fully healthy and lives happily at the cow shelter.",
    },
    result: { hi: "पूर्ण स्वस्थ ✅", en: "Fully Recovered ✅" },
  },
  {
    img: shelter1,
    title: { hi: "गोपी — पॉलिथीन से बचाव", en: "Gopi — Polythene Rescue" },
    location: { hi: "सिंगरौली", en: "Singrauli" },
    date: { hi: "जनवरी 2024", en: "January 2024" },
    desc: {
      hi: "गोपी के पेट में 8 किलो पॉलिथीन भर गई थी। वह खाना-पीना बंद कर चुकी थी। ऑपरेशन में 4 घंटे लगे। डॉक्टर ने कहा कि और 2 दिन देरी होती तो बच नहीं पाती। आज गोपी स्वस्थ है और उसका बछड़ा भी है।",
      en: "Gopi had 8 kg of polythene accumulated in her stomach. She had stopped eating and drinking. The operation took 4 hours. The doctor said if there was a 2-day delay, she wouldn't have survived. Today Gopi is healthy and even has a calf.",
    },
    result: { hi: "पूर्ण स्वस्थ + बछड़ा ✅", en: "Fully Recovered + Calf ✅" },
  },
  {
    img: rescue2,
    title: { hi: "3000 गौवंश — बकिया बैराज रेस्क्यू", en: "1500 Cattle — Bakiya Barrage Rescue" },
    location: { hi: "सतना-रीवा बॉर्डर", en: "Satna-Rewa Border" },
    date: { hi: "अगस्त 2022", en: "August 2022" },
    desc: {
      hi: "सतना-रीवा बॉर्डर पर बने नहर में 3 वर्षों में। करीब 2500  से 3000 गौवंशो को  क्रूरता पूर्ण  ढकेला गया। बिना भोजन और पानी के गौवंश तड़प रहे थे। जिसे अटल कामधेनु गौसेवा संस्थान द्वारा स्थानीय। प्रशासन और स्थानीय गौ सेवकों की मदद से रेस्क्यू किया गया।",
      en: "Over the past three years, approximately 2,500 to 3,000 cows were brutally pushed into a canal on the Satna-Rewa border. They were suffering without food and water. They were rescued by the Atal Kamdhenu Gauseva Sansthan with the help of the local administration and local cow protectors.",
    },
    result: { hi: "सभी 1500 सुरक्षित ✅", en: "All 1500 Safe ✅" },
  },
  {
    img: cowPortrait,
    title: { hi: "नंदिनी — जलने से बचाव", en: "Nandini — Burn Rescue" },
    location: { hi: "रीवा", en: "Rewa" },
    date: { hi: "नवंबर 2023", en: "November 2023" },
    desc: {
      hi: "हनुमना में 8 गायों को जिंदा जला दिया गया था। नंदिनी गंभीर रूप से जली हुई थी लेकिन जीवित बच गई। 6 महीने के गहन उपचार के बाद नंदिनी ठीक हुई। संस्थान के प्रयास से FIR दर्ज हुई और ₹80,000 मुआवजा मिला।",
      en: "8 cows were burnt alive in Hanumana. Nandini was severely burned but survived. After 6 months of intensive treatment, Nandini recovered. Through the organization's efforts, an FIR was filed and ₹80,000 compensation was received.",
    },
    result: { hi: "उपचार सफल + FIR दर्ज ✅", en: "Treatment Successful + FIR Filed ✅" },
  },
];

const SuccessStories = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={shelter2} alt="Success Stories" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-gold/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "सफलता की कहानियाँ" : "SUCCESS STORIES"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {lang === "hi" ? "बदलाव की कहानियाँ" : "Stories of Change"}
              </h1>
              <div className="w-20 h-1 bg-gold rounded-full mb-6" />
              <p className="text-xl text-cream/70 font-body max-w-2xl">
                {lang === "hi"
                  ? "हर रेस्क्यू एक कहानी है — दर्द से राहत की, अंधेरे से उजाले की"
                  : "Every rescue is a story — from pain to relief, from darkness to light"}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-14 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { target: 4000, suffix: "+", label: { hi: "कुल रेस्क्यू", en: "Total Rescues" } },
              { target: 1500, suffix: "+", label: { hi: "सबसे बड़ा रेस्क्यू", en: "Largest Rescue" } },
              { target: 95, suffix: "%", label: { hi: "सफलता दर", en: "Success Rate" } },
              { target: 350, suffix: "+", label: { hi: "नाद स्थापित", en: "Troughs Installed" } },
            ].map((s, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-1">
                  <AnimatedCounter target={s.target} suffix={s.suffix} />
                </div>
                <div className="text-sm font-body text-primary-foreground/70">{s.label[lang]}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-20 max-w-5xl mx-auto">
            {stories.map((story, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="overflow-hidden rounded-2xl shadow-2xl group">
                      <img src={story.img} alt={story.title[lang]} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <span className="flex items-center gap-1 text-sm font-body text-primary font-semibold">
                        <MapPin className="h-4 w-4" /> {story.location[lang]}
                      </span>
                      <span className="flex items-center gap-1 text-sm font-body text-muted-foreground">
                        <Calendar className="h-4 w-4" /> {story.date[lang]}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">{story.title[lang]}</h3>
                    <p className="font-body text-muted-foreground leading-relaxed mb-4">{story.desc[lang]}</p>
                    <div className="inline-block bg-secondary/10 text-secondary font-body font-bold px-4 py-2 rounded-xl text-sm">
                      {story.result[lang]}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Quote className="h-12 w-12 mx-auto mb-6 text-primary/30" />
            <blockquote className="text-2xl md:text-3xl font-display font-bold leading-relaxed mb-6">
              {lang === "hi"
                ? "हम में इतना सामर्थ्य नहीं जो सबके कष्ट दूर कर सके, लेकिन हम इतने कमजोर भी नहीं कि किसी के कष्ट को देख उसे अनदेखा कर दें।"
                : "We may not have the power to end everyone's suffering, but we are not so weak that we can ignore someone's pain."}
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-saffron-light">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              {lang === "hi" ? "अगली कहानी आपकी मदद से लिखी जाएगी" : "The Next Story Will Be Written With Your Help"}
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="font-body text-lg px-10 py-6 rounded-xl shadow-xl hover:scale-105 transition-transform">
                <Link to="/donate"><Heart className="h-5 w-5 mr-2" />{lang === "hi" ? "दान करें" : "Donate Now"}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-body text-lg px-10 py-6 rounded-xl">
                <Link to="/volunteer">{lang === "hi" ? "स्वयंसेवक बनें" : "Become a Volunteer"} <ArrowRight className="h-4 w-4 ml-2" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;
