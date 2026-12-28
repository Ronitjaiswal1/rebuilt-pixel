import { PitchDeck } from "@/components/pitch/pitch-deck";
import { QrCode } from "@/components/pitch/qr-code";
import { pageMeta } from "@/lib/metadata";
import { absoluteUrl, siteUrl } from "@/lib/site-url";
import { contactChannel, contactHref } from "@/lib/contact";
import { waMessages } from "@/lib/whatsapp";

export const metadata = pageMeta({
  title: "Pitch mode",
  description: "Rebuilt Pixel in seven screens: the problem, what we build, proof of work, pricing, process and next step.",
  path: "/pitch",
  noindex: true,
});

const contactQr =
  contactChannel === "page" ? absoluteUrl("/contact/") : contactHref(waMessages.general());
const contactCaption = {
  whatsapp: "Scan to chat on WhatsApp",
  email: "Scan to email us",
  page: "Scan to start a project",
}[contactChannel];

export default function PitchPage() {
  return (
    <PitchDeck
      qrSite={<QrCode value={siteUrl} label="QR code: open the Rebuilt Pixel website" size={150} />}
      qrContact={<QrCode value={contactQr} label={`QR code: ${contactCaption.toLowerCase()}`} size={150} />}
      qrContactCaption={contactCaption}
    />
  );
}
