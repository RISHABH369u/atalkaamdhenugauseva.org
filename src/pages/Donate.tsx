import { motion } from "framer-motion";
import { Building2, Smartphone, CreditCard, Heart, HandHeart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations, t } from "@/i18n/translations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Donate = () => {
  const { lang } = useLanguage();

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-saffron-light to-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              {t(translations.donate.title, lang)}
            </h1>
            <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
              {t(translations.donate.subtitle, lang)}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Payment Details */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Bank Details */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-display">
                    <Building2 className="h-6 w-6 text-primary" />
                    {t(translations.donate.bankTitle, lang)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 font-body">
                  <div className="bg-muted rounded-lg p-4 space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">{lang === "hi" ? "खाता नाम" : "Account Name"}</span>
                      <p className="font-semibold">{t(translations.donate.accountName, lang)}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">{lang === "hi" ? "खाता संख्या" : "Account No."}</span>
                      <p className="font-semibold font-mono text-lg">144701001700</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">IFSC</span>
                      <p className="font-semibold font-mono">ICIC0001447</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">{lang === "hi" ? "बैंक" : "Bank"}</span>
                      <p className="font-semibold">{t(translations.donate.bankName, lang)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* UPI */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 font-display">
                    <Smartphone className="h-6 w-6 text-primary" />
                    {t(translations.donate.upiTitle, lang)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="font-body">
                  <div className="bg-muted rounded-lg p-4 text-center">
                    {/* QR Placeholder */}
                    <div className="w-48 h-48 mx-auto bg-background border-2 border-dashed border-border rounded-lg flex items-center justify-center mb-4">
                      <div className="text-center">
                        <CreditCard className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                        <span className="text-xs text-muted-foreground">QR Code</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">Google Pay / PhonePe / Paytm</p>
                    <p className="text-2xl font-bold font-mono text-primary">9340503534</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Appeals */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 text-center flex items-center justify-center gap-3">
              <HandHeart className="h-7 w-7 text-primary" />
              {t(translations.donate.appealTitle, lang)}
            </h2>
          </motion.div>
          <div className="space-y-3">
            {translations.donate.appeals.map((appeal, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex items-start gap-3 bg-card p-4 rounded-lg border border-border"
              >
                <span className="bg-primary text-primary-foreground w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0 font-body">
                  {i + 1}
                </span>
                <p className="font-body text-foreground">{t(appeal, lang)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="py-12 bg-primary text-primary-foreground text-center">
        <p className="text-2xl md:text-3xl font-display font-bold">
          {t(translations.donate.tagline, lang)}
        </p>
      </section>
    </div>
  );
};

export default Donate;
