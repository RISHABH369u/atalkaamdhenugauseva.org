import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Printer,
  Home,
  HeartHandshake,
  Loader2,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DonationRecord {
  merchant_txn_no: string;
  icici_txn_id: string | null;
  donor_name: string;
  donor_email: string;
  donor_mobile: string;
  amount: number;
  status: string;
  payment_mode: string | null;
  response_desc: string | null;
  created_at: string;
}

const PaymentStatus = () => {
  const { lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const txnNo = searchParams.get("txnNo");
  const urlStatus = searchParams.get("status");

  const [donation, setDonation] = useState<DonationRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDonationDetails() {
      if (!txnNo) {
        setLoading(false);
        return;
      }

      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

        const res = await fetch(
          `${supabaseUrl}/rest/v1/donations?merchant_txn_no=eq.${encodeURIComponent(txnNo)}&select=*`,
          {
            headers: {
              apikey: supabaseAnonKey,
              Authorization: `Bearer ${supabaseAnonKey}`,
            },
          }
        );

        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          setDonation(rows[0]);
        }
      } catch (err) {
        console.error("Failed to fetch donation:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDonationDetails();
  }, [txnNo]);

  const finalStatus = donation?.status || urlStatus || "FAILED";
  const isSuccess = finalStatus === "SUCCESS";

  const formattedDate = donation?.created_at
    ? new Date(donation.created_at).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="min-h-screen bg-background">
      {/* Top Earth Banner */}
      <section className="bg-earth pt-28 pb-20 px-4 text-center">
        <div className="container mx-auto max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream/10 border border-gold/30 text-gold text-xs font-body font-semibold tracking-wider uppercase mb-3">
            <HeartHandshake className="w-4 h-4" />
            {lang === "hi" ? "गौसेवा परमो धर्मः" : "Gausewa Param Dharma"}
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-cream">
            {lang === "hi" ? "अटल कामधेनु गौसेवा संस्थान" : "M/S. Atal Kaamdhenu Gausewa Sansthan"}
          </h1>
        </div>
      </section>

      {/* Receipt Card */}
      <section className="px-4 -mt-10 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto max-w-lg"
        >
          <Card className="shadow-2xl border-none overflow-hidden print:shadow-none print:border">
            {loading ? (
              <CardContent className="p-14 text-center space-y-4 font-body">
                <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto" />
                <p className="text-muted-foreground font-medium">
                  {lang === "hi"
                    ? "आपके दान की पुष्टि की जा रही है..."
                    : "Verifying your donation receipt..."}
                </p>
              </CardContent>
            ) : isSuccess ? (
              <>
                <CardHeader className="bg-primary text-primary-foreground p-7 text-center">
                  <div className="w-16 h-16 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-10 h-10 text-gold" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold">
                    {lang === "hi" ? "धन्यवाद! सेवा स्वीकार हुई" : "Thank You! Donation Received"}
                  </h2>
                  <p className="text-sm font-body text-primary-foreground/85 mt-1.5">
                    {lang === "hi"
                      ? "आपका यह सहयोग गौमाता के पोषण व चिकित्सा में समर्पित होगा।"
                      : "Your contribution will directly support cow care, shelter, and medical rescue."}
                  </p>
                </CardHeader>

                <CardContent className="p-6 md:p-8 space-y-6 font-body">
                  {/* Amount Box */}
                  <div className="text-center bg-muted rounded-2xl py-5 px-4 border border-border">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                      {lang === "hi" ? "कुल योगदान राशि" : "Donation Amount"}
                    </span>
                    <div className="text-4xl font-display font-bold text-primary mt-1">
                      ₹{donation ? Number(donation.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 }) : "0.00"}
                    </div>
                  </div>

                  {/* Transaction Details */}
                  <div className="space-y-3.5 text-sm border-t border-b border-border py-5">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{lang === "hi" ? "दानदाता का नाम" : "Donor Name"}</span>
                      <span className="font-bold text-right">{donation?.donor_name || "Gausewak"}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{lang === "hi" ? "रसीद / ऑर्डर नं." : "Receipt / Txn No."}</span>
                      <span className="font-mono font-semibold text-right">{donation?.merchant_txn_no || txnNo}</span>
                    </div>
                    {donation?.icici_txn_id && (
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">{lang === "hi" ? "बैंक रेफरेंस ID" : "Bank Ref ID"}</span>
                        <span className="font-mono font-semibold text-right">{donation.icici_txn_id}</span>
                      </div>
                    )}
                    {donation?.payment_mode && (
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">{lang === "hi" ? "भुगतान माध्यम" : "Payment Mode"}</span>
                        <span className="font-semibold uppercase">{donation.payment_mode}</span>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{lang === "hi" ? "दिनांक व समय" : "Date & Time"}</span>
                      <span className="font-medium text-right">{formattedDate}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{lang === "hi" ? "स्थिति" : "Status"}</span>
                      <span className="inline-flex items-center gap-1 text-secondary font-bold">
                        <ShieldCheck className="w-4 h-4" /> SUCCESSFUL
                      </span>
                    </div>
                  </div>

                  {/* Print & Home Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 print:hidden">
                    <Button
                      onClick={() => window.print()}
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-5 rounded-xl cursor-pointer"
                    >
                      <Printer className="w-4 h-4 mr-2" />
                      {lang === "hi" ? "रसीद प्रिंट / सेव करें" : "Print / Save Receipt"}
                    </Button>
                    <Link to="/" className="flex-1">
                      <Button variant="outline" className="w-full font-bold py-5 rounded-xl cursor-pointer">
                        <Home className="w-4 h-4 mr-2" />
                        {lang === "hi" ? "होम पेज" : "Home Page"}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </>
            ) : (
              /* Failed / Cancelled State */
              <CardContent className="p-8 text-center space-y-5 font-body">
                <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto">
                  <XCircle className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-display font-bold">
                  {lang === "hi" ? "भुगतान पूरा नहीं हो सका" : "Payment Failed or Cancelled"}
                </h2>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                  {donation?.response_desc ||
                    (lang === "hi"
                      ? "लेन-देन रद्द हो गया है या बैंक से स्वीकृत नहीं हुआ। यदि आपके खाते से राशि कटी है तो 24-48 घंटे में वापस आ जाएगी।"
                      : "The transaction was cancelled or declined. If any amount was debited, it will be refunded within 24-48 hours.")}
                </p>

                {txnNo && (
                  <div className="bg-muted rounded-xl py-2 px-4 text-xs font-mono text-muted-foreground inline-block">
                    Ref No: {txnNo}
                  </div>
                )}

                <div className="pt-3 flex flex-col sm:flex-row gap-3">
                  <Link to="/donate" className="flex-1">
                    <Button className="w-full bg-primary text-primary-foreground font-bold py-5 rounded-xl cursor-pointer">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      {lang === "hi" ? "पुनः प्रयास करें" : "Try Again"}
                    </Button>
                  </Link>
                  <Link to="/" className="flex-1">
                    <Button variant="outline" className="w-full font-bold py-5 rounded-xl cursor-pointer">
                      <Home className="w-4 h-4 mr-2" />
                      {lang === "hi" ? "होम पेज" : "Home Page"}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            )}
          </Card>

          <p className="text-xs text-muted-foreground mt-6 text-center font-body">
            {lang === "hi"
              ? "सहायता हेतु संपर्क करें: gauravbharat10@gmail.com | 9340503534"
              : "For assistance, contact: gauravbharat10@gmail.com | 9340503534"}
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default PaymentStatus;