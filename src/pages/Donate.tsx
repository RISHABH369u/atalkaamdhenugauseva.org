import { motion } from "framer-motion";
import {
  Building2,
  Smartphone,
  CreditCard,
  Heart,
  HandHeart,
  Copy,
  Check,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { startIciciDonation } from "@/lib/iciciPayment";
import donateBg from "@/assets/cow32.jpg";
import cowPortrait from "@/assets/cow-portrait.jpg";
import upiQR from "@/assets/qr-code.png";


const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

interface SevaOption {
  amount: string;
  hi: string;
  en: string;
}

const SEVA_OPTIONS: SevaOption[] = [
  {
    amount: "101",
    hi: "2 गौमाता के पूरे दिन के भोजन की सेवा",
    en: "Full day food seva for 2 Gaumatas",
  },
  {
    amount: "111",
    hi: "एक गौमाता के एक दिन के इलाज की सेवा",
    en: "One day medical treatment seva for 1 Gaumata",
  },
  {
    amount: "2100",
    hi: "गौशाला में गायों के एक समय के भोजन की सेवा",
    en: "One-time meal seva for cows in the Gaushala",
  },
  {
    amount: "3100",
    hi: "गौशाला में एक दिन के उपचार एवं औषधियों की सेवा",
    en: "One day treatment & medicines seva in Gaushala",
  },
  {
    amount: "4100",
    hi: "गौशाला में पूरे दिन के भोजन की सेवा",
    en: "Full day meal seva for all cows in Gaushala",
  },
  {
    amount: "7100",
    hi: "गौशाला में एक दिन की भोजन एवं उपचार की पूर्ण सेवा",
    en: "Complete 1-day food & treatment seva in Gaushala",
  },
];

const Donate = () => {
  const { lang } = useLanguage();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // ICICI Payment Gateway Form States
  const [amount, setAmount] = useState<string>("101");
  const [donorName, setDonorName] = useState<string>("");
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [donorMobile, setDonorMobile] = useState<string>("");
  const [isPaying, setIsPaying] = useState<boolean>(false);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success(lang === "hi" ? "कॉपी हो गया!" : "Copied!");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const selectPresetAndScroll = (presetAmt: string) => {
    setAmount(presetAmt);
    const el = document.getElementById("online-donate-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleOnlineDonation = async (e: React.FormEvent) => {
    e.preventDefault();

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount < 1) {
      toast.error(lang === "hi" ? "कृपया सही दान राशि दर्ज करें।" : "Please enter a valid donation amount.");
      return;
    }
    if (!donorName.trim()) {
      toast.error(lang === "hi" ? "कृपया अपना नाम दर्ज करें।" : "Please enter your name.");
      return;
    }
    if (!donorEmail.trim() || !donorEmail.includes("@")) {
      toast.error(lang === "hi" ? "कृपया सही ईमेल आईडी दर्ज करें।" : "Please enter a valid email address.");
      return;
    }
    const cleanMobile = donorMobile.replace(/\D/g, "");
    if (cleanMobile.length < 10) {
      toast.error(lang === "hi" ? "कृपया 10 अंकों का मोबाइल नंबर दर्ज करें।" : "Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsPaying(true);
    try {
      await startIciciDonation({
        amount: numericAmount,
        donorName: donorName.trim(),
        donorEmail: donorEmail.trim(),
        donorMobile: cleanMobile.slice(-10),
      });
    } catch (err: any) {
      toast.error(err.message || (lang === "hi" ? "भुगतान शुरू नहीं हो सका।" : "Could not initiate payment."));
      setIsPaying(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={donateBg} alt="Donate" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/75" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
              <Heart className="h-10 w-10 text-gold" />
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-cream mb-5">
              {t(translations.donate.title, lang)}
            </h1>
            <p className="text-2xl md:text-3xl text-gold font-display font-semibold max-w-3xl mx-auto mb-3">
              {lang === "hi"
                ? "आपकी मदद इन बेजुबानों की उम्मीद बन सकती है"
                : "Your help can become the hope for these voiceless lives"}
            </p>
            <p className="text-base md:text-lg text-cream/85 font-body max-w-2xl mx-auto leading-relaxed">
              {lang === "hi"
                ? "सड़क दुर्घटना में निशक्त घायल गौवंश एवं अन्य मूक जीवों के भोजन एवं औषधियों के लिए दान करें।"
                : "Donate for the food and medicines of injured, disabled cattle from road accidents and other voiceless animals."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Online Payment Gateway Form (ICICI Bank) */}
      <section id="online-donate-form" className="pt-20 pb-8 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Card className="shadow-2xl border-none overflow-hidden">
              <CardHeader className="bg-earth p-6 md:p-8 text-cream">
                <CardTitle className="flex items-center justify-between flex-wrap gap-3 font-display text-2xl md:text-3xl">
                  <span className="flex items-center gap-3">
                    <CreditCard className="h-7 w-7 text-gold" />
                    {lang === "hi" ? "ऑनलाइन गौसेवा दान करें" : "Donate Online Instantly"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-body font-medium bg-cream/10 text-gold px-3 py-1.5 rounded-full border border-gold/30">
                    <ShieldCheck className="h-4 w-4" />
                    {lang === "hi" ? "ICICI सुरक्षित भुगतान" : "Secured by ICICI Bank"}
                  </span>
                </CardTitle>
                <p className="text-cream/80 font-body text-sm mt-2">
                  {lang === "hi"
                    ? "सड़क दुर्घटना में निशक्त घायल गौवंश एवं अन्य मूक जीवों के भोजन व औषधियों हेतु अपनी इच्छानुसार सेवा चुनें।"
                    : "Choose a seva package below or enter a custom amount to support food and medical care."}
                </p>
              </CardHeader>

              <CardContent className="p-6 md:p-8 font-body">
                <form onSubmit={handleOnlineDonation} className="space-y-7">
                  {/* 6 Seva Packages Grid */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">
                      {lang === "hi" ? "गौसेवा योजना चुनें या राशि दर्ज करें (₹)" : "Select a Seva Package or Enter Amount (₹)"}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                      {SEVA_OPTIONS.map((seva) => {
                        const isSelected = amount === seva.amount;
                        return (
                          <button
                            key={seva.amount}
                            type="button"
                            onClick={() => setAmount(seva.amount)}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? "bg-primary/10 border-primary ring-2 ring-primary/30 shadow-md"
                                : "bg-muted/70 border-border hover:bg-accent/60"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span
                                className={`text-xl font-display font-bold ${
                                  isSelected ? "text-primary" : "text-foreground"
                                }`}
                              >
                                ₹{Number(seva.amount).toLocaleString("en-IN")}
                              </span>
                              {isSelected && (
                                <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-foreground/85 leading-snug font-medium">
                              {lang === "hi" ? seva.hi : seva.en}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Custom Amount Input */}
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-lg text-muted-foreground">
                        ₹
                      </span>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder={lang === "hi" ? "अन्य स्वैच्छिक राशि दर्ज करें" : "Enter custom amount"}
                        className="w-full bg-muted border border-border rounded-xl pl-9 pr-4 py-3 text-lg font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Donor Details */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        {lang === "hi" ? "पूरा नाम *" : "Full Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder={lang === "hi" ? "अपना शुभ नाम लिखें" : "Enter your full name"}
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        {lang === "hi" ? "ईमेल आईडी (रसीद हेतु) *" : "Email Address (For Receipt) *"}
                      </label>
                      <input
                        type="email"
                        required
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">
                        {lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}
                      </label>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={donorMobile}
                        onChange={(e) => setDonorMobile(e.target.value.replace(/\D/g, ""))}
                        placeholder="9876543210"
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>

                  {/* Checkout Compliance & Policy Consent Box */}
                  <div className="bg-muted/80 border border-border rounded-2xl p-4 sm:p-5 text-xs sm:text-sm space-y-2.5 text-muted-foreground">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-foreground font-semibold">
                      <span>
                        {lang === "hi" ? "लाभार्थी (Beneficiary):" : "Beneficiary:"}{" "}
                        <span className="text-primary">M/S. Atal Kaamdhenu Gausewa Sansthan</span>
                      </span>
                      <span className="text-xs bg-background border border-border px-2.5 py-1 rounded-full">
                        Currency: INR (₹) • Instant digital receipt (no physical delivery)
                      </span>
                    </div>
                    <p className="leading-relaxed text-xs">
                      {lang === "hi" ? (
                        <>
                          Proceed to Pay पर क्लिक करके आप हमारी{" "}
                          <Link to="/terms-and-conditions" className="text-primary font-semibold hover:underline">
                            Terms &amp; Conditions
                          </Link>
                          ,{" "}
                          <Link to="/privacy-policy" className="text-primary font-semibold hover:underline">
                            Privacy Policy
                          </Link>
                          ,{" "}
                          <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
                            Refund Policy
                          </Link>
                          ,{" "}
                          <Link to="/cancellation-policy" className="text-primary font-semibold hover:underline">
                            Cancellation Policy
                          </Link>{" "}
                          और{" "}
                          <Link to="/return-policy" className="text-primary font-semibold hover:underline">
                            Return Policy
                          </Link>{" "}
                          से सहमत होते हैं।
                        </>
                      ) : (
                        <>
                          By clicking Proceed to Pay, you agree to our{" "}
                          <Link to="/terms-and-conditions" className="text-primary font-semibold hover:underline">
                            Terms &amp; Conditions
                          </Link>
                          ,{" "}
                          <Link to="/privacy-policy" className="text-primary font-semibold hover:underline">
                            Privacy Policy
                          </Link>
                          ,{" "}
                          <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
                            Refund Policy
                          </Link>
                          ,{" "}
                          <Link to="/cancellation-policy" className="text-primary font-semibold hover:underline">
                            Cancellation Policy
                          </Link>
                          , and{" "}
                          <Link to="/return-policy" className="text-primary font-semibold hover:underline">
                            Return Policy
                          </Link>
                          .
                        </>
                      )}
                    </p>
                    <p className="text-xs">
                      {lang === "hi" ? "सहायता संपर्क:" : "Support:"}{" "}
                      <a href="mailto:gauravbharat10@gmail.com" className="text-primary font-medium hover:underline">
                        gauravbharat10@gmail.com
                      </a>{" "}
                      |{" "}
                      <a href="tel:+919340503534" className="text-primary font-medium hover:underline">
                        +91 9340503534
                      </a>
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isPaying}
                    className="w-full py-6 text-lg font-bold rounded-xl shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
                  >
                    {isPaying ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {lang === "hi" ? "पेमेंट पेज पर ले जाया जा रहा है..." : "Redirecting to ICICI Gateway..."}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Heart className="h-5 w-5" />
                        {lang === "hi"
                          ? `₹${Number(amount || 0).toLocaleString("en-IN")} गौसेवा दान करें`
                          : `Proceed to Pay ₹${Number(amount || 0).toLocaleString("en-IN")}`}
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Payment Details (Direct Bank & Static QR) */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-wider text-muted-foreground font-body font-semibold">
              {lang === "hi" ? "अथवा सीधे बैंक / QR से सहयोग करें" : "Or Donate Directly via Bank Transfer / QR"}
            </p>
          </div>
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
                    <div className="w-52 h-52 mx-auto mb-6">
                      <img
                        src={upiQR}
                        alt="UPI QR Code"
                        className="w-full h-full object-contain rounded-2xl border"
                      />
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

      {/* Impact Image Strip (6 Seva Tiers) */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={cowPortrait} alt="Impact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-earth/85" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-3">
              {lang === "hi" ? "आपके दान का प्रभाव" : "Impact of Your Donation"}
            </h2>
            <p className="text-cream/75 font-body max-w-2xl mx-auto text-sm md:text-base">
              {lang === "hi"
                ? "आपकी मदद इन बेजुबानों की उम्मीद बन सकती है — किसी भी सेवा पर क्लिक कर सीधे योगदान करें"
                : "Your help can become the hope for these voiceless lives — click any seva to contribute"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 max-w-4xl mx-auto">
              {SEVA_OPTIONS.map((item, i) => (
                <motion.div key={item.amount} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <button
                    type="button"
                    onClick={() => selectPresetAndScroll(item.amount)}
                    className="w-full h-full bg-cream/10 hover:bg-cream/20 backdrop-blur-sm border border-cream/20 hover:border-gold rounded-2xl p-6 transition-all cursor-pointer text-center"
                  >
                    <div className="text-3xl font-display font-bold text-gold mb-2">
                      ₹{Number(item.amount).toLocaleString("en-IN")}
                    </div>
                    <p className="text-sm text-cream/85 font-body leading-relaxed">
                      {lang === "hi" ? item.hi : item.en}
                    </p>
                  </button>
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