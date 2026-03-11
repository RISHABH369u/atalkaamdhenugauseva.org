import { motion } from "framer-motion";
import { Building2, Smartphone, CreditCard, Heart, HandHeart, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import donateBg from "@/assets/donate-bg.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const Donate = () => {
  const { lang } = useLanguage();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success(lang === "hi" ? "कॉपी हो गया!" : "Copied!");
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={donateBg} alt="Donate" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
              <Heart className="h-10 w-10 text-gold" />
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-4">
              {t(translations.donate.title, lang)}
            </h1>
            <p className="text-xl text-cream/70 font-body max-w-2xl mx-auto">
              {t(translations.donate.subtitle, lang)}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Payment Details */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Bank Details */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <Card className="h-full shadow-xl border-none">
                <CardHeader className="bg-primary rounded-t-lg p-6">
                  <CardTitle className="flex items-center gap-3 font-display text-primary-foreground text-xl">
                    <Building2 className="h-7 w-7" />
                    {t(translations.donate.bankTitle, lang)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-5 font-body">
                  {[
                    { label: lang === "hi" ? "खाता नाम" : "Account Name", value: t(translations.donate.accountName, lang), copyKey: "name" },
                    { label: lang === "hi" ? "खाता संख्या" : "Account No.", value: "144701001700", copyKey: "ac", mono: true },
                    { label: "IFSC", value: "ICIC0001447", copyKey: "ifsc", mono: true },
                    { label: lang === "hi" ? "बैंक" : "Bank", value: t(translations.donate.bankName, lang), copyKey: "bank" },
                  ].map((item) => (
                    <div key={item.copyKey} className="flex items-center justify-between bg-muted rounded-xl p-4">
                      <div>
                        <span className="text-xs text-muted-foreground">{item.label}</span>
                        <p className={`font-bold text-lg ${item.mono ? "font-mono" : ""}`}>{item.value}</p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(item.value, item.copyKey)}
                        className="p-2 hover:bg-accent rounded-lg transition-colors"
                      >
                        {copiedField === item.copyKey ? (
                          <Check className="h-4 w-4 text-secondary" />
                        ) : (
                          <Copy className="h-4 w-4 text-muted-foreground" />
                        )}
                      </button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* UPI */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <Card className="h-full shadow-xl border-none">
                <CardHeader className="bg-secondary rounded-t-lg p-6">
                  <CardTitle className="flex items-center gap-3 font-display text-secondary-foreground text-xl">
                    <Smartphone className="h-7 w-7" />
                    {t(translations.donate.upiTitle, lang)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 font-body text-center">
                  <div className="bg-muted rounded-2xl p-8">
                    <div className="w-52 h-52 mx-auto bg-card border-2 border-dashed border-border rounded-2xl flex items-center justify-center mb-6">
                      <div className="text-center">
                        <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                        <span className="text-xs text-muted-foreground font-body">QR Code</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Google Pay / PhonePe / Paytm</p>
                    <div className="flex items-center justify-center gap-2">
                      <p className="text-3xl font-bold font-mono text-primary">9340503534</p>
                      <button
                        onClick={() => copyToClipboard("9340503534", "upi")}
                        className="p-2 hover:bg-accent rounded-lg transition-colors"
                      >
                        {copiedField === "upi" ? (
                          <Check className="h-5 w-5 text-secondary" />
                        ) : (
                          <Copy className="h-5 w-5 text-muted-foreground" />
                        )}
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Image Strip */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={cowPortrait} alt="Impact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-4">
              {lang === "hi" ? "आपके दान का प्रभाव" : "Impact of Your Donation"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 max-w-3xl mx-auto">
              {[
                { amt: "₹500", desc: lang === "hi" ? "एक गाय का एक सप्ताह का भोजन" : "One cow's food for a week" },
                { amt: "₹1000", desc: lang === "hi" ? "एक घायल गाय का प्राथमिक उपचार" : "First aid for an injured cow" },
                { amt: "₹5000", desc: lang === "hi" ? "एक रेस्क्यू ऑपरेशन" : "One rescue operation" },
                { amt: "₹10000", desc: lang === "hi" ? "एक माह का पूर्ण उपचार" : "Complete treatment for one month" },
              ].map((item, i) => (
                <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <div className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-2xl p-5">
                    <div className="text-3xl font-display font-bold text-gold mb-2">{item.amt}</div>
                    <p className="text-sm text-cream/70 font-body">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Appeals */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-12">
            <HandHeart className="h-10 w-10 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              {t(translations.donate.appealTitle, lang)}
            </h2>
          </motion.div>
          <div className="space-y-4">
            {translations.donate.appeals.map((appeal, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div className="flex items-start gap-4 bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
                  <span className="bg-primary text-primary-foreground w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 font-body shadow-lg">
                    {i + 1}
                  </span>
                  <p className="font-body text-base text-foreground leading-relaxed">{t(appeal, lang)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-16 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <p className="text-3xl md:text-4xl font-display font-bold">
            {t(translations.donate.tagline, lang)}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Donate;
