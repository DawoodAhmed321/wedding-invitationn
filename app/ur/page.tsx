import type { Metadata } from "next";
import { InvitationPage } from "../components/InvitationPage";

const title = "آپ مدعو ہیں · شادی کا دعوت نامہ";
const description = "ایک خاص دعوت نامہ آپ کا منتظر ہے۔ کھولنے کے لیے ٹیپ کریں۔";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "ur_PK" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <InvitationPage lang="ur" />;
}
