import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const helplines = ["9691567542", "7974306575", "9755387773", "7489604719", "7879178262"];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Contact = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(lang === "hi" ? "संदेश भेज दिया गया!" : "Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-saffron-light to-background">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {t(translations.contact.title, lang)}
            </h1>
            <div className="w-20 h-1 bg-primary rounded-full mb-4" />
            <p className="text-lg text-muted-foreground font-body max-w-2xl">
              {t(translations.contact.subtitle, lang)}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Info */}
            <div className="space-y-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 font-display">
                      <Phone className="h-5 w-5 text-primary" />
                      {t(translations.contact.helplineTitle, lang)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 font-body">
                    {helplines.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num}`}
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-1"
                      >
                        <Phone className="h-3.5 w-3.5" /> {num}
                      </a>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 font-display">
                      <MapPin className="h-5 w-5 text-primary" />
                      {t(translations.contact.locationTitle, lang)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="font-body text-muted-foreground">
                    {t(translations.contact.location, lang)}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <Card>
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-3">
                    <Send className="h-5 w-5 text-primary" />
                    {t(translations.contact.formTitle, lang)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4 font-body">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">
                        {t(translations.contact.formName, lang)}
                      </label>
                      <Input
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">
                        {t(translations.contact.formEmail, lang)}
                      </label>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">
                        {t(translations.contact.formMessage, lang)}
                      </label>
                      <Textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={5}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full font-body">
                      <Send className="h-4 w-4 mr-2" />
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
