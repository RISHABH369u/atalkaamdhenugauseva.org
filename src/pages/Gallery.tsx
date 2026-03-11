import { useState } from "react";
import { motion } from "framer-motion";
import { Image, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

const categories = ["all", "rescue", "shelter", "events"] as const;

const placeholderPhotos = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  category: (["rescue", "shelter", "events"] as const)[i % 3],
  alt: `Rescue image ${i + 1}`,
}));

const placeholderVideos = [
  { id: "dQw4w9WgXcQ", title: "Rescue Operation 1" },
  { id: "dQw4w9WgXcQ", title: "Shelter Tour" },
  { id: "dQw4w9WgXcQ", title: "Community Feeding" },
  { id: "dQw4w9WgXcQ", title: "Rescue Operation 2" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.3 } }),
};

const Gallery = () => {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<string>("all");

  const filteredPhotos = filter === "all"
    ? placeholderPhotos
    : placeholderPhotos.filter((p) => p.category === filter);

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-forest-light to-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {t(translations.gallery.title, lang)}
            </h1>
            <div className="w-20 h-1 bg-secondary rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="photos" className="w-full">
            <TabsList className="mx-auto mb-8 flex w-fit">
              <TabsTrigger value="photos" className="gap-2 font-body">
                <Image className="h-4 w-4" /> {t(translations.gallery.photos, lang)}
              </TabsTrigger>
              <TabsTrigger value="videos" className="gap-2 font-body">
                <Play className="h-4 w-4" /> {t(translations.gallery.videos, lang)}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photos">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 mb-8 justify-center">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-colors ${
                      filter === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    {t(translations.gallery.categories[cat], lang)}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredPhotos.map((photo, i) => (
                  <motion.div
                    key={photo.id}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                  >
                    <Card className="overflow-hidden aspect-square bg-muted flex items-center justify-center hover:shadow-md transition-shadow cursor-pointer group">
                      <div className="text-center p-4">
                        <Image className="h-10 w-10 text-muted-foreground mx-auto mb-2 group-hover:text-primary transition-colors" />
                        <span className="text-xs text-muted-foreground font-body">
                          {lang === "hi" ? `फोटो ${photo.id}` : `Photo ${photo.id}`}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos">
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {placeholderVideos.map((video, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                  >
                    <Card className="overflow-hidden">
                      <div className="aspect-video bg-muted flex items-center justify-center">
                        <div className="text-center">
                          <Play className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <span className="text-sm text-muted-foreground font-body">
                            {lang === "hi" ? "YouTube वीडियो प्लेसहोल्डर" : "YouTube Video Placeholder"}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-display font-semibold">{video.title}</h3>
                      </div>
                    </Card>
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
