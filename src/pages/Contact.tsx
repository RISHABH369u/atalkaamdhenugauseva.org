import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Send, Clock, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import SocialLinks from "@/components/SocialLinks";
import rescue2 from "@/assets/rescue-2.jpg";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const Contact = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(lang === "hi" ? "संदेश भेज दिया गया! 🙏" : "Message sent successfully! 🙏");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={rescue2} alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "हमसे जुड़ें" : "GET IN TOUCH"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {t(translations.contact.title, lang)}
              </h1>
              <div className="w-20 h-1 bg-primary rounded-full mb-6" />
              <p className="text-xl text-cream/70 font-body max-w-2xl">
                {t(translations.contact.subtitle, lang)}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10 max-w-6xl mx-auto">
            {/* Info Cards */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
                <Card className="shadow-lg border-none">
                  <CardHeader className="bg-primary rounded-t-lg p-5">
                    <CardTitle className="flex items-center gap-3 font-display text-primary-foreground">
                      <Phone className="h-5 w-5" />
                      {t(translations.contact.helplineTitle, lang)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 space-y-3 font-body">
                    {helplines.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num}`}
                        className="flex items-center gap-3 text-foreground hover:text-primary transition-colors py-2 px-3 rounded-xl hover:bg-accent"
                      >
                        <Phone className="h-4 w-4 text-primary" />
                        <span className="font-semibold">{num}</span>
                      </a>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
                <Card className="shadow-lg border-none">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-secondary/10 p-2.5 rounded-xl">
                        <MapPin className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">{t(translations.contact.locationTitle, lang)}</h4>
                        <p className="font-body text-muted-foreground">{t(translations.contact.location, lang)}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2.5 rounded-xl">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">{lang === "hi" ? "सेवा समय" : "Service Hours"}</h4>
                        <p className="font-body text-muted-foreground">24 × 7</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gold/10 p-2.5 rounded-xl">
                        <Mail className="h-5 w-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">WhatsApp</h4>
                        <a href="https://wa.me/919691567542" className="font-body text-primary hover:underline">+91 9691567542</a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Social Media Card */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}>
                <Card className="shadow-lg border-none">
                  <CardContent className="p-6">
                    <h4 className="font-display font-bold mb-4">
                      {lang === "hi" ? "सोशल मीडिया" : "Social Media"}
                    </h4>
                    <SocialLinks variant="card" size="md" />
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div className="lg:col-span-3" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <Card className="shadow-xl border-none">
                <CardHeader className="p-8 pb-2">
                  <CardTitle className="font-display flex items-center gap-3 text-2xl">
                    <Send className="h-6 w-6 text-primary" />
                    {t(translations.contact.formTitle, lang)}
                  </CardTitle>
                  <p className="font-body text-muted-foreground mt-1">
                    {lang === "hi" ? "हमें अपना संदेश भेजें, हम जल्द से जल्द उत्तर देंगे" : "Send us your message, we'll respond as soon as possible"}
                  </p>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                  <form onSubmit={handleSubmit} className="space-y-5 font-body">
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        {t(translations.contact.formName, lang)} *
                      </label>
                      <Input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="h-12 rounded-xl"
                        placeholder={lang === "hi" ? "आपका नाम" : "Your name"}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        {t(translations.contact.formEmail, lang)} *
                      </label>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className="h-12 rounded-xl"
                        placeholder={lang === "hi" ? "आपका ईमेल" : "Your email"}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        {t(translations.contact.formMessage, lang)} *
                      </label>
                      <Textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={6}
                        required
                        className="rounded-xl"
                        placeholder={lang === "hi" ? "आपका संदेश..." : "Your message..."}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full font-body font-bold text-lg rounded-xl py-6">
                      <Send className="h-5 w-5 mr-2" />
                      {t(translations.contact.formSubmit, lang)}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
