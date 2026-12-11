import type { Metadata } from "next";
import { InvitationPage } from "../components/InvitationPage";

const title = "You're Invited · آپ مدعو ہیں";
const description =
  "A very special invitation is waiting for you · ایک خاص دعوت نامہ آپ کا منتظر ہے۔";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <InvitationPage lang="mix" />;
}
