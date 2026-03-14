import { motion } from "framer-motion";
import {
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart, UtensilsCrossed,
  Package, Dog, Siren, SignpostBig, Disc, Users, AlertTriangle, Ship, Lock, Lightbulb,
  TrendingUp, Clock, Target, Award, Calendar, Flag, Star, CheckCircle
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedCounter from "@/components/AnimatedCounter";
import rescue1 from "@/assets/rescue-1.jpg";
import rescue2 from "@/assets/rescue-2.jpg";
import shelter1 from "@/assets/shelter-1.jpg";
import shelter2 from "@/assets/shelter-2.jpg";
import frutparty1 from "@/assets/frutparty-1.jpg";
import natureService from "@/assets/nature-service.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";
import teamWork from "@/assets/team-work.jpg";
import shelter4 from "@/assets/shelter-4.jpg";


const serviceIcons = [
  Droplets, Snowflake, Recycle, ShieldAlert, Phone, Home, Leaf, Heart,
  UtensilsCrossed, Package, Dog, Siren, SignpostBig, Disc, Users,
];
const incidentIcons = [AlertTriangle, Ship, Lock, Lightbulb];

const serviceDetails: { hi: string; en: string }[] = [
  { hi: "शहडोल, सिंगरौली, धनपुरी, उमरिया सहित 10+ शहरों में घरों के बाहर पानी की नाद रखवाकर गर्मियों में गौवंश को पेयजल की व्यवस्था। अब तक 550+ नाद स्थापित।", en: "Water troughs placed outside homes in 10+ cities including Shahdol, Singrauli, Dhanpuri, Umaria. Over 550+ troughs installed to provide drinking water to cattle during summers." },
  { hi: "भीषण ठंड में गौवंशों को गर्म रखने के लिए जगह-जगह पैरा (भूसा) का वितरण। रात में तापमान 5°C से नीचे जाने पर विशेष अभियान।", en: "Distribution of straw at various locations to keep cattle warm during severe cold. Special campaigns when night temperature drops below 5°C." },
  { hi: "प्लास्टिक पॉलिथीन की सफाई अभियान और दोना-पत्तल (पत्तों से बने बर्तन) की प्रथा को पुनर्जीवित करने का प्रयास। स्कूलों और कॉलेजों में जागरूकता कार्यक्रम।", en: "Plastic polythene cleaning drives and efforts to revive dona-pattal (leaf plate) tradition. Awareness programs in schools and colleges." },
  { hi: "COVID-19 लॉकडाउन के दौरान भी एक दिन भी रेस्क्यू सेवा नहीं रुकी। 200+ गौवंश का रेस्क्यू लॉकडाउन अवधि में किया गया।", en: "Rescue service did not stop even for a single day during COVID-19 lockdown. 200+ cattle rescued during the lockdown period." },
  { hi: "24×7 हेल्पलाइन पर कॉल आने के 30 मिनट के भीतर टीम मौके पर पहुँचती है। एम्बुलेंस, प्राथमिक चिकित्सा किट, और trained स्वयंसेवकों की टीम हमेशा तैयार।", en: "Team reaches the spot within 30 minutes of receiving a call on the 24×7 helpline. Ambulance, first-aid kit, and trained volunteer team always ready." },
  { hi: "कल्याणपुर गौ हॉस्पिटल में 200+ गौवंश की क्षमता। सर्जरी, दवाइयाँ, और पोषण — सब कुछ परिवार के सदस्य की तरह।", en: "Capacity for 200+ cattle at Kalyanpur Cow Hospital. Surgery, medicines, and nutrition — everything like a family member." },
  { hi: "10,000+ पौधे निशुल्क वितरित। नदियों, तालाबों के घाटों और पहाड़ों की नियमित सफाई अभियान। वन संवर्धन कार्यक्रम।", en: "10,000+ saplings distributed free. Regular cleaning drives of rivers, pond ghats and mountains. Forest enrichment programs." },
  { hi: "अब तक सैकड़ों जरूरतमंद मरीज़ों को ब्लड उपलब्ध कराया गया। स्वयंसेवकों का Blood Donor Registry बनाया गया।", en: "Blood provided to hundreds of needy patients so far. A Blood Donor Registry of volunteers has been created." },
  { hi: "हर महीने निराश्रित गौवंश और श्वानों के लिए चलित भंडारे का आयोजन। त्योहारों पर विशेष भोजन वितरण।", en: "Monthly mobile community feeding for destitute cattle and dogs. Special food distribution during festivals." },
  { hi: "शुद्ध गोबर से बने कंडे (उपले) और जैविक खाद किसानों को निशुल्क उपलब्ध। गौमूत्र से जैविक कीटनाशक बनाने की ट्रेनिंग।", en: "Pure cow dung cakes and organic manure available free to farmers. Training on making organic pesticides from cow urine." },
  { hi: "सड़क के बीमार-घायल कुत्तों का इलाज, Anti-Rabies वैक्सीन, और देशी नस्ल के कुत्तों को गोद लेने की अपील।", en: "Treatment of sick-injured street dogs, Anti-Rabies vaccination, and appeal to adopt native breed dogs." },
  { hi: "पुलिस प्रशासन के सहयोग से 3 बार बड़ी गौ तस्करी रोकी गई। FIR दर्ज कराई गई और तस्करों को गिरफ्तार कराया।", en: "3 major cow smuggling operations stopped with police support. FIRs filed and smugglers arrested." },
  { hi: "रीवा रोड और बुढ़ार रोड जैसे हाई-स्पीड हाइवे पर Reflective संकेतक लगवाए गए जिससे रात में दुर्घटनाएँ कम हुईं।", en: "Reflective signs installed on high-speed highways like Rewa Road and Budhar Road, reducing nighttime accidents." },
  { hi: "रात में सड़क पर बैठने वाले गौवंशों को चमकने वाली Radium Belt लगाकर हज़ारों दुर्घटनाएँ रोकी गईं।", en: "Thousands of accidents prevented by attaching glowing Radium Belts to cattle sitting on roads at night." },
  { hi: "नशे और ग़लत रास्ते पर चल रहे युवाओं को गौसेवा और सामाजिक कार्यों से जोड़कर उन्हें सम्मानजनक जीवन जीने का अवसर दिया।", en: "Youth on wrong paths connected to cow service and social work, giving them opportunities to live with dignity." },
];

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
  { value: 25000, label: { hi: "गौवंश रेस्क्यू", en: "Cattle Rescued" }, icon: Heart },
  { value: 550, label: { hi: "नाद लगवाई", en: "Water Troughs" }, icon: Droplets },
  { value: 10, label: { hi: "शहरों में सेवा", en: "Cities Served" }, icon: Target },
  { value: 200, label: { hi: "गौवंश आश्रम में", en: "Cattle in Shelter" }, icon: Home },
];

const achievements = [
  { year: "2017", title: { hi: "संस्थान की स्थापना", en: "Organization Founded" }, desc: { hi: "19 जुलाई 2017 को कल्याणपुर, शहडोल में स्थापना", en: "Founded on July 19, 2017 in Kalyanpur, Shahdol" }, icon: Flag },
  { year: "2018", title: { hi: "पहला गौ आश्रम", en: "First Cow Shelter" }, desc: { hi: "कल्याणपुर में पहले गौ आश्रम की शुरुआत, 50+ गौवंश की क्षमता", en: "First cow shelter started in Kalyanpur with 50+ cattle capacity" }, icon: Home },
  { year: "2019", title: { hi: "550+ नाद अभियान", en: "550+ Trough Campaign" }, desc: { hi: "हर घर नाद सेवा के तहत 550+ पानी की नाद स्थापित", en: "550+ water troughs installed under Har Ghar Naad Sewa campaign" }, icon: Droplets },
  { year: "2020", title: { hi: "COVID में भी सेवा जारी", en: "Service During COVID" }, desc: { hi: "लॉकडाउन में भी एक दिन नहीं रुके, 200+ रेस्क्यू", en: "Did not stop for a single day during lockdown, 200+ rescues" }, icon: ShieldAlert },
  { year: "2021", title: { hi: "10+ शहरों में विस्तार", en: "Expanded to 10+ Cities" }, desc: { hi: "रीवा, सतना, सीहोर, इंदौर समेत 10+ शहरों में सेवा", en: "Service expanded to 10+ cities including Rewa, Satna, Sehore, Indore" }, icon: Target },
  { year: "2022", title: { hi: "3000 गौवंश रेस्क्यू", en: "3000 Cattle Barrage Rescue" }, desc: { hi: "बकिया बैराज में 3000 गौवंश का ऐतिहासिक रेस्क्यू", en: "Historic rescue of 3000 cattle at Bakiya Barrage" }, icon: Star },
  { year: "2023", title: { hi: "गौ हॉस्पिटल अपग्रेड", en: "Hospital Upgrade" }, desc: { hi: "कल्याणपुर गौ हॉस्पिटल को 200+ क्षमता तक उन्नत किया", en: "Kalyanpur Cow Hospital upgraded to 200+ capacity" }, icon: Award },
  { year: "2024", title: { hi: "4000+ रेस्क्यू मील का पत्थर", en: "4000+ Rescue Milestone" }, desc: { hi: "4000+ गौवंश रेस्क्यू का ऐतिहासिक मील का पत्थर", en: "Historic milestone of 4000+ cattle rescues" }, icon: CheckCircle },
  { year: "2025", title: { hi: "डिजिटल उपस्थिति", en: "Digital Presence" }, desc: { hi: "संस्थान की आधिकारिक वेबसाइट और सोशल मीडिया पर 30,000+ फॉलोअर्स", en: "Official website launched and 30,000+ followers on social media" }, icon: TrendingUp },
  { year: "2026", title: { hi: "25,000+ जानवर रेस्क्यू", en: "25,000+ Animals Rescued" }, desc: { hi: "25,000+ जानवर रेस्क्यू का ऐतिहासिक मील का पत्थर — सेवा जारी है!", en: "Historic milestone of 25,000+ Animals rescues — service continues!" }, icon: Star },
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

      {/* Impact Stats with Animated Counters */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(var(--gold)/0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} className="text-center group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors"
                >
                  <stat.icon className="h-7 w-7 text-primary-foreground" />
                </motion.div>
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-1">
                  <AnimatedCounter target={stat.value} suffix="+" />
                </div>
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
              { img: frutparty1, label: { hi: "गायों के लिए भंडारा", en: "Feast for cows" } },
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
                { step: "02", title: { hi: "त्वरित रेस्क्यू", en: "Quick Rescue" }, desc: { hi: "टीम 30 मिनट में मौके पर पहुँचती है और गौवंश को सुरक्षित निकालती है", en: "Team reaches spot within 30 minutes and safely rescues the cattle" } },
                { step: "03", title: { hi: "उपचार और देखभाल", en: "Treatment & Care" }, desc: { hi: "कल्याणपुर गौ हॉस्पिटल में सर्जरी, दवाइयाँ और पोषण — परिवार की तरह", en: "Surgery, medicines and nutrition at Kalyanpur Cow Hospital — like family" } },
                { step: "04", title: { hi: "पुनर्वास", en: "Rehabilitation" }, desc: { hi: "स्वस्थ होने पर गौ आश्रम में आजीवन देखभाल और सुरक्षा", en: "Lifelong care and protection at cow shelter after recovery" } },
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

      {/* Services Grid - Expanded with Details */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {lang === "hi" ? "हमारी 15+ सेवाएं" : "Our 15+ Services"}
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
              {lang === "hi"
                ? "संस्थान द्वारा गौसेवा के साथ-साथ पर्यावरण संरक्षण, रक्तदान, युवा पुनर्वास और सामुदायिक विकास जैसी विभिन्न सेवाएं प्रदान की जाती हैं"
                : "The organization provides diverse services including cow service, environmental protection, blood donation, youth rehabilitation and community development"}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {translations.work.services.map((service, i) => {
              const Icon = serviceIcons[i] || Heart;
              const detail = serviceDetails[i];
              return (
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn}>
                  <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-border/50 group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-3">
                        <motion.div
                          whileHover={{ scale: 1.15, rotate: -5 }}
                          className="bg-primary/10 p-3 rounded-xl shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                        >
                          <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                        </motion.div>
                        <div>
                          <h3 className="font-display text-lg font-bold mb-1">
                            {t(service.title, lang)}
                          </h3>
                          <p className="text-sm text-muted-foreground font-body leading-relaxed mb-2">
                            {t(service.desc, lang)}
                          </p>
                        </div>
                      </div>
                      {detail && (
                        <div className="pl-[52px] border-t border-border/50 pt-3">
                          <p className="text-xs text-muted-foreground/80 font-body leading-relaxed">
                            {detail[lang]}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-24 bg-earth relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--gold)/0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 bg-gold/20 rounded-full text-gold text-sm font-body font-bold mb-4">
              <Award className="h-4 w-4 inline mr-1" />
              {lang === "hi" ? "उपलब्धियाँ" : "ACHIEVEMENTS"}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cream">
              {lang === "hi" ? "हमारी यात्रा" : "Our Journey"}
            </h2>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 -translate-x-1/2 hidden md:block" />
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gold/30 md:hidden" />

            {achievements.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className={`relative flex items-center mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="w-12 h-12 rounded-full bg-gold flex items-center justify-center shadow-lg shadow-gold/30"
                  >
                    <item.icon className="h-5 w-5 text-earth" />
                  </motion.div>
                </div>

                {/* Content card */}
                <div className={`ml-20 md:ml-0 md:w-[45%] ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <Card className="border-none shadow-xl bg-card/10 backdrop-blur-sm hover:bg-card/20 transition-all duration-500 group">
                    <CardContent className="p-6">
                      <span className="text-gold font-display font-bold text-2xl">{item.year}</span>
                      <h3 className="font-display font-bold text-cream text-lg mt-1 mb-2 group-hover:text-gold transition-colors">
                        {item.title[lang]}
                      </h3>
                      <p className="font-body text-sm text-cream/60 leading-relaxed">
                        {item.desc[lang]}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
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
                  ? "हमने अब तक 25000+ गौवंश को बचाया है। हर रेस्क्यू एक कहानी है — दर्द से राहत की, अंधेरे से उजाले की। बिना किसी सरकारी मदद के, केवल जनता के सहयोग से ये सब संभव हुआ है।"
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
                <motion.img whileHover={{ scale: 1.05 }} src={rescue1} alt="Before" className="rounded-2xl shadow-xl w-full h-48 object-cover" />
                <motion.img whileHover={{ scale: 1.05 }} src={shelter1} alt="After" className="rounded-2xl shadow-xl w-full h-48 object-cover" />
                <motion.img whileHover={{ scale: 1.05 }} src={shelter4} alt="Shelter" className="rounded-2xl shadow-xl w-full h-48 object-cover col-span-2" />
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
                        <motion.div whileHover={{ scale: 1.1 }} className="bg-primary p-3 rounded-xl shrink-0">
                          <Icon className="h-6 w-6 text-primary-foreground" />
                        </motion.div>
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
