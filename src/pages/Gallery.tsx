import { useState } from "react";
import { motion } from "framer-motion";
import { Image, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import rescue1 from "@/assets/rescue-1.jpg";
import rescue2 from "@/assets/rescue-2.jpg";
import shelter1 from "@/assets/shelter-1.jpg";
import shelter2 from "@/assets/shelter-2.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";
import teamWork from "@/assets/team-work.jpg";
import natureService from "@/assets/nature-service.jpg";
import event1 from "@/assets/event-1.jpg";
import products from "@/assets/products.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const categories = ["all", "rescue", "shelter", "events"] as const;

const photos = [
  { id: 1, src: rescue1, category: "rescue" as const, alt: "Veterinarian treating cow" },
  { id: 2, src: shelter1, category: "shelter" as const, alt: "Cows in shelter" },
  { id: 3, src: event1, category: "events" as const, alt: "Community feeding event" },
  { id: 4, src: rescue2, category: "rescue" as const, alt: "Night rescue operation" },
  { id: 5, src: cowPortrait, category: "shelter" as const, alt: "Mother cow with calf" },
  { id: 6, src: teamWork, category: "events" as const, alt: "Team working together" },
  { id: 7, src: natureService, category: "events" as const, alt: "Tree planting" },
  { id: 8, src: heroBg, category: "shelter" as const, alt: "Cows being fed" },
  { id: 9, src: products, category: "events" as const, alt: "Cow products" },
  { id: 10, src: shelter2, category: "shelter" as const, alt: "Large shelter view" },
  { id: 11, src: rescue1, category: "rescue" as const, alt: "Treatment" },
  { id: 12, src: event1, category: "events" as const, alt: "Event" },
];

const videos = [
  { id: "J7GY1Xg6X20", title: { hi: "गौमाता रेस्क्यू ऑपरेशन", en: "Cow Rescue Operation" } },
  { id: "PkZNo7MFNFg", title: { hi: "गौ आश्रम की सैर", en: "Cow Shelter Tour" } },
  { id: "EngW7tLk6R8", title: { hi: "सामुदायिक भंडारा", en: "Community Feeding Event" } },
  { id: "L_LUpnjgPso", title: { hi: "गौसेवा की कहानी", en: "Story of Cow Service" } },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.4 } }),
};

const Gallery = () => {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<string>("all");

  const filteredPhotos = filter === "all" ? photos : photos.filter((p) => p.category === filter);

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

            <TabsContent value="photos">
              <div className="flex flex-wrap gap-3 mb-10 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-6 py-2.5 rounded-xl text-sm font-body font-bold transition-all duration-300 ${
                      filter === cat
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                        : "bg-muted text-muted-foreground hover:bg-accent hover:shadow-md"
                    }`}
                  >
                    {t(translations.gallery.categories[cat], lang)}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredPhotos.map((photo, i) => (
                  <motion.div
                    key={photo.id + filter}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    variants={fadeUp}
                    className="group cursor-pointer"
                  >
                    <div className="overflow-hidden rounded-xl aspect-square shadow-md hover:shadow-2xl transition-all duration-500">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos">
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {videos.map((video, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <div className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                      <div className="aspect-video">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}`}
                          title={t(video.title, lang)}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5 bg-card">
                        <h3 className="font-display font-bold text-lg">{t(video.title, lang)}</h3>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
