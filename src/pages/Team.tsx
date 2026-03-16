import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Facebook, Instagram, Linkedin, Phone, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import SocialLinks from "@/components/SocialLinks";
import teamWork from "@/assets/team-work.jpg";
import team1 from "@/assets/gaurav-1.jpg";
import team2 from "@/assets/Cofounder.jpg";
import team3 from "@/assets/rescuer-1.jpg";
import team4 from "@/assets/mypic.jpg";
import team7 from  "@/assets/hearrescuer.jpg"
import team6 from "@/assets/team-1.jpg";
import team8 from "@/assets/team-2.jpg";
import team5 from "@/assets/team-3.jpg";
import team9 from "@/assets/team-4.jpg";
import team10 from "@/assets/team-5.jpg";
import team11 from "@/assets/team-7.jpg";
import team12 from "@/assets/team-8.jpg";
import team13 from "@/assets/team-9.jpg";

import team14 from "@/assets/team-10.jpg";
import team15 from "@/assets/team-11.jpg";
import team16 from "@/assets/team-12.jpg";
import team17 from "@/assets/team-13.jpg";
import team18 from "@/assets/team-14.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const } }),
};

const teamMembers = [
  {
    img: team1,
    name: { hi: "गौरव राल्ही मिश्रा", en: "Gaurav Ralhi Mishra" },
    role: { hi: "संस्थापक एवं अध्यक्ष", en: "Founder & President" },
    desc: {
      hi: "क्रांतिकारी मंगल पांडेय से प्रेरित होकर 2017 में संस्थान की स्थापना की। गौसेवा के प्रति अटूट समर्पण।",
      en: "Inspired by revolutionary Mangal Pandey, founded the organization in 2017. Unwavering dedication to cow service.",
    },
    fullDesc: {
      hi: null,
      en: null,
    },
    socials: {
      facebook: "https://www.facebook.com/profile.php?id=100089381596121&ref=NONE_ig_profile_ac",
      instagram: "https://www.instagram.com/gauravralhimishra",
      linkedin: "https://www.linkedin.com/in/gaurav-ralhi-mishra-9aab3220b",
    },
  },
  {
    img: team11,
    name: { hi: "दीपक उपाध्याय", en: "Deepak Upadhyay" },
    role: { hi: "सहसंस्थापक एवं अध्यक्ष", en: "Co-Founder & President" },
    desc: {
      hi: "संस्थान के प्रारंभिक काल से जुड़े सह-संस्थापक। ELEGANT TMT, मध्यप्रदेश में उच्च पद पर कार्यरत।",
      en: "Co-founder associated since the early days. Currently serving in a senior position at ELEGANT TMT, Madhya Pradesh.",
    },
    fullDesc: {
      hi: `हमारे संस्थान के प्रारंभिक काल से ही जुड़े रहे सह-संस्थापक आदरणीय श्री दीपक उपाध्याय जी (शहडोल) आज ELEGANT TMT, मध्यप्रदेश में उच्च पद पर कार्यरत होने के बावजूद भी संस्थान के प्रति अपनी निष्ठा, समर्पण और आत्मीयता को निरंतर बनाए हुए हैं।

संस्थान की स्थापना से लेकर आज तक वे अपनी व्यस्ततम दिनचर्या के बीच भी समय निकालकर संस्थान के कार्यों में सक्रिय सहयोग प्रदान करते हैं तथा अपने मार्गदर्शन से संस्थान के संचालन को सुचारू, सुदृढ़ और प्रेरणादायक बनाए रखते हैं।

विगत लगभग दस वर्षों से नौकरी के कारण उन्हें जहाँ भी रहना पड़ा हो, किंतु संस्थान के प्रति उनका लगाव और सेवा-भाव कभी कम नहीं हुआ। यह उनके सरल, विनम्र और कर्तव्यनिष्ठ स्वभाव का ही प्रतिफल है कि वे सदैव समाज और संस्थान के हित को सर्वोपरि रखते हैं।

उनका यह मानना है कि सेवा ही मनुष्य जीवन का सर्वोच्च धर्म और प्रथम कर्तव्य है, और प्रत्येक व्यक्ति को समाज के लिए कुछ न कुछ योगदान अवश्य देना चाहिए।

हम सभी उनके उज्ज्वल व्यक्तित्व, सेवा-भाव और समर्पण से प्रेरणा ग्रहण करते हैं।

हम पवित्र गौमाता से प्रार्थना करते हैं कि उनके जीवन में सदैव उन्नति, सुख-समृद्धि और यश की वृद्धि होती रहे तथा उनके हृदय में करुणा, सेवा और समाजहित का यह पावन भाव सदैव बना रहे।

जय गौ माता। 🙏`,
      en: `Co-founder Shri Deepak Upadhyay ji (Shahdol), associated with our organization since its very beginning, continues to maintain his dedication, devotion and affinity towards the organization despite serving in a senior position at ELEGANT TMT, Madhya Pradesh.

From the founding of the organization till today, he takes out time from his busiest schedule to actively contribute to the organization's work and keeps the functioning smooth, strong and inspiring through his guidance.

For nearly ten years, wherever his job may have taken him, his attachment and spirit of service towards the organization has never diminished. It is a result of his simple, humble and dutiful nature that he always places the interest of society and the organization above all.

He believes that service is the highest dharma and primary duty of human life, and every person must contribute something to society.

We all draw inspiration from his brilliant personality, spirit of service and dedication.

We pray to the holy Gaumata that his life may always be filled with progress, happiness, prosperity and fame, and that this sacred spirit of compassion, service and social welfare may always remain in his heart.

Jai Gau Mata. 🙏`,
    },
    socials: {
      facebook: "https://www.facebook.com/profile.php?id=100089381596121&ref=NONE_ig_profile_ac",
      instagram: "https://www.instagram.com/gauravralhimishra",
      linkedin: "https://www.linkedin.com/in/gaurav-ralhi-mishra-9aab3220b",
    },
  },
  {
    img: team2,
    name: { hi: "प्रभाकर मिश्रा", en: "Prabhakar Mishra" },
    role: { hi: "सहसंस्थापक एवं कोषाध्यक्ष", en: "Co-founder and Treasurer" },
    desc: {
      hi: "10+ वर्षों का अनुभव। हजारों घायल गौवंश का सफल उपचार कर चुके हैं।",
      en: "10+ years of experience. Successfully treated thousands of injured cattle.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team3,
    name: { hi: "प्रकाश सेन", en: "Prakash Sen" },
    role: { hi: "रेस्क्यूअर", en: "Rescuer" },
    desc: {
      hi: "24×7 रेस्क्यू ऑपरेशन का नेतृत्व। 2000+ सफल रेस्क्यू ऑपरेशन।",
      en: "Leads 24×7 rescue operations. 2000+ successful rescue operations.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team7,
    name: { hi: "सार्थक मिश्रा", en: "Sarthak Mishra" },
    role: { hi: "रेस्क्यू टीम प्रमुख", en: "Rescue Team Head" },
    desc: {
      hi: "सामुदायिक जागरूकता अभियान, गौशाला सुधार और प्रशासनिक कार्य का नेतृत्व।",
      en: "Leads community awareness campaigns, gaushala improvement and administrative work.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team4,
    name: { hi: "ऋषभ बर्मन", en: "Rishabh Barman" },
    role: { hi: "वेबसाइट डेवलपर और प्रबंधक", en: "Website Developer and Manager" },
    desc: {
      hi: "सामुदायिक जागरूकता अभियान, गौशाला सुधार और प्रशासनिक कार्य का नेतृत्व।",
      en: "Leads community awareness campaigns, gaushala improvement and administrative work.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      instagram: "https://instagram.com/d.rishabh64",
      linkedin: "https://www.linkedin.com/in/rishabh-barman-7aa397302/",
    },
  },
  {
    img: team13,
    name: { hi: "उत्कर्ष सिंह गहरवार (सिंगरौली)", en: "Utkarsh Singh Gharwar (Singarauli)" },
    role: { hi: "रेस्क्यूअर", en: "Rescuer" },
    desc: {
      hi: "सामुदायिक जागरूकता अभियान, गौशाला सुधार और प्रशासनिक कार्य का नेतृत्व।",
      en: "Leads community awareness campaigns, gaushala improvement and administrative work.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team8,
    name: { hi: "विवेक तिवारी (सिधी)", en: "Vivek Tiwari (Sidhi)" },
    role: { hi: "रेस्क्यूअर", en: "Rescuer" },
    desc: {
      hi: "सामुदायिक जागरूकता अभियान, गौशाला सुधार और प्रशासनिक कार्य का नेतृत्व।",
      en: "Leads community awareness campaigns, gaushala improvement and administrative work.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team6,
    name: { hi: "सागर गुप्ता", en: "Sagar Gupta" },
    role: { hi: "रेस्क्यूअर", en: "Rescuer" },
    desc: {
      hi: "सामुदायिक जागरूकता अभियान, गौशाला सुधार और प्रशासनिक कार्य का नेतृत्व।",
      en: "Leads community awareness campaigns, gaushala improvement and administrative work.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },

 {
    img: team12,
    name: { hi: "प्रियांश मिश्रा", en: "Priyansh Mishra" },
    role: { hi: "रेस्क्यूअर", en: "Rescuer" },
    desc: {
      hi: "सामुदायिक जागरूकता अभियान, गौशाला सुधार और प्रशासनिक कार्य का नेतृत्व।",
      en: "Leads community awareness campaigns, gaushala improvement and administrative work.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team5,
    name: { hi: "गौ राम दुबे", en: "Gau Ram Dubey" },
    role: { hi: "रेस्क्यूअर", en: "Rescuer" },
    desc: {
      hi: "आध्यात्मिक मार्गदर्शक। गौसेवा के धार्मिक और सांस्कृतिक महत्व पर जनजागरूकता।",
      en: "Spiritual guide. Public awareness on religious and cultural importance of cow service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team9,
    name: { hi: "संस्कार द्विवेदी", en: "Sanskar Dwivedi" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    img: team10,
    name: { hi: "शिवम त्रिपाठी", en: "Shivam Tripathi" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },

  {
    img: team14,
    name: { hi: "शिवम् पनिका", en: "Shivam Panika" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },

  {
    img: team15,
    name: { hi: "गौरव सिंह बघेल (रामपुर नैकिन,सीधी जिला )", en: "Gaurav Singh Baghel (Rampur Naikin, Sidhi District)" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },

  {
    img: team16,
    name: { hi: "अमीष तिवारी ( जिला उमरिया)", en: "Amish Tiwari (Umaria District)" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },

  {
    img: team17,
    name: { hi: "शुभम पाठक (नारोजाबाद)", en: "Shubham Pathak (Narojabad)" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },
    fullDesc: { hi: null, en: null },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },

  {
    img: team18,
    name: { hi: "प्रवीण सोनी", en: "Praveen Soni" },
    role: { hi: "युवा कोऑर्डिनेटर", en: "Youth Coordinator" },
    desc: {
      hi: "युवा स्वयंसेवकों को जोड़ना, ब्लड डोनेशन कैंप और प्रकृति सेवा का नेतृत्व।",
      en: "Connecting youth volunteers, leading blood donation camps and nature service.",
    },

    fullDesc: {
      hi: `स्क्रिप्ट राइटर और सोशल मीडिया कोऑर्डिनेटर

धार्मिक भावनाओं से संपर्क में आने और श्री गौरव से प्रेरित होकर, अपनी लेखनी के माध्यम से लोगों में जागरूकता फैलाना`,
      en: `Script writer and Social Media coordinator

Inspired by coming into contact with religious feelings and Mr. Gaurav, raising awareness among people through one's writing`,
    },
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
];

// Team Card Component with expandable description
const TeamCard = ({ member, index, lang }: { member: typeof teamMembers[0]; index: number; lang: "hi" | "en" }) => {
  const [expanded, setExpanded] = useState(false);
  const hasFullDesc = member.fullDesc?.[lang] !== null;

  return (
    <motion.div custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn}>
      <Card className="h-full overflow-hidden group hover:shadow-2xl transition-all duration-500 border-none shadow-lg">
        <div className="relative h-80 overflow-hidden">
          <img
            src={member.img}
            alt={member.name[lang]}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-earth/90 via-earth/20 to-transparent" />
          {/* Social links overlay */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
            {"facebook" in member.socials && (
              <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Facebook className="h-4 w-4" />
              </a>
            )}
            <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
              <Instagram className="h-4 w-4" />
            </a>
            {"linkedin" in member.socials && (
              <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
            )}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h3 className="font-display text-2xl font-bold text-cream mb-1">
              {member.name[lang]}
            </h3>
            <span className="inline-block bg-primary px-3 py-1 rounded-full text-xs font-body font-bold text-primary-foreground">
              {member.role[lang]}
            </span>
          </div>
        </div>

        <CardContent className="p-6">
          {/* Short description always visible */}
          <p className="text-sm text-muted-foreground font-body leading-relaxed mb-3">
            {member.desc[lang]}
          </p>

          {/* Expanded full description */}
          <AnimatePresence>
            {expanded && hasFullDesc && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="pt-2 pb-3 border-t border-border mt-2">
                  {member.fullDesc[lang]!.split("\n\n").map((para, i) => (
                    <p key={i} className="text-sm text-muted-foreground font-body leading-relaxed mb-3 last:mb-0">
                      {para}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Read More / Read Less button */}
          {hasFullDesc && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-xs font-body font-bold text-primary hover:text-primary/80 transition-colors mt-1 mb-3"
            >
              {expanded
                ? (lang === "hi" ? "कम पढ़ें" : "Read Less")
                : (lang === "hi" ? "और पढ़ें" : "Read More")}
              {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>
          )}

          {/* Social icons at bottom */}
          <div className="flex gap-3 pt-2 border-t border-border">
            {"facebook" in member.socials && (
              <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-600 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
            )}
            <a href={member.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-pink-500 transition-colors">
              <Instagram className="h-4 w-4" />
            </a>
            {"linkedin" in member.socials && (
              <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-700 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const Team = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={teamWork} alt="Our Team" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-gold/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "हमारे योद्धा" : "OUR WARRIORS"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {lang === "hi" ? "हमारी टीम" : "Our Team"}
              </h1>
              <div className="w-20 h-1 bg-gold rounded-full mb-6" />
              <p className="text-xl text-cream/70 font-body max-w-2xl">
                {lang === "hi"
                  ? "वो समर्पित लोग जो दिन-रात गौमाता की सेवा में लगे रहते हैं"
                  : "The dedicated people who work day and night in service of cows"}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {teamMembers.map((member, i) => (
              <TeamCard key={i} member={member} index={i} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Follow Us */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {lang === "hi" ? "सोशल मीडिया पर जुड़ें" : "Follow Us on Social Media"}
            </h2>
            <p className="font-body text-muted-foreground mb-8">
              {lang === "hi" ? "हमारे काम की तस्वीरें और वीडियो देखें" : "See photos and videos of our work"}
            </p>
            <SocialLinks variant="card" size="lg" className="justify-center" />
          </motion.div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {lang === "hi" ? "हमारी टीम से जुड़ें" : "Join Our Team"}
            </h2>
            <p className="text-lg opacity-80 font-body max-w-2xl mx-auto mb-8">
              {lang === "hi"
                ? "अगर आप भी गौसेवा में अपना योगदान देना चाहते हैं, तो आज ही हमसे संपर्क करें"
                : "If you also want to contribute to cow service, contact us today"}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:9691567542" className="inline-flex items-center gap-2 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/20 px-8 py-4 rounded-xl font-body font-bold text-lg transition-all hover:scale-105">
                <Phone className="h-5 w-5" /> 9691567542
              </a>
              <a href="https://wa.me/919691567542" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/90 px-8 py-4 rounded-xl font-body font-bold text-lg transition-all hover:scale-105">
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Team;