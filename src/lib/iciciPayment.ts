export interface DonationPayload {
  amount: number | string;
  donorName: string;
  donorEmail: string;
  donorMobile: string;
}

export async function startIciciDonation(data: DonationPayload): Promise<void> {
  const rawUrl = import.meta.env.VITE_SUPABASE_URL || "";
  const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || "").trim();

  // Extract clean https://...supabase.co even if markdown brackets were pasted
  const urlMatch = rawUrl.match(/https:\/\/[a-z0-9-]+\.supabase\.co/i);
  const supabaseUrl = urlMatch ? urlMatch[0] : rawUrl.trim().replace(/\/+$/, "");

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase configuration missing. Check .env or GitHub Secrets.");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/icici-initiate-sale`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok || !result.success || !result.paymentUrl) {
    throw new Error(result.error || "Payment initiate nahi ho payi. Kripya dubara koshish karein.");
  }

  window.location.href = result.paymentUrl;
}