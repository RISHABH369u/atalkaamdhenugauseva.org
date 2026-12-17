import { ReactNode, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ShieldCheck,
  FileText,
  RotateCcw,
  Ban,
  PackageX,
  Mail,
  Phone,
  MapPin,
  Globe,
  Building2,
  ArrowRight,
  Heart,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ENTITY = {
  name: "M/S. Atal Kaamdhenu Gausewa Sansthan",
  address:
    "134/3 Kalyanpur, Shahdol, Tehsil Sohagpur, District Shahdol, Madhya Pradesh, India - 484001",
  email: "gauravbharat10@gmail.com",
  phone: "+91 9340503534",
  phoneHref: "tel:+919340503534",
  website: "https://atalkaamdhenugauseva.org",
  jurisdiction: "Shahdol, Madhya Pradesh, India",
  lastUpdated: "December 2026",
  currency: "INR (₹)",
} as const;

const POLICY_NAV = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms-and-conditions", label: "Terms & Conditions" },
  { to: "/refund-policy", label: "Refund Policy" },
  { to: "/cancellation-policy", label: "Cancellation Policy" },
  { to: "/return-policy", label: "Return Policy" },
];

interface PolicyShellProps {
  badge: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  children: ReactNode;
}

const PolicyShell = ({ badge, title, subtitle, icon, children }: PolicyShellProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <section className="relative bg-earth pt-28 pb-24 px-4 overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-gold/30 text-gold text-xs font-body font-bold tracking-wider uppercase mb-5">
            {icon}
            <span>{badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-cream mb-4">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-cream/80 font-body max-w-2xl mx-auto leading-relaxed mb-5">
            {subtitle}
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-body text-gold/90 bg-cream/5 border border-cream/15 rounded-full px-4 py-1.5">
            <span>{ENTITY.name}</span>
            <span className="opacity-40">•</span>
            <span>Last Updated: {ENTITY.lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Elevated Policy Card */}
      <section className="px-4 -mt-12 pb-20">
        <div className="container mx-auto max-w-4xl">
          <Card className="shadow-2xl border-none overflow-hidden">
            <CardContent className="p-6 sm:p-10 md:p-12 font-body space-y-8">
              {/* Quick Policy Navigation */}
              <div className="flex flex-wrap gap-2 pb-6 border-b border-border">
                {POLICY_NAV.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Policy Body */}
              <div className="space-y-7 text-foreground/90 leading-relaxed text-[15px] sm:text-base">
                {children}
              </div>

              {/* Contact & Official Entity Box */}
              <div className="mt-10 pt-8 border-t border-border">
                <div className="bg-muted/80 border border-border rounded-2xl p-6 sm:p-7 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h2 className="text-lg sm:text-xl font-display font-bold text-foreground flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-primary shrink-0" />
                      Official Entity & Grievance Contact
                    </h2>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Last Updated: {ENTITY.lastUpdated}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2.5">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold block">
                          Legal Entity Name
                        </span>
                        <p className="font-bold text-foreground">{ENTITY.name}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold block">
                            Communication Address
                          </span>
                          <p className="text-muted-foreground">{ENTITY.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-primary shrink-0" />
                        <a
                          href={`mailto:${ENTITY.email}`}
                          className="font-semibold text-primary hover:underline break-all"
                        >
                          {ENTITY.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary shrink-0" />
                        <a
                          href={ENTITY.phoneHref}
                          className="font-semibold text-primary hover:underline"
                        >
                          {ENTITY.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-primary shrink-0" />
                        <a
                          href={ENTITY.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary hover:underline break-all"
                        >
                          {ENTITY.website}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap gap-3">
                    <Button asChild size="sm" className="rounded-xl font-bold">
                      <Link to="/donate">
                        <Heart className="h-4 w-4 mr-1.5" />
                        Proceed to Donate
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="rounded-xl font-bold">
                      <Link to="/contact">
                        Contact Us
                        <ArrowRight className="h-4 w-4 ml-1.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

interface SectionProps {
  title: string;
  children: ReactNode;
}

const PolicySection = ({ title, children }: SectionProps) => (
  <section className="space-y-2.5">
    <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
      {title}
    </h2>
    <div className="space-y-2.5 text-muted-foreground">{children}</div>
  </section>
);

export const PrivacyPolicy = () => (
  <PolicyShell
    badge="Privacy & Data Protection"
    title="Privacy Policy"
    subtitle="How M/S. Atal Kaamdhenu Gausewa Sansthan collects, uses, and protects donor information."
    icon={<ShieldCheck className="h-4 w-4" />}
  >
    <PolicySection title="1. Overview">
      <p>
        <strong>{ENTITY.name}</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Sansthan&rdquo;),
        operating <span className="font-medium text-foreground">{ENTITY.website}</span>, is committed to
        respecting and protecting the privacy of every donor, volunteer, and visitor. This Privacy Policy
        explains what personal information we collect during online charitable donations and how it is handled.
      </p>
    </PolicySection>

    <PolicySection title="2. Information We Collect">
      <p>When you make a voluntary donation through our website, we collect only the necessary details:</p>
      <ul className="list-disc pl-6 space-y-1.5">
        <li>Full Name</li>
        <li>Email Address (for issuing digital donation receipts and confirmations)</li>
        <li>Mobile Number (for donor support and transaction communication)</li>
        <li>Donation Amount (in {ENTITY.currency})</li>
        <li>
          Transaction Reference IDs (merchant order/reference number, ICICI Bank payment reference ID,
          payment mode, timestamp, and payment verification status)
        </li>
      </ul>
    </PolicySection>

    <PolicySection title="3. Payment Security & ICICI Bank Payment Gateway">
      <p>
        All online card, UPI, and net-banking payments are processed strictly through{" "}
        <strong>ICICI Bank&apos;s secure Payment Gateway</strong>. When you click Proceed to Pay, you are
        redirected to ICICI Bank&apos;s encrypted checkout environment.
      </p>
      <p className="font-semibold text-foreground">
        We do NOT collect, process, or store any debit/credit card numbers, CVV codes, expiry dates, UPI
        PINs, or net-banking passwords on our servers.
      </p>
    </PolicySection>

    <PolicySection title="4. How We Use Your Information">
      <ul className="list-disc pl-6 space-y-1.5">
        <li>Generating and displaying your official digital donation receipt</li>
        <li>Sending payment confirmations and responding to donor inquiries or refund requests</li>
        <li>Maintaining transparent charitable accounting, audit trails, and statutory compliance</li>
      </ul>
      <p className="font-medium text-foreground">
        We do NOT sell, rent, lease, or trade donor personal information to any third party for marketing
        or commercial purposes.
      </p>
    </PolicySection>

    <PolicySection title="5. Data Retention & Grievance Redressal">
      <p>
        Donation transaction records are retained securely only for as long as necessary for receipt
        verification, donor support, and statutory accounting obligations under Indian law. If you have any
        questions, wish to update your contact details, or have a privacy concern, please contact our
        grievance team at{" "}
        <a href={`mailto:${ENTITY.email}`} className="text-primary font-semibold hover:underline">
          {ENTITY.email}
        </a>{" "}
        or{" "}
        <a href={ENTITY.phoneHref} className="text-primary font-semibold hover:underline">
          {ENTITY.phone}
        </a>
        .
      </p>
      <p>
        Please also review our{" "}
        <Link to="/terms-and-conditions" className="text-primary font-semibold hover:underline">
          Terms &amp; Conditions
        </Link>{" "}
        and{" "}
        <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
          Refund Policy
        </Link>
        .
      </p>
    </PolicySection>
  </PolicyShell>
);

export const TermsAndConditions = () => (
  <PolicyShell
    badge="Terms of Use"
    title="Terms & Conditions"
    subtitle="Terms governing voluntary charitable donations made on atalkaamdhenugauseva.org."
    icon={<FileText className="h-4 w-4" />}
  >
    <PolicySection title="1. Acceptance of Terms">
      <p>
        By accessing <span className="font-medium text-foreground">{ENTITY.website}</span> and making a
        contribution to <strong>{ENTITY.name}</strong>, you agree to be bound by these Terms &amp;
        Conditions, along with our{" "}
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
      </p>
    </PolicySection>

    <PolicySection title="2. Nature of Platform & Charitable Purpose">
      <p>
        This website facilitates voluntary, non-commercial charitable donations in{" "}
        <strong>{ENTITY.currency}</strong> to support cow welfare, 24×7 accident rescue, shelter care,
        nutritious fodder, and veterinary medical treatment for injured, sick, and destitute cattle and
        other voiceless animals served by {ENTITY.name}.
      </p>
      <p>
        Representative seva tiers displayed on the{" "}
        <Link to="/donate" className="text-primary font-semibold hover:underline">
          Donate page
        </Link>{" "}
        (such as ₹101, ₹111, ₹2,100, ₹3,100, ₹4,100, and ₹7,100) indicate typical charitable cost
        allocations for daily fodder, rescue, and medicines; all contributions are pooled into the
        Sansthan&apos;s ongoing animal welfare operations.
      </p>
    </PolicySection>

    <PolicySection title="3. Donor Information & Accuracy">
      <p>
        Donors must provide accurate and complete contact details (Full Name, Email Address, and 10-digit
        Mobile Number) at checkout so that an official digital receipt can be generated accurately and any
        payment verification or support request can be resolved promptly.
      </p>
    </PolicySection>

    <PolicySection title="4. Payment Processing & Digital Receipts">
      <p>
        Online payments are processed in {ENTITY.currency} through ICICI Bank&apos;s Payment Gateway using
        supported UPI, Debit/Credit Card, or Net Banking methods. Upon successful verification from the
        payment gateway, an instant digital receipt is made available online on the payment confirmation
        screen. No physical goods or shipping services are involved.
      </p>
      <p>
        For questions on refunds or cancellations, refer to our{" "}
        <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
          Refund Policy
        </Link>{" "}
        and{" "}
        <Link to="/cancellation-policy" className="text-primary font-semibold hover:underline">
          Cancellation Policy
        </Link>
        .
      </p>
    </PolicySection>

    <PolicySection title="5. Governing Law & Jurisdiction">
      <p>
        These Terms &amp; Conditions are governed by and construed in accordance with the laws of India. Any
        disputes arising out of or in connection with online donations or use of this website shall be
        subject to the exclusive jurisdiction of the competent courts in{" "}
        <strong>{ENTITY.jurisdiction}</strong>.
      </p>
    </PolicySection>
  </PolicyShell>
);

export const RefundPolicy = () => (
  <PolicyShell
    badge="Donor Support & Refunds"
    title="Refund Policy"
    subtitle="Clear guidelines on eligibility, request submission, and timelines for donation refunds."
    icon={<RotateCcw className="h-4 w-4" />}
  >
    <PolicySection title="1. General Principle">
      <p>
        Contributions made to <strong>{ENTITY.name}</strong> are voluntary charitable donations used
        immediately for cow rescue, shelter operations, fodder, and veterinary medicines. Accordingly,
        completed donations are generally non-refundable once committed to charitable activities.
      </p>
    </PolicySection>

    <PolicySection title="2. Eligible Refund Cases">
      <p>We review and process genuine refund requests in the following exceptional circumstances:</p>
      <ul className="list-disc pl-6 space-y-1.5">
        <li>
          <strong>Duplicate Payment:</strong> You were accidentally charged more than once for the same
          donation.
        </li>
        <li>
          <strong>Erroneous Amount / Technical Error:</strong> An incorrect amount was debited due to a
          technical or system glitch during checkout.
        </li>
        <li>
          <strong>Failed or Unconfirmed Transaction with Debit:</strong> Funds were debited from your bank,
          card, or UPI account, but the donation transaction was marked failed or unconfirmed.
        </li>
      </ul>
    </PolicySection>

    <PolicySection title="3. How to Request a Refund">
      <p>
        To request a refund under an eligible case, please email{" "}
        <a href={`mailto:${ENTITY.email}`} className="text-primary font-semibold hover:underline">
          {ENTITY.email}
        </a>{" "}
        <strong>within 7 days</strong> of the transaction date with the following details:
      </p>
      <ul className="list-disc pl-6 space-y-1.5">
        <li>Donor Full Name</li>
        <li>Registered Mobile Number &amp; Email Address</li>
        <li>Donation Amount ({ENTITY.currency}) and Date of Transaction</li>
        <li>Merchant Order / Transaction Reference ID and ICICI Bank Reference ID (if available)</li>
        <li>Brief reason for the refund request (along with screenshot/statement proof if debited twice)</li>
      </ul>
    </PolicySection>

    <PolicySection title="4. Refund Processing Timeline">
      <p>
        Once your request is verified against our ICICI Bank Payment Gateway settlement records, approved
        refunds are initiated within <strong>5–7 working days</strong> and credited strictly back to the{" "}
        <strong>original payment method</strong> (bank account, card, or UPI handle) used at the time of
        payment. Final credit timing may vary slightly depending on your issuing bank or payment network.
      </p>
      <p>
        Please also review our{" "}
        <Link to="/cancellation-policy" className="text-primary font-semibold hover:underline">
          Cancellation Policy
        </Link>{" "}
        and{" "}
        <Link to="/return-policy" className="text-primary font-semibold hover:underline">
          Return Policy
        </Link>
        .
      </p>
    </PolicySection>
  </PolicyShell>
);

export const CancellationPolicy = () => (
  <PolicyShell
    badge="Transaction Cancellation"
    title="Cancellation Policy"
    subtitle="How incomplete, accidental, or completed one-time charitable donations are handled."
    icon={<Ban className="h-4 w-4" />}
  >
    <PolicySection title="1. Voluntary One-Time Donations">
      <p>
        All donations made on <span className="font-medium text-foreground">{ENTITY.website}</span> to{" "}
        <strong>{ENTITY.name}</strong> are voluntary one-time charitable contributions in{" "}
        <strong>{ENTITY.currency}</strong>.
      </p>
    </PolicySection>

    <PolicySection title="2. Cancelling Before Payment Completion">
      <p>
        If you choose to cancel, close, or abandon a transaction before completing authorization on the
        ICICI Bank Payment Gateway checkout page, <strong>no charge is incurred</strong> and the pending
        payment session expires automatically.
      </p>
    </PolicySection>

    <PolicySection title="3. Completed & Verified Donations">
      <p>
        Once a donation is successfully authorized and verified by the payment gateway, it is immediately
        allocated toward Gau Seva operations and generally cannot be cancelled.
      </p>
      <p>
        However, if a donation was made accidentally or duplicated due to a technical error, please notify us{" "}
        <strong>within 24–48 hours</strong> (and no later than 7 days) at{" "}
        <a href={`mailto:${ENTITY.email}`} className="text-primary font-semibold hover:underline">
          {ENTITY.email}
        </a>{" "}
        or{" "}
        <a href={ENTITY.phoneHref} className="text-primary font-semibold hover:underline">
          {ENTITY.phone}
        </a>{" "}
        with your Transaction Reference ID. Eligible requests are reviewed and processed in accordance with
        our{" "}
        <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
          Refund Policy
        </Link>
        .
      </p>
    </PolicySection>

    <PolicySection title="4. No Recurring Subscriptions or Auto-Debits">
      <p className="font-medium text-foreground">
        {ENTITY.name} does NOT enroll donors in recurring subscriptions, automatic mandates, or periodic
        auto-debits. Every online contribution requires explicit, one-time donor initiation and
        authorization.
      </p>
    </PolicySection>
  </PolicyShell>
);

export const ReturnPolicy = () => (
  <PolicyShell
    badge="Digital Fulfillment Only"
    title="Return Policy"
    subtitle="No physical goods or shipping — instant digital receipts are issued for charitable donations."
    icon={<PackageX className="h-4 w-4" />}
  >
    <PolicySection title="1. No Physical Goods or Shipping">
      <p>
        <strong>{ENTITY.name}</strong> is a charitable cow-welfare organization. We do{" "}
        <strong>not sell, ship, or deliver any physical products, goods, or merchandise</strong> in exchange
        for donations made on <span className="font-medium text-foreground">{ENTITY.website}</span>.
      </p>
      <p>
        Because no physical items are dispatched or delivered, physical returns, reverse pickups, shipping
        charges, and product replacements are <strong>not applicable</strong>.
      </p>
    </PolicySection>

    <PolicySection title="2. Instant Digital Receipt Fulfillment">
      <p>
        Upon successful verification of your donation via ICICI Bank&apos;s Payment Gateway, fulfillment is
        completed digitally through an <strong>instant online donation receipt</strong> displaying your
        transaction reference ID, donation amount in {ENTITY.currency}, date, and official Sansthan details,
        which you may print or save as a PDF immediately.
      </p>
    </PolicySection>

    <PolicySection title="3. Erroneous or Duplicate Transactions">
      <p>
        If you experienced a duplicate debit, technical error, or debited amount on a failed transaction,
        please refer to our{" "}
        <Link to="/refund-policy" className="text-primary font-semibold hover:underline">
          Refund Policy
        </Link>{" "}
        or{" "}
        <Link to="/cancellation-policy" className="text-primary font-semibold hover:underline">
          Cancellation Policy
        </Link>
        , or contact us directly at{" "}
        <a href={`mailto:${ENTITY.email}`} className="text-primary font-semibold hover:underline">
          {ENTITY.email}
        </a>{" "}
        /{" "}
        <a href={ENTITY.phoneHref} className="text-primary font-semibold hover:underline">
          {ENTITY.phone}
        </a>
        .
      </p>
    </PolicySection>
  </PolicyShell>
);
