import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Send, Clock, Mail, Building2, MessageCircle } from "lucide-react";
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

const PAGECLIP_ENDPOINT = "https://send.pageclip.co/lIDN4Qh6pwvVjl1G65spINhgmNXcYYhc";

const Contact = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const data = new URLSearchParams();
  data.append("name", form.name);
  data.append("email", form.email);
  data.append("message", form.message);

  try {
      const response = await fetch(PAGECLIP_ENDPOINT, {
        method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: data.toString(),
    });

    if (!response.ok) throw new Error("Failed");

    toast.success(lang === "hi"
      ? "आवेदन भेज दिया गया! हम जल्द संपर्क करेंगे 🙏"
      : "Application submitted! We'll contact you soon 🙏");
    setForm({ name: "", email: "" , message: "" });
  } catch {
    toast.error(lang === "hi"
      ? "समस्या हुई, पुनः प्रयास करें।"
      : "Something went wrong, please try again.");
  }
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
                      <div className="bg-primary/10 p-2.5 rounded-xl">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">
                          {lang === "hi" ? "पंजीकृत संस्था" : "Registered Entity"}
                        </h4>
                        <p className="font-body font-semibold text-foreground">
                          M/S. Atal Kaamdhenu Gausewa Sansthan
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-secondary/10 p-2.5 rounded-xl">
                        <MapPin className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">{t(translations.contact.locationTitle, lang)}</h4>
                        <p className="font-body text-sm text-muted-foreground leading-relaxed">
                          134/3 Kalyanpur, Shahdol, Tehsil Sohagpur, District Shahdol, Madhya Pradesh, India - 484001
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2.5 rounded-xl">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">
                          {lang === "hi" ? "आधिकारिक ईमेल" : "Official Email"}
                        </h4>
                        <a
                          href="mailto:gauravbharat10@gmail.com"
                          className="font-body text-primary font-semibold hover:underline break-all"
                        >
                          gauravbharat10@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2.5 rounded-xl">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold mb-1">
                          {lang === "hi" ? "आधिकारिक फ़ोन" : "Official Phone"}
                        </h4>
                        <a
                          href="tel:+919340503534"
                          className="font-body text-primary font-semibold hover:underline"
                        >
                          +91 9340503534
                        </a>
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
                        <MessageCircle className="h-5 w-5 text-gold" />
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
                    <input type="hidden" name="sourcePage" value="contact" />
                    <div>
                      <label className="text-sm font-semibold mb-2 block">
                        {t(translations.contact.formName, lang)} *
                      </label>
                      <Input
                        name="name"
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
                        name="email"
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
                        name="message"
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

      {/* Map Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-10">
            <div className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full text-secondary text-sm font-body font-bold mb-4">
              <MapPin className="h-4 w-4 inline mr-1" />
              {lang === "hi" ? "हमारा स्थान" : "OUR LOCATION"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              {lang === "hi" ? "कल्याणपुर, शहडोल, मध्य प्रदेश" : "Kalyanpur, Shahdol, Madhya Pradesh"}
            </h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-card">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1599.2665925310357!2d81.34073367448127!3d23.296380688234336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3986fbadf69a4901%3A0x268223072ea47aed!2z4KSF4KSf4KSyIOCkleCkvuCkruCkp-Clh-CkqOClgSDgpJfgpYwg4KS44KWH4KS14KS-IOCkuOCkguCkuOCljeCkpeCkvuCkqA!5e1!3m2!1sen!2sin!4v1773491846233!5m2!1sen!2sin" 
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Atal Kaamdhenu Gauseva Sansthan Location"
                className="w-full"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
