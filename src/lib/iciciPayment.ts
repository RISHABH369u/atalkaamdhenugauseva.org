export interface DonationPayload {
  amount: number | string;
  donorName: string;
  donorEmail: string;
  donorMobile: string;
}

export async function startIciciDonation(data: DonationPayload): Promise<void> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase configuration missing. Check .env or GitHub Secrets.");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/icici-initiate-sale`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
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