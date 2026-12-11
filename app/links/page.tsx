import type { Metadata } from "next";
import { LinkMaker } from "../components/LinkMaker";

export const metadata: Metadata = {
  title: "Invitation links",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LinkMaker />;
}
