const RSVP_SHEET_URL = process.env.NEXT_PUBLIC_RSVP_SHEET_URL || "";

export interface RsvpPayload {
  weddingId: string;
  coupleLabel: string;
  rsvpPhone: string;
  guestName: string;
  phone: string;
  attending: boolean;
  guestCount: number;
  message: string;
}

export function buildWhatsAppRsvpUrl(payload: RsvpPayload): string {
  const digits = payload.rsvpPhone.replace(/\D/g, "");
  const lines = [
    `Namaste! RSVP for ${payload.coupleLabel} Wedding`,
    `Name: ${payload.guestName.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Attending: ${payload.attending ? `Yes (${payload.guestCount} guest${payload.guestCount === 1 ? "" : "s"})` : "Regretfully no"}`,
  ];
  if (payload.message.trim()) {
    lines.push(`Message: ${payload.message.trim()}`);
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

async function postToSheet(data: Record<string, unknown>) {
  if (!RSVP_SHEET_URL) return;
  try {
    await fetch(RSVP_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
    });
  } catch {
    // non-blocking optional sheet logging
  }
}

export async function submitWeddingRsvp(payload: RsvpPayload): Promise<{ whatsappUrl: string }> {
  try {
    const key = `rsvps_${payload.weddingId}`;
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.unshift({ ...payload, createdAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // ignore storage errors
  }

  void postToSheet({
    type: "RSVP",
    name: payload.guestName.trim(),
    phone: payload.phone.trim().startsWith("+")
      ? `'${payload.phone.trim()}`
      : payload.phone.trim(),
    attending: payload.attending ? "Yes" : "No",
    guests: payload.attending ? payload.guestCount : 0,
    message: payload.message.trim(),
  });

  return { whatsappUrl: buildWhatsAppRsvpUrl(payload) };
}
