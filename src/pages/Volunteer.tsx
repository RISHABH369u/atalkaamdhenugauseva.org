import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, HandHelping, Clock, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import teamWork from "@/assets/team-work.jpg";
import rescue1 from "@/assets/rescue-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const } }),
};

const roles = [
  { icon: HandHelping, title: { hi: "रेस्क्यू वॉलंटियर", en: "Rescue Volunteer" }, desc: { hi: "घायल गौवंश के रेस्क्यू ऑपरेशन में सहायता करें", en: "Assist in rescue operations for injured cattle" } },
  { icon: Heart, title: { hi: "गौशाला सेवक", en: "Shelter Caretaker" }, desc: { hi: "गौ आश्रम में गौवंश की देखभाल और सेवा", en: "Care and service for cattle at the cow shelter" } },
  { icon: Users, title: { hi: "जागरूकता प्रचारक", en: "Awareness Campaigner" }, desc: { hi: "समुदाय में गौसेवा के प्रति जागरूकता फैलाएं", en: "Spread awareness about cow service in the community" } },
  { icon: MapPin, title: { hi: "क्षेत्रीय समन्वयक", en: "Regional Coordinator" }, desc: { hi: "अपने शहर में संस्थान का प्रतिनिधित्व करें", en: "Represent the organization in your city" } },
];

const benefits = [
  { hi: "समाज सेवा का संतोष", en: "Satisfaction of social service" },
  { hi: "टीम के साथ काम करने का अनुभव", en: "Experience working with a team" },
  { hi: "प्रमाण पत्र और मान्यता", en: "Certificate and recognition" },
  { hi: "नेतृत्व कौशल विकास", en: "Leadership skill development" },
  { hi: "सामाजिक नेटवर्क", en: "Social networking opportunities" },
  { hi: "आध्यात्मिक विकास", en: "Spiritual growth" },
];

const PAGECLIP_ENDPOINT =
  "https://send.pageclip.co/lIDN4Qh6pwvVjl1G65spINhgmNXcYYhc";


const Volunteer = () => {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", city: "", message: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const data = new URLSearchParams();
  data.append("name", form.name);
  data.append("phone", form.phone);
  data.append("city", form.city);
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
    setForm({ name: "", phone: "", city: "", message: "" });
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
          <img src={teamWork} alt="Volunteer" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-secondary/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "स्वयंसेवक बनें" : "BECOME A VOLUNTEER"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {lang === "hi" ? "हमसे जुड़ें" : "Join Us"}
              </h1>
              <div className="w-20 h-1 bg-secondary rounded-full mb-6" />
              <p className="text-xl text-cream/70 font-body max-w-2xl">
                {lang === "hi"
                  ? "गौसेवा में अपना योगदान दें और इन मूक प्राणियों की आवाज़ बनें"
                  : "Contribute to cow service and become the voice of these voiceless beings"}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
                {lang === "hi" ? "स्वयंसेवक क्यों बनें?" : "Why Volunteer?"}
              </h2>
              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
                {lang === "hi"
                  ? "आपका समय और प्रयास किसी बेसहारा गौमाता की जान बचा सकता है। हर छोटा योगदान बड़ा बदलाव लाता है।"
                  : "Your time and effort can save the life of a destitute cow. Every small contribution brings big change."}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((b, i) => (
                  <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                    <span className="font-body text-sm">{b[lang]}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <img src={rescue1} alt="Volunteers in action" className="rounded-2xl shadow-2xl w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              {lang === "hi" ? "स्वयंसेवक भूमिकाएं" : "Volunteer Roles"}
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {roles.map((role, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="h-full text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border-none group">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <role.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-display text-lg font-bold mb-2">{role.title[lang]}</h3>
                    <p className="font-body text-sm text-muted-foreground">{role.desc[lang]}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Signup Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Card className="shadow-2xl border-none">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-8">
                  <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-2xl md:text-3xl font-display font-bold">
                    {lang === "hi" ? "स्वयंसेवक पंजीकरण" : "Volunteer Registration"}
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5 font-body">
                  <input type="hidden" name="sourcePage" value="volunteer" />
                  <Input name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="h-12 rounded-xl" placeholder={lang === "hi" ? "आपका नाम" : "Your Name"} />
                  <Input name="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required className="h-12 rounded-xl" placeholder={lang === "hi" ? "मोबाइल नंबर" : "Phone Number"} />
                  <Input name="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required className="h-12 rounded-xl" placeholder={lang === "hi" ? "शहर" : "City"} />
                  <Textarea name="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} className="rounded-xl" placeholder={lang === "hi" ? "आप कैसे मदद करना चाहते हैं?" : "How would you like to help?"} />
                  <Button type="submit" size="lg" className="w-full font-body font-bold text-lg rounded-xl py-6 hover:scale-[1.02] transition-transform">
                    <Send className="h-5 w-5 mr-2" />
                    {lang === "hi" ? "आवेदन भेजें" : "Submit Application"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {lang === "hi" ? "अभी फोन करें" : "Call Us Now"}
            </h2>
            <a href="tel:9691567542" className="inline-flex items-center gap-3 bg-primary-foreground/15 hover:bg-primary-foreground/25 border border-primary-foreground/20 px-10 py-5 rounded-xl font-body font-bold text-2xl transition-all hover:scale-105 mt-4">
              <Phone className="h-6 w-6" /> 9691567542
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;
