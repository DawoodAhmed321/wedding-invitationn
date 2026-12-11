import type { Metadata } from "next";
import { Suspense } from "react";
import { guestEvents, invite } from "./lib/invite";
import { Couple } from "./_components/Couple";
import { Countdown } from "./_components/Countdown";
import { Envelope, GuestEnvelope } from "./_components/Envelope";
import { Events } from "./_components/Events";
import { Hero } from "./_components/Hero";
import { InviteProvider } from "./_components/InviteProvider";
import { MusicButton } from "./_components/MusicButton";
import { AfterReveal, PageShell } from "./_components/PageShell";
import { Ayah, DressCode, Footer, GallerySection, LookingForward, Transportation } from "./_components/Sections";
import { fontVariables } from "./fonts";

const title = "You're Invited · A Wedding Invitation";
const description = "A very special invitation is waiting for you. Tap to open it.";

// The invitation (a React port of the open-source template credited in README.md).
// Everything on it is set in app/lib/invite.ts.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", url: "/", siteName: title },
  twitter: { card: "summary_large_image", title, description },
};

export default function Invitation({ searchParams }: PageProps<"/">) {
  // the events this guest is invited to: /?guest=Muneeb&events=mehndi (every event without ?events=)
  const events = searchParams.then((p) => guestEvents(p.events));

  // the YouTube video id for the music (no music if it is not a plausible id)
  const youtube = /^[\w-]{6,20}$/.test(invite.youtube) ? invite.youtube : "";

  return (
    <div className={`${fontVariables} wd-en bg-white font-yanone text-base leading-[1.7] font-normal text-[#828282]`}>
      <InviteProvider youtube={youtube}>
        <Suspense fallback={<Envelope guest={null} />}>
          <GuestEnvelope />
        </Suspense>
        <MusicButton />

        <PageShell>
          <Hero />
          <AfterReveal>
            <Couple />
            <Suspense>
              <Countdown events={events} />
              <Events events={events} />
            </Suspense>
            <GallerySection />
            <Ayah />
            <DressCode />
            <Transportation />
            <LookingForward />
            <Suspense>
              <Footer events={events} />
            </Suspense>
          </AfterReveal>
        </PageShell>
      </InviteProvider>
    </div>
  );
}
