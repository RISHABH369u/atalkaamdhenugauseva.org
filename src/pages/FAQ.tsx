import { motion } from "framer-motion";
import { HelpCircle, ChevronDown, Phone, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import event1 from "@/assets/event-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const } }),
};

const faqs = [
  { q: { hi: "अटल कामधेनु गौसेवा संस्थान क्या है?", en: "What is Atal Kaamdhenu Gauseva Sansthan?" }, a: { hi: "यह 2017 में स्थापित एक गैर-सरकारी संगठन है जो घायल, बीमार और बेसहारा गौवंश की सेवा, रेस्क्यू और उपचार में समर्पित है। संस्थान मध्य प्रदेश के 10+ शहरों में कार्यरत है।", en: "It is a non-governmental organization established in 2017, dedicated to the service, rescue and treatment of injured, sick and destitute cattle. The organization operates in 10+ cities of Madhya Pradesh." } },
  { q: { hi: "संस्थान को कैसे दान कर सकते हैं?", en: "How can I donate to the organization?" }, a: { hi: "आप ICICI Bank (AC: 144701001700, IFSC: ICIC0001447) में ट्रांसफर कर सकते हैं या UPI (9340503534) के माध्यम से GPay, PhonePe, Paytm से दान कर सकते हैं।", en: "You can transfer to ICICI Bank (AC: 144701001700, IFSC: ICIC0001447) or donate via UPI (9340503534) through GPay, PhonePe, Paytm." } },
  { q: { hi: "क्या संस्थान को सरकारी मदद मिलती है?", en: "Does the organization receive government support?" }, a: { hi: "नहीं, संस्थान को कोई सरकारी मदद नहीं मिलती। यह केवल जनता के सहयोग और आशीर्वाद से संचालित होता है।", en: "No, the organization does not receive any government support. It operates solely on public support and blessings." } },
  { q: { hi: "घायल गाय की सूचना कैसे दें?", en: "How to report an injured cow?" }, a: { hi: "24×7 हेल्पलाइन नंबर 9691567542 पर कॉल करें या WhatsApp पर सूचना भेजें। टीम तुरंत मौके पर पहुँचेगी।", en: "Call 24×7 helpline 9691567542 or send information on WhatsApp. The team will immediately reach the spot." } },
  { q: { hi: "स्वयंसेवक कैसे बनें?", en: "How to become a volunteer?" }, a: { hi: "हमारी वेबसाइट पर स्वयंसेवक पेज पर जाएं और फॉर्म भरें, या सीधे हमारे नंबर पर कॉल करें।", en: "Visit the volunteer page on our website and fill the form, or call us directly." } },
  { q: { hi: "संस्थान किन शहरों में कार्यरत है?", en: "In which cities does the organization operate?" }, a: { hi: "शहडोल, सिंगरौली, धनपुरी, उमरिया, रीवा, सीधी, सतना, अनूपपुर, सीहोर, इंदौर और आसपास के क्षेत्रों में।", en: "Shahdol, Singrauli, Dhanpuri, Umaria, Rewa, Sidhi, Satna, Anuppur, Sehore, Indore and surrounding areas." } },
  { q: { hi: "क्या दान पर टैक्स छूट मिलती है?", en: "Is there tax exemption on donations?" }, a: { hi: "हाँ, संस्थान 80G प्रमाणपत्र के अंतर्गत पंजीकृत है। दान पर आयकर में छूट उपलब्ध है।", en: "Yes, the organization is registered under 80G certificate. Tax exemption is available on donations." } },
  { q: { hi: "गौ उत्पाद कैसे प्राप्त करें?", en: "How to get cow products?" }, a: { hi: "शुद्ध गोबर के कंडे और जैविक खाद निशुल्क उपलब्ध हैं। कल्याणपुर गौ आश्रम से संपर्क करें।", en: "Pure cow dung cakes and organic manure are available for free. Contact Kalyanpur Cow Shelter." } },
  { q: { hi: "क्या मैं गौ आश्रम विजिट कर सकता हूँ?", en: "Can I visit the cow shelter?" }, a: { hi: "बिल्कुल! कल्याणपुर, शहडोल में हमारा गौ आश्रम सबके लिए खुला है। आप कभी भी आ सकते हैं।", en: "Absolutely! Our cow shelter in Kalyanpur, Shahdol is open to all. You can visit anytime." } },
  { q: { hi: "संस्थान ने अब तक कितने रेस्क्यू किए हैं?", en: "How many rescues has the organization done so far?" }, a: { hi: "अब तक संस्थान ने 4000+ गौवंश और अन्य पशुओं का रेस्क्यू किया है।", en: "The organization has rescued 4000+ cattle and other animals so far." } },
];

const FAQ = () => {
  const { lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={event1} alt="FAQ" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-sm rounded-full text-gold text-sm font-body font-bold mb-6">
                {lang === "hi" ? "सामान्य प्रश्न" : "FREQUENTLY ASKED"}
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
                {lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "FAQ"}
              </h1>
              <div className="w-20 h-1 bg-primary rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <HelpCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h2 className="text-2xl md:text-4xl font-display font-bold">
              {lang === "hi" ? "आपके सवाल, हमारे जवाब" : "Your Questions, Our Answers"}
            </h2>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <AccordionItem value={`faq-${i}`} className="border rounded-xl px-6 shadow-sm hover:shadow-md transition-shadow bg-card">
                  <AccordionTrigger className="font-body font-bold text-left text-base py-5 hover:no-underline">
                    <span className="flex items-start gap-3">
                      <span className="text-primary font-display font-bold text-lg mt-0.5">{String(i + 1).padStart(2, "0")}</span>
                      {faq.q[lang]}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5 pl-10">
                    {faq.a[lang]}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {lang === "hi" ? "और कोई सवाल है?" : "Still Have Questions?"}
            </h2>
            <p className="font-body text-muted-foreground mb-8 max-w-xl mx-auto">
              {lang === "hi" ? "हमसे सीधे संपर्क करें, हम आपकी मदद के लिए तैयार हैं" : "Contact us directly, we're ready to help"}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:9691567542" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-body font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-primary/30">
                <Phone className="h-5 w-5" /> 9691567542
              </a>
              <Button asChild variant="outline" size="lg" className="font-body font-bold rounded-xl px-8 py-4 text-lg">
                <Link to="/contact">{lang === "hi" ? "संपर्क पेज" : "Contact Page"}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
