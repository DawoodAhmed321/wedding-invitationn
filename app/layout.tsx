import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  Geist,
  Great_Vibes,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import "./globals.css";
import "./invite.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const serif = Cormorant_Garamond({
  variable: "--f-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const script = Great_Vibes({ variable: "--f-script", subsets: ["latin"], weight: "400" });
const arabic = Amiri({ variable: "--f-arabic", subsets: ["arabic", "latin"], weight: ["400", "700"] });
const urdu = Noto_Nastaliq_Urdu({ variable: "--f-urdu", subsets: ["arabic", "latin"] });

const title = "You're Invited · A Wedding Invitation";
const description = "A very special invitation is waiting for you. Tap to open it.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your final domain so link previews (WhatsApp,
  // iMessage…) can find the preview image. On Vercel this is automatic.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title,
  description,
  // A private invitation — keep it out of search engines.
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b2640",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${script.variable} ${arabic.variable} ${urdu.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
