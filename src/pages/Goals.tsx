import { motion } from "framer-motion";
import { Hospital, Trees, Ban, Factory, Scissors, Trash2, Crown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import shelter2 from "@/assets/shelter-2.jpg";

const icons = [Hospital, Trees, Ban, Factory, Scissors, Trash2, Crown];
const colors = [
  "bg-primary", "bg-secondary", "bg-destructive", "bg-earth-light", "bg-saffron-dark", "bg-forest", "bg-gold",
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const Goals = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={shelter2} alt="Goals" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="inline-block px-4 py-1.5 bg-gold/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
              {lang === "hi" ? "हमारा विजन" : "OUR VISION"}
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
              {t(translations.goals.title, lang)}
            </h1>
            <div className="w-20 h-1 bg-gold rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Goals Cards */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-8">
            {translations.goals.items.map((goal, i) => {
              const Icon = icons[i] || Crown;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className={`flex flex-col md:flex-row ${!isLeft ? "md:flex-row-reverse" : ""} gap-6 items-center`}
                >
                  <div className={`w-full md:w-16 flex ${isLeft ? "md:justify-end" : "md:justify-start"} justify-center`}>
                    <div className={`w-14 h-14 ${colors[i]} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <Icon className="h-7 w-7 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="flex-1 bg-card border border-border rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm font-body font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {lang === "hi" ? `लक्ष्य ${i + 1}` : `Goal ${i + 1}`}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-bold mb-3">
                      {t(goal.title, lang)}
                    </h3>
                    <p className="text-base text-muted-foreground font-body leading-relaxed">
                      {t(goal.desc, lang)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Goals;
