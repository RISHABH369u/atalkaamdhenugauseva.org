import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image, Play, X, ChevronLeft, ChevronRight, Youtube, Trophy, Leaf } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import rescue1 from "@/assets/cowtreatment.jpg";
import rescue2 from "@/assets/nightrescue.jpg";
import rescue3 from "@/assets/rescue-1.jpg";
import shelter1 from "@/assets/shelter-1.jpg";
import shelter2 from "@/assets/shelter-3.jpg";
import cowPortrait from "@/assets/cattlewithmother.jpg";
import teamWork from "@/assets/recovery-2.jpg";
import natureService from "@/assets/nature-service.jpg";
import event1 from "@/assets/yatra-1.jpg";
import event2 from "@/assets/frutparty-1.jpg";
import products from "@/assets/products.jpg";
import heroBg from "@/assets/feedingcow.jpg";
import achievement1 from "@/assets/achievement_2.jpg";
import achievement3 from "@/assets/achievement_4.jpg";
import achievement4 from "@/assets/achievement_5.jpg";
import achievement5 from "@/assets/achievement_6.jpg";
import achievement6 from "@/assets/moneyaward-1.jpg";
import wildlife1 from "@/assets/wildlife-1.jpg";
import wildlife2 from "@/assets/wildlife-2.jpg";

// ================================================================
// 🦁 WILDLIFE IMAGES — Yahan apni wildlife images import karo
// Step 1: Apni images src/assets/ mein rakh do
// Step 2: Neeche import karo jaise:
//   import wildlife1 from "@/assets/wildlife-1.jpg";
//   import wildlife2 from "@/assets/wildlife-2.jpg";
// Step 3: photos array mein add karo (neeche dekho Wildlife section)
// ================================================================
// import wildlife1 from "@/assets/wildlife-1.jpg";
// import wildlife2 from "@/assets/wildlife-2.jpg";
// import wildlife3 from "@/assets/wildlife-3.jpg";

const categories = ["all", "rescue", "shelter", "events", "awards", "wildlife"] as const;

const photos = [
  // ── Rescue ──
  { id: 1,  src: rescue3,     category: "rescue"   as const, alt: "Veterinarian treating cow",   title: { hi: "पशु चिकित्सक द्वारा उपचार",    en: "Veterinary Treatment"     }, desc: { hi: "घायल पिल्ले का पशु चिकित्सक द्वारा कल्याणपुर गौ हॉस्पिटल में उपचार", en: "Injured puppy being treated by veterinarian at Kalyanpur Cow Hospital" } },
  { id: 4,  src: rescue2,     category: "rescue"   as const, alt: "Night rescue operation",      title: { hi: "रात्रि रेस्क्यू ऑपरेशन",         en: "Night Rescue Operation"   }, desc: { hi: "आपातकालीन रात्रि रेस्क्यू — घायल गाय को सुरक्षित स्थान पर लाया गया", en: "Emergency night rescue — injured cow brought to safety" } },
  { id: 11, src: rescue1,     category: "rescue"   as const, alt: "Treatment",                   title: { hi: "आपातकालीन उपचार",                en: "Emergency Treatment"      }, desc: { hi: "सड़क दुर्घटना में घायल गाय का तत्काल उपचार", en: "Immediate treatment of cow injured in road accident" } },

  // ── Shelter ──
  { id: 2,  src: shelter1,    category: "shelter"  as const, alt: "Cows in shelter",             title: { hi: "गौ आश्रम",                       en: "Cow Shelter"              }, desc: { hi: "शहडोल गौ आश्रम में गौवंश की देखभाल", en: "Cattle care at Shahdol Cow Shelter" } },
  { id: 5,  src: cowPortrait, category: "shelter"  as const, alt: "Mother cow with calf",        title: { hi: "माँ और बछड़ा",                    en: "Mother & Calf"            }, desc: { hi: "आश्रम में गौमाता अपने बछड़े के साथ — परिवार की तरह देखभाल", en: "Mother cow with her calf at the shelter — cared for like family" } },
  { id: 8,  src: heroBg,      category: "shelter"  as const, alt: "Cows being fed",              title: { hi: "भोजन सेवा",                       en: "Feeding Service"          }, desc: { hi: "गौवंश को ताजा चारा और भोजन दिया जा रहा है", en: "Cattle being served fresh fodder and food" } },
  { id: 10, src: shelter2,    category: "shelter"  as const, alt: "Large shelter view",          title: { hi: "गौशाला दृश्य",                    en: "Shelter View"             }, desc: { hi: "विस्तृत गौशाला परिसर जहाँ सैकड़ों गौवंश की देखभाल होती है", en: "Expansive shelter campus where hundreds of cattle are cared for" } },

  // ── Events ──
  { id: 3,  src: event2,      category: "events"   as const, alt: "Community feeding event",     title: { hi: "सामुदायिक भंडारा",                en: "Community Feeding"        }, desc: { hi: "गौवंश और निराश्रित पशुओं के लिए भंडारे का आयोजन", en: "Feeding event organized for cattle and destitute animals" } },
  { id: 6,  src: teamWork,    category: "events"   as const, alt: "Team working together",       title: { hi: "टीम कार्य",                       en: "Team Work"                }, desc: { hi: "स्वयंसेवक मिलकर गौशाला की सफाई और मरम्मत कर रहे हैं", en: "Volunteers working together on shelter cleaning and maintenance" } },
  { id: 7,  src: natureService,category: "events"  as const, alt: "Tree planting",               title: { hi: "प्रकृति सेवा",                    en: "Nature Service"           }, desc: { hi: "वृक्षारोपण अभियान — प्रकृति और पशुओं दोनों की सेवा", en: "Tree planting drive — serving both nature and animals" } },
  { id: 9,  src: products,    category: "events"   as const, alt: "Cow products",                title: { hi: "गौ उत्पाद",                       en: "Cow Products"             }, desc: { hi: "शुद्ध गोबर से बने कंडे और जैविक खाद — निशुल्क वितरण", en: "Pure cow dung cakes and organic manure — free distribution" } },
  { id: 12, src: event1,      category: "events"   as const, alt: "Awareness program",           title: { hi: "जागरूकता कार्यक्रम",              en: "Awareness Program"        }, desc: { hi: "गौसेवा और पर्यावरण संरक्षण पर जागरूकता अभियान", en: "Awareness campaign on cow service and environmental protection" } },

  // ── Awards ──
  { id: 13, src: achievement1, category: "awards"  as const, alt: "Award ceremony",             title: { hi: "सम्मान समारोह",                   en: "Award Ceremony"           }, desc: { hi: "गौसेवा के क्षेत्र में उत्कृष्ट कार्य के लिए सम्मानित किया गया", en: "Honored for outstanding work in the field of cow service" } },
  { id: 14, src: achievement6, category: "awards"  as const, alt: "Recognition award",          title: { hi: "मान्यता पुरस्कार",                 en: "Recognition Award"        }, desc: { hi: "सामाजिक सेवा में योगदान के लिए विशेष पुरस्कार", en: "Special award for contribution to social service" } },
  { id: 15, src: achievement3, category: "awards"  as const, alt: "Achievement award",          title: { hi: "उपलब्धि पुरस्कार",                en: "Achievement Award"        }, desc: { hi: "7+ वर्षों की अथक सेवा के लिए सम्मान", en: "Honor for 7+ years of tireless service" } },
  { id: 16, src: achievement4, category: "awards"  as const, alt: "Certificate of excellence",  title: { hi: "श्रेष्ठता प्रमाण पत्र",           en: "Certificate of Excellence"}, desc: { hi: "गौवंश संरक्षण में उल्लेखनीय योगदान के लिए प्रमाण पत्र", en: "Certificate for remarkable contribution to cattle conservation" } },
  { id: 17, src: achievement5, category: "awards"  as const, alt: "Honor award",                title: { hi: "गौसेवा सम्मान",                   en: "Gauseva Honor"            }, desc: { hi: "समाज और गौवंश की सेवा में विशिष्ट योगदान के लिए", en: "For distinguished contribution to society and cattle welfare" } },

  // ================================================================
  // 🦁 WILDLIFE — Yahan apni images add karo

   { id: 18, src: wildlife1, category: "wildlife" as const, alt: "Injured deer rescue", title: { hi: "हिरण रेस्क्यू", en: "Deer Rescue" }, desc: { hi: "घायल हिरण का सफल रेस्क्यू और उपचार", en: "Successful rescue and treatment of injured deer" } },
   { id: 19, src: wildlife2, category: "wildlife" as const, alt: "Bird rescue",         title: { hi: "हिरण रेस्क्यू", en: "Deer Rescue" }, desc: { hi: "घायल पक्षी का उपचार और पुनर्वास", en: "Treatment and rehabilitation of injured Dear" } },
  // { id: 20, src: wildlife3, category: "wildlife" as const, alt: "Snake rescue",        title: { hi: "सर्प रेस्क्यू", en: "Snake Rescue" }, desc: { hi: "आवासीय क्षेत्र से सर्प को सुरक्षित निकाला गया", en: "Snake safely rescued from residential area" } },
  // ================================================================
];

// ================================================================
// 🎬 VIDEOS — ID replace karo
   Regular: https://youtube.com/watch?v=vnPsMlBFUlU
// Short:   https://youtube.com/shorts/XXXX  → id = "XXXX"
// Wildlife video add karne ke liye type: "wildlife_video" use karo
// ================================================================
const videos = [
  // ── Big Videos ──
  { id: "5v3sp_h5Fq4", title: { hi: "रेस्क्यू",          en: "Cow Rescue"   }, type: "video"         as const },
  { id: "EzWaO8dnK_A", title: { hi: "गौ आश्रम की सैर",   en: "Shelter Tour" }, type: "video"         as const },

  // ── Shorts ──
  { id: "7-p4Jkapqys", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },
  { id: "j2UTAiZMUZE", title: { hi: "रेस्क्यू शॉर्ट्स",  en: "Rescue Shorts"  }, type: "short"       as const },
  { id: "1GU9-QQGHys", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },
  { id: "897Lp4lUsu4", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },
  { id: "F1YqNXnWQJM", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },
  { id: "IcM-v3QjIak", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },
  { id: "HifEGlnlwrs", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },
  { id: "lUqkQ8qfo6c", title: { hi: "गौसेवा शॉर्ट्स",    en: "Gauseva Shorts" }, type: "short"       as const },

  // ================================================================
  // 🦁 WILDLIFE VIDEOS — Yahan add karo
   { id: "YOUR_WILDLIFE_VIDEO_ID", title: { hi: "वन्यजीव रेस्क्यू", en: "Wildlife Rescue" }, type: "wildlife_video" as const },
  // { id: "YOUR_WILDLIFE_SHORT_ID", title: { hi: "वन्यजीव शॉर्ट",    en: "Wildlife Short"  }, type: "wildlife_short" as const },
  // ================================================================
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.4 } }),
};

const categoryLabels: Record<string, { hi: string; en: string }> = {
  all:      { hi: "सभी",             en: "All"                        },
  rescue:   { hi: "रेस्क्यू",         en: "Rescue"                     },
  shelter:  { hi: "आश्रम",            en: "Shelter"                    },
  events:   { hi: "कार्यक्रम",        en: "Events"                     },
  awards:   { hi: "पुरस्कार",         en: "Awards"                     },
  wildlife: { hi: "वन्यजीव संरक्षण", en: "Wildlife Conservation"      },
};

const Gallery = () => {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<string>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filteredPhotos = filter === "all" ? photos : photos.filter((p) => p.category === filter);

  const openLightbox  = (idx: number) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const nextPhoto = () => setLightbox((prev) => prev !== null ? (prev + 1) % filteredPhotos.length : null);
  const prevPhoto = () => setLightbox((prev) => prev !== null ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length : null);

  const regularVideos  = videos.filter((v) => v.type === "video");
  const shorts         = videos.filter((v) => v.type === "short");
  const wildlifeVideos = videos.filter((v) => v.type === "wildlife_video");
  const wildlifeShorts = videos.filter((v) => v.type === "wildlife_short");

  const wildlifePhotos = photos.filter((p) => p.category === "wildlife");

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={event1} alt="Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="inline-block px-4 py-1.5 bg-secondary/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
              {lang === "hi" ? "हमारी यादें" : "OUR MEMORIES"}
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
              {t(translations.gallery.title, lang)}
            </h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="mx-auto mb-12 flex w-fit bg-muted p-1 rounded-xl">
              <TabsTrigger value="photos" className="gap-2 font-body font-bold rounded-lg px-6">
                <Image className="h-4 w-4" /> {t(translations.gallery.photos, lang)}
              </TabsTrigger>
              <TabsTrigger value="videos" className="gap-2 font-body font-bold rounded-lg px-6">
                <Play className="h-4 w-4" /> {t(translations.gallery.videos, lang)}
              </TabsTrigger>
            </TabsList>

            {/* ── PHOTOS TAB ── */}
            <TabsContent value="photos">

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-3 mb-10 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-body font-bold transition-all duration-300 flex items-center gap-2 ${
                      filter === cat
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                        : "bg-muted text-muted-foreground hover:bg-accent hover:shadow-md"
                    }`}
                  >
                    {cat === "awards"   && <Trophy className="h-3.5 w-3.5" />}
                    {cat === "wildlife" && <Leaf   className="h-3.5 w-3.5" />}
                    {categoryLabels[cat]?.[lang]}
                  </button>
                ))}
              </div>

              {/* Awards banner */}
              {filter === "awards" && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-gold/20 to-primary/10 border border-gold/30 flex items-center gap-3 max-w-2xl mx-auto"
                >
                  <Trophy className="h-6 w-6 text-gold shrink-0" />
                  <p className="font-body text-sm text-muted-foreground">
                    {lang === "hi"
                      ? "7+ वर्षों की अथक सेवा में हमें अनेक पुरस्कारों और सम्मानों से नवाज़ा गया है।"
                      : "Over 7+ years of tireless service, we have been honored with numerous awards and recognitions."}
                  </p>
                </motion.div>
              )}

              {/* Wildlife banner */}
              {filter === "wildlife" && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-forest/20 to-secondary/10 border border-forest/30 flex items-center gap-3 max-w-2xl mx-auto"
                >
                  <Leaf className="h-6 w-6 text-secondary shrink-0" />
                  <p className="font-body text-sm text-muted-foreground">
                    {lang === "hi"
                      ? "हम गौसेवा के साथ-साथ वन्यजीव संरक्षण में भी सक्रिय भूमिका निभाते हैं — घायल और फंसे जानवरों को सुरक्षित बचाते हैं।"
                      : "Alongside cow service, we actively participate in wildlife conservation — safely rescuing injured and trapped wild animals."}
                  </p>
                </motion.div>
              )}

              {/* Wildlife empty state */}
              {filter === "wildlife" && wildlifePhotos.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-center py-20 text-muted-foreground"
                >
                  <Leaf className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p className="font-display font-bold text-xl mb-2">
                    {lang === "hi" ? "जल्द आ रहा है..." : "Coming Soon..."}
                  </p>
                  <p className="font-body text-sm opacity-60">
                    {lang === "hi"
                      ? "वन्यजीव संरक्षण की तस्वीरें जल्द यहाँ उपलब्ध होंगी।"
                      : "Wildlife conservation photos will be available here soon."}
                  </p>
                </motion.div>
              )}

              {/* Photo Grid */}
              {(filter !== "wildlife" || wildlifePhotos.length > 0) && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {filteredPhotos.map((photo, i) => (
                    <motion.div
                      key={photo.id + filter}
                      custom={i}
                      initial="hidden"
                      animate="visible"
                      variants={fadeUp}
                      className="group cursor-pointer"
                      onClick={() => openLightbox(i)}
                    >
                      <div className="overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 relative">
                        <div className="aspect-square">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                          />
                        </div>
                        {photo.category === "awards" && (
                          <div className="absolute top-2 left-2 bg-gold/90 backdrop-blur-sm rounded-full p-1.5">
                            <Trophy className="h-3 w-3 text-white" />
                          </div>
                        )}
                        {photo.category === "wildlife" && (
                          <div className="absolute top-2 left-2 bg-forest/90 backdrop-blur-sm rounded-full p-1.5">
                            <Leaf className="h-3 w-3 text-white" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-earth/90 via-earth/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                          <h4 className="font-display font-bold text-cream text-sm md:text-base mb-1">{photo.title[lang]}</h4>
                          <p className="font-body text-cream/70 text-xs md:text-sm line-clamp-2">{photo.desc[lang]}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* ── VIDEOS TAB ── */}
            <TabsContent value="videos">

              {/* Regular Videos */}
              {regularVideos.length > 0 && (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <Youtube className="h-6 w-6 text-red-500" />
                    <h2 className="text-2xl font-display font-bold">
                      {lang === "hi" ? "वीडियो" : "Videos"}
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
                    {regularVideos.map((video, i) => (
                      <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                          <div className="aspect-video">
                            <iframe src={`https://www.youtube.com/embed/${video.id}`} title={t(video.title, lang)}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen className="w-full h-full" loading="lazy" />
                          </div>
                          <div className="p-5 bg-card">
                            <h3 className="font-display font-bold text-lg">{t(video.title, lang)}</h3>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* Wildlife Videos */}
              {wildlifeVideos.length > 0 && (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <Leaf className="h-6 w-6 text-secondary" />
                    <h2 className="text-2xl font-display font-bold">
                      {lang === "hi" ? "वन्यजीव वीडियो" : "Wildlife Videos"}
                    </h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
                    {wildlifeVideos.map((video, i) => (
                      <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-secondary">
                          <div className="aspect-video">
                            <iframe src={`https://www.youtube.com/embed/${video.id}`} title={t(video.title, lang)}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen className="w-full h-full" loading="lazy" />
                          </div>
                          <div className="p-5 bg-card flex items-center gap-2">
                            <Leaf className="h-4 w-4 text-secondary shrink-0" />
                            <h3 className="font-display font-bold text-lg">{t(video.title, lang)}</h3>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* Shorts */}
              {shorts.length > 0 && (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <Youtube className="h-6 w-6 text-red-500" />
                    <h2 className="text-2xl font-display font-bold">
                      {lang === "hi" ? "शॉर्ट्स" : "Shorts"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
                    {shorts.map((video, i) => (
                      <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                          <div style={{ position: "relative", paddingTop: "177.78%" }}>
                            <iframe src={`https://www.youtube.com/embed/${video.id}`} title={t(video.title, lang)}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} loading="lazy" />
                          </div>
                          <div className="p-4 bg-card">
                            <h3 className="font-display font-bold text-sm">{t(video.title, lang)}</h3>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* Wildlife Shorts */}
              {wildlifeShorts.length > 0 && (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <Leaf className="h-6 w-6 text-secondary" />
                    <h2 className="text-2xl font-display font-bold">
                      {lang === "hi" ? "वन्यजीव शॉर्ट्स" : "Wildlife Shorts"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                    {wildlifeShorts.map((video, i) => (
                      <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                        <div className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-secondary">
                          <div style={{ position: "relative", paddingTop: "177.78%" }}>
                            <iframe src={`https://www.youtube.com/embed/${video.id}`} title={t(video.title, lang)}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} loading="lazy" />
                          </div>
                          <div className="p-4 bg-card flex items-center gap-2">
                            <Leaf className="h-3.5 w-3.5 text-secondary shrink-0" />
                            <h3 className="font-display font-bold text-sm">{t(video.title, lang)}</h3>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-earth/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-cream/70 hover:text-cream transition-colors z-10">
              <X className="h-8 w-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevPhoto(); }} className="absolute left-4 md:left-8 text-cream/50 hover:text-cream transition-colors z-10">
              <ChevronLeft className="h-10 w-10" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextPhoto(); }} className="absolute right-4 md:right-8 text-cream/50 hover:text-cream transition-colors z-10">
              <ChevronRight className="h-10 w-10" />
            </button>
            <motion.div key={lightbox} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}
              className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}
            >
              <img src={filteredPhotos[lightbox].src} alt={filteredPhotos[lightbox].alt}
                className="w-full max-h-[70vh] object-contain rounded-2xl" />
              <div className="mt-4 text-center">
                <h3 className="font-display font-bold text-xl text-cream mb-2 flex items-center justify-center gap-2">
                  {filteredPhotos[lightbox].category === "awards"   && <Trophy className="h-5 w-5 text-gold" />}
                  {filteredPhotos[lightbox].category === "wildlife" && <Leaf   className="h-5 w-5 text-secondary" />}
                  {filteredPhotos[lightbox].title[lang]}
                </h3>
                <p className="font-body text-cream/60 text-sm max-w-xl mx-auto">
                  {filteredPhotos[lightbox].desc[lang]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;