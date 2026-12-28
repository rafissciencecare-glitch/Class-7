/** Shared contact details and helpers. */

export const SITE = {
  brand: "Rafi's Science Care",
  brandBangla: "রাফিস সায়েন্স কেয়ার",
  mentorName: "Dr. Rafi",
  mentorDegree: "MBBS",
  mentorBangla: "ডা. রাফি",
  phone: "01798416968",
  whatsappInternational: "8801798416968",
  addressBn: "বনানী হাউস (আরিফ ক্লিনিকের পাশের গলি), জালেশ্বরীতলা, বগুড়া",
  addressEn: "Bonani House (lane beside Arif Clinic), Jaleswaritola, Bogura",
} as const;

export const TEL_HREF = `tel:${SITE.phone}`;

/** fullSubjectLabelBn e.g. "ক্লাস ৭ (English Version) সায়েন্স" */
export function whatsappHrefFor(fullSubjectLabelBn: string) {
  const intro = `আসসালামু আলাইকুম। আমি ${fullSubjectLabelBn} অফলাইন ব্যাচ সম্পর্কে জানতে চাই।`;
  return `https://wa.me/${SITE.whatsappInternational}?text=${encodeURIComponent(intro)}`;
}

export function buildWhatsAppBookingUrl(
  name: string,
  phone: string,
  purpose: string,
  fullSubjectLabelBn: string,
) {
  const message = [
    "আসসালামু আলাইকুম।",
    `${fullSubjectLabelBn} অফলাইন ব্যাচে ভর্তির বিষয়ে যোগাযোগ করছি।`,
    "",
    `শিক্ষার্থীর নাম: ${name}`,
    `মোবাইল নম্বর: ${phone}`,
    `বিষয়: ${purpose}`,
  ].join("\n");
  return `https://wa.me/${SITE.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

/** Google Maps search link to Arif Clinic, Jaleswaritola, Bogura. */
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Arif Clinic, Jaleswaritola, Bogura, Bangladesh");
