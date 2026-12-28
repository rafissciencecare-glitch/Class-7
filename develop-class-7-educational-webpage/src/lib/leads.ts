/** Lead capture helpers. Leads are saved locally in the browser (no backend required). */

export type Lead = {
  name: string;
  phone: string;
  resourceKey: string;
  resourceLabel: string;
  at: string;
};

const LEAD_KEY = "rsc:lead";
const LEADS_KEY = "rsc:leads";

const BANGLA_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Convert Bengali numerals to ASCII so both keyboard layouts validate properly. */
export function toEnglishDigits(value: string) {
  let out = value;
  BANGLA_DIGITS.forEach((d, idx) => {
    out = out.split(d).join(String(idx));
  });
  return out;
}

export function normalisePhone(value: string) {
  let v = toEnglishDigits(value).replace(/[\s\-]/g, "").trim();
  if (v.startsWith("+880")) v = "0" + v.slice(4);
  if (v.startsWith("880")) v = "0" + v.slice(3);
  return v;
}

export function isValidPhone(value: string) {
  return /^01[3-9]\d{8}$/.test(normalisePhone(value));
}

export function validateLead(name: string, phone: string): string | null {
  if (name.trim().length < 2) return "অনুগ্রহ করে শিক্ষার্থীর নাম লিখুন।";
  if (!isValidPhone(phone)) return "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 01798416968)।";
  return null;
}

export function saveLead(lead: Lead) {
  try {
    localStorage.setItem(LEAD_KEY, JSON.stringify({ name: lead.name, phone: lead.phone }));
    const raw = localStorage.getItem(LEADS_KEY);
    const list: Lead[] = raw ? JSON.parse(raw) : [];
    list.push(lead);
    localStorage.setItem(LEADS_KEY, JSON.stringify(list.slice(-100)));
  } catch {
    /* storage unavailable — flow still continues */
  }
}

export function getStoredLead(): { name?: string; phone?: string } | null {
  try {
    const raw = localStorage.getItem(LEAD_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
