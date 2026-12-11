import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { invite, type InviteEvent } from "../lib/invite";
import { Fade } from "./Fade";
import { Gallery, type Photo } from "./Gallery";
import { Heart, MapIcon, PhoneIcon, ShirtIcon, Star, TransportIcon, WhatsAppIcon } from "./Icons";
import { NextEventWhen } from "./NextEvent";
import { PrintButton } from "./PrintButton";
import { Btn, Container, Flower, H2, HeartRule, NARROW, Ornament, WIDE, paper } from "./ui";

/* ───────────────────────────── Gallery ───────────────────────────── */

/** The photos live in public/wedding-en/images/gallery/ and are listed in app/lib/invite.ts. */
function galleryPhotos(): Photo[] {
  const files = invite.gallery.filter((p) => /^[^/\\<>"']+\.(jpe?g|png|webp|avif|gif)$/i.test(p.file));
  return files.map((p, i) => {
    const caption = (p.caption ?? "").trim();
    return {
      src: `/wedding-en/images/gallery/${encodeURIComponent(p.file)}`,
      alt: caption || `Photo ${i + 1} of ${files.length}`,
      caption,
    };
  });
}

export function GallerySection() {
  const photos = galleryPhotos();
  return (
    <section id="gallery" className={`relative overflow-hidden bg-repeat py-12 md:py-28 ${paper.white}`}>
      <Flower
        name="top-2"
        className="top-[5%] left-1/2 h-[200px] -translate-x-1/2 -translate-y-1/2 md:top-[82px] md:h-[300px]"
      />
      <Flower
        name="bottom-2"
        className="bottom-[5%] left-1/2 h-[200px] -translate-x-1/2 translate-y-1/2 md:bottom-[50px] md:h-[300px]"
      />
      <Container>
        <Fade className={`${NARROW} mb-20 text-center`}>
          <h2 className={`${H2} mb-[10px]`}>In Loving Memory of My Father</h2>
          <h3 className="mb-5 text-2xl leading-[1.1] font-normal text-wd-tan">Moments we cherish may Allah be pleased with him</h3>
        </Fade>
        <Fade>
          <Gallery photos={photos} />
        </Fade>
      </Container>
    </section>
  );
}

/* ───────────────────────────── The verse ───────────────────────────── */

export function Ayah() {
  return (
    <section
      id="ayah"
      className="relative overflow-hidden bg-[radial-gradient(110%_70%_at_50%_0%,#1d4f8c_0%,rgba(29,79,140,0)_70%),linear-gradient(180deg,#123a74_0%,#113468_55%,#0b2a57_100%)] text-base"
    >
      {/* the template's wave stays behind the text */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/wedding-en/images/background/wave-down.svg"
        alt=""
        aria-hidden="true"
        height={400}
        className="pointer-events-none absolute -bottom-[175px] h-[400px] w-full max-w-none"
      />
      <Container className="relative z-[1]">
        <div
          className={[
            "relative mx-auto max-w-[760px] px-[26px] pt-[86.4px] pb-[102.4px] text-center text-white",
            // a fine gold frame, like the border of a calligraphy panel
            "before:pointer-events-none before:absolute before:inset-x-0 before:top-12 before:bottom-[57.6px] before:rounded-[30px] before:border before:border-wd-gold/40 before:content-['']",
            "before:shadow-[inset_0_0_0_6px_rgba(17,52,104,0.9),inset_0_0_0_7px_rgba(228,205,150,0.18)]",
          ].join(" ")}
        >
          <Fade>
            <Star size={34} strokeWidth={1.5} dot={3} className="inline animate-wd-spin text-wd-gold motion-reduce:animate-none" />
          </Fade>
          <Fade delay={70}>
            <p className="mt-3 mb-[6px] font-oswald text-[13px] tracking-[0.34em] text-wd-gold uppercase">
              The Holy Qur&apos;an
            </p>
          </Fade>
          <Fade delay={140}>
            <p
              lang="ar"
              dir="rtl"
              className="mt-[10px] mb-[6px] font-amiri text-[clamp(27px,7.4vw,44px)] leading-[2.1] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.35)]"
            >
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ
            </p>
          </Fade>
          <Fade delay={210}>
            <Ornament line="#e4cd96" className="mx-auto mt-[14px] mb-[18px] w-[min(260px,70%)] gap-[14px] text-wd-gold">
              <Star size={16} strokeWidth={2} dot={0} />
            </Ornament>
          </Fade>
          <Fade delay={280}>
            <p className="mx-auto max-w-[34em] font-cormorant text-[clamp(20px,4.9vw,26px)] leading-[1.55] font-medium text-[#dbe9f7] italic">
              And of His signs is that He created for you from yourselves mates that you may find tranquillity in
              them; and He placed between you affection and mercy. Indeed in that are signs for a people who give
              thought.
            </p>
          </Fade>
          <Fade delay={350}>
            <p className="mt-5 font-oswald text-sm tracking-[0.3em] text-wd-gold uppercase">
              Surah Ar-Rum &middot; 30:21
            </p>
          </Fade>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────── Shared by Dress code and Transportation ───────────────────── */

const SEC = "relative py-[72px] pb-16 md:pt-[104px] md:pb-[88px]";

function SectionHeading({ icon, title, intro }: { icon: ReactNode; title: string; intro?: string }) {
  return (
    <Fade className={`${NARROW} mb-[22px] text-center`}>
      <span
        aria-hidden="true"
        className="mb-[14px] inline-grid size-[66px] place-items-center rounded-full bg-wd-slate text-white shadow-[0_14px_30px_-15px_rgba(0,0,0,0.75)]"
      >
        {icon}
      </span>
      <h2 className={`${H2} mb-2`}>{title}</h2>
      <HeartRule />
      {intro && <p className="mx-auto mt-2 mb-0 max-w-[30em] text-lg leading-normal text-[#828282]">{intro}</p>}
    </Fade>
  );
}

/* ───────────────────────────── Dress code ───────────────────────────── */

export function DressCode() {
  const items = [
    { label: "Women", text: invite.dressCode.women },
    { label: "Men", text: invite.dressCode.men },
  ].filter((i) => i.text.trim());
  if (!items.length) return null;
  return (
    <section
      id="dress"
      className={[
        SEC,
        "overflow-hidden bg-[linear-gradient(180deg,#f4f9fd,#e6f1fa)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/wedding-en/images/background/blue-brush-1.jpg')] before:bg-cover before:bg-center before:opacity-[0.18] before:content-['']",
      ].join(" ")}
    >
      <Container className="relative">
        <SectionHeading icon={<ShirtIcon size={34} />} title="Dress Code" />
        <div className={`${NARROW} text-center`}>
          {items.map((it, i) => (
            <Fade key={it.label} delay={i * 70} className="border-wd-slate/20 px-3 py-[22px] not-first:border-t">
              <h3 className="mb-2 font-oswald text-[21px] leading-[1.1] tracking-[0.22em] text-wd-navy uppercase">{it.label}</h3>
              <p className="mx-auto mb-0 max-w-[26em] font-courgette text-[21px] leading-normal text-[#5d6b7c]">
                {it.text}
              </p>
            </Fade>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────────── Transportation ───────────────────────────── */

export function Transportation() {
  const { intro, items } = invite.transport;
  if (!items.length) return null;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invite.venue.mapQuery)}`;
  return (
    <section id="transport" className={`${SEC} bg-repeat ${paper.white}`}>
      <Container>
        <SectionHeading icon={<TransportIcon name="car" size={34} />} title="Transportation" intro={intro} />
        <div className={WIDE}>
          <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[22px]">
            {items.map((it, i) => (
              <Fade
                key={it.title}
                delay={i * 70}
                className="rounded-[22px] border border-[#eaf0f6] bg-white px-5 pt-7 pb-6 text-center shadow-[0_18px_36px_-22px_rgba(17,52,104,0.45)] print:break-inside-avoid"
              >
                <span className="mb-3 inline-grid size-[60px] place-items-center rounded-full bg-wd-slate text-white">
                  <TransportIcon name={it.icon} />
                </span>
                <h3 className="mb-[6px] font-oswald text-[21px] leading-[1.1] tracking-[0.04em] text-wd-navy">{it.title}</h3>
                <p className="m-0 text-xl leading-[1.45] text-[#6c6c6c]">{it.text}</p>
              </Fade>
            ))}
          </div>
          <Fade className="mt-[30px] text-center">
            <Btn href={mapUrl} target="_blank" rel="noopener noreferrer">
              Open in Maps <MapIcon size={20} className="inline-block align-[-4px]" />
            </Btn>
          </Fade>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────────── Looking forward to seeing you ───────────────────────────── */

// a faint lattice of eight-pointed stars on the navy card
const LATTICE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><g fill='none' stroke='#e4cd96' stroke-width='.9' opacity='.5'><rect x='20' y='20' width='32' height='32'/><rect x='20' y='20' width='32' height='32' transform='rotate(45 36 36)'/><path d='M0 0l20 20M72 0L52 20M0 72l20-20M72 72L52 52'/></g></svg>",
)}")`;
const cardStyle: CSSProperties = {
  backgroundImage: `radial-gradient(70% 38% at 50% 0%, rgba(228,205,150,0.22), rgba(228,205,150,0) 72%), ${LATTICE}, linear-gradient(180deg, #17407a 0%, #113468 48%, #0b2a57 100%)`,
  backgroundBlendMode: "normal, soft-light, normal",
};

export function LookingForward() {
  const people = invite.lookingForward;
  if (!people.length) return null;
  const { groom, bride } = invite.couple;
  const whatsapp = invite.rsvpWhatsApp.replace(/\D/g, "");
  const rsvpText = `Assalamu Alaikum! I would like to confirm my attendance at the wedding of ${groom.en} & ${bride.en}.`;

  return (
    <section
      id="rsvp"
      className={[
        "relative overflow-hidden py-16 pb-[72px] md:pt-[88px] md:pb-24",
        "bg-[radial-gradient(80%_50%_at_50%_0%,rgba(255,255,255,0.9),rgba(255,255,255,0)_70%),linear-gradient(180deg,#eaf4fb,#dcebf7)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[url('/wedding-en/images/background/blue-brush-1.jpg')] before:bg-cover before:bg-center before:opacity-[0.16] before:content-['']",
      ].join(" ")}
    >
      <Container className="relative">
        <Fade>
          {/* a deep-navy arched wedding card */}
          <div
            style={cardStyle}
            className={[
              "relative mx-auto max-w-[740px] border border-wd-gold/85 px-[clamp(18px,6vw,56px)] pt-[72px] pb-11 text-center text-[#f7ecd2]",
              "[border-radius:min(300px,46%)_min(300px,46%)_30px_30px/210px_210px_30px_30px] shadow-[0_40px_70px_-40px_rgba(11,42,87,0.9)]",
              // a second, finer gold border inside the first
              "before:pointer-events-none before:absolute before:inset-[9px] before:border before:border-wd-gold/40 before:content-[''] before:[border-radius:min(292px,45%)_min(292px,45%)_22px_22px/200px_200px_22px_22px]",
            ].join(" ")}
          >
            <Fade>
              <Star size={38} strokeWidth={1.5} dot={3} className="inline animate-wd-spin text-wd-gold motion-reduce:animate-none" />
            </Fade>
            <Fade delay={70}>
              <p className="mt-2 font-oswald text-sm tracking-[0.5em] indent-[0.5em] text-wd-gold uppercase">R.S.V.P</p>
            </Fade>
            <Fade delay={140}>
              <h2 className="mt-2 mb-0 font-dancing text-[clamp(32px,9vw,48px)] leading-[1.15] font-normal text-[#fff4d6] [text-shadow:0_2px_18px_rgba(0,0,0,0.3)]">
                Looking Forward To Seeing You
              </h2>
            </Fade>
            <Fade delay={210}>
              <Ornament line="#e4cd96" className="mx-auto mt-[14px] mb-3 w-[min(250px,70%)] gap-3 text-wd-gold">
                <Star size={16} strokeWidth={2} dot={0} />
              </Ornament>
              <p className="font-cormorant text-[clamp(19px,5vw,24px)] font-medium text-[#dbe9f7] italic">
                Your presence will be eagerly awaited by
              </p>
              <p className="mt-[6px] font-oswald text-[11px] tracking-[0.24em] text-wd-gold/85 uppercase print:hidden">
                Tap the phone icon to call
              </p>
            </Fade>

            {/* The people, as a compact directory: two columns at every width, small text. The marker is
                a phone button for people who have a number, and a small diamond for the rest, so the
                names always line up. Any number of rows works. */}
            <ul className="-mx-2 mt-5 mb-0 grid list-none grid-cols-2 gap-2 p-0 text-left min-[600px]:mx-0 min-[600px]:mt-[22px] min-[600px]:gap-x-[14px] min-[600px]:gap-y-[10px] print:grid-cols-2">
              {people.map((p, i) => {
                const digits = (p.phone ?? "").replace(/[^\d+]/g, "");
                const callable = digits.replace(/\D/g, "").length >= 5;
                const relation = (p.relation ?? "").trim();
                return (
                  <Fade
                    as="li"
                    key={`${p.name}-${i}`}
                    delay={(i % 2) * 70}
                    className="flex min-w-0 items-center gap-[9px] rounded-xl border border-wd-gold/25 bg-white/[0.07] py-[7px] pr-[9px] pl-2 print:break-inside-avoid"
                  >
                    {callable ? (
                      <a
                        href={`tel:${digits}`}
                        aria-label={`Call ${p.name}`}
                        className="relative grid size-[30px] flex-[0_0_30px] place-items-center rounded-full bg-[linear-gradient(135deg,#f1e2b8,#d9bd82)] text-wd-navy-deep shadow-[0_6px_12px_-6px_rgba(0,0,0,0.7)] transition-transform duration-200 [-webkit-tap-highlight-color:transparent] after:absolute after:-inset-2 after:content-[''] hover:text-wd-navy-deep focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-90"
                      >
                        <PhoneIcon size={15} />
                      </a>
                    ) : (
                      <span aria-hidden="true" className="grid size-[30px] flex-[0_0_30px] place-items-center">
                        <span className="size-[7px] rotate-45 bg-wd-gold opacity-80" />
                      </span>
                    )}
                    <span className="flex min-w-0 flex-col text-left">
                      <span className="font-cormorant text-[clamp(14px,3.9vw,17px)] leading-[1.2] font-semibold [overflow-wrap:anywhere] text-white">
                        {p.name}
                      </span>
                      {relation && (
                        <span className="mt-[2px] font-oswald text-[9.5px] tracking-[0.18em] text-wd-gold uppercase">
                          {relation}
                        </span>
                      )}
                    </span>
                  </Fade>
                );
              })}
            </ul>

            <Fade delay={70}>
              <p className="mt-[22px] font-courgette text-[clamp(16px,4.3vw,20px)] text-wd-gold">
                and the families of {groom.en} &amp; {bride.en}
              </p>
            </Fade>

            {/* optional: only when a WhatsApp number is set in app/lib/invite.ts */}
            {whatsapp.length >= 7 && (
              <p className="mt-[26px]">
                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(rsvpText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-[10px] rounded-full bg-[linear-gradient(135deg,#f1e2b8,#d9bd82)] px-[26px] py-[10px] font-oswald text-base tracking-[0.12em] text-wd-navy-deep uppercase shadow-[0_14px_26px_-14px_rgba(0,0,0,0.7)] transition-transform duration-200 hover:text-wd-navy-deep active:scale-[0.97] print:hidden"
                >
                  <WhatsAppIcon />
                  RSVP on WhatsApp
                </a>
              </p>
            )}
          </div>
        </Fade>
      </Container>
    </section>
  );
}

/* ───────────────────────────── Footer ───────────────────────────── */

export async function Footer({ events }: { events: Promise<InviteEvent[]> }) {
  const { groom, bride } = invite.couple;
  const guestEvents = await events;
  return (
    <footer
      id="footer"
      className={`relative bg-repeat pt-12 pb-[180px] min-[769px]:pt-28 min-[769px]:pb-[420px] ${paper.wall}`}
    >
      {/* the corner flowers sit over the last lines, so there is room under the credits */}
      <Flower name="bottom-right-1" className="right-0 bottom-0 h-[150px] md:h-[380px]" />
      <Flower name="bottom-left-1" className="bottom-0 left-0 h-[150px] md:h-[380px]" />
      <Container>
        <div className="text-center">
          <Fade>
            <p className="mb-5">
              It is an honour and a joy for us if you are able to attend and give us your blessings.
              <br />
              Thank you for your presence and your prayers.
            </p>
          </Fade>
          <Fade delay={70}>
            <h3 className="mb-5 text-2xl leading-[1.1] font-normal text-wd-tan">Wassalamu&apos;alaikum Wr. Wb.</h3>
          </Fade>
          <Fade delay={140}>
            <p className="mb-5">Jazakumullahu Khairan</p>
          </Fade>
          <Fade delay={210}>
            {/* the couple's watercolour painting (the one at the top of the page) in an arched frame */}
            <div
              className={[
                "relative mx-auto mt-4 mb-8 w-[min(300px,80vw)] border border-wd-tan/60 bg-[linear-gradient(180deg,#ffffff,#eef5fb)] px-4 pt-10 pb-5",
                "[border-radius:50%_50%_22px_22px/110px_110px_22px_22px] shadow-[0_30px_60px_-34px_rgba(17,52,104,0.55)]",
                "before:pointer-events-none before:absolute before:inset-[8px] before:border before:border-wd-tan/35 before:content-[''] before:[border-radius:50%_50%_15px_15px/102px_102px_15px_15px]",
              ].join(" ")}
            >
              <span className="absolute -top-[21px] left-1/2 -ml-[21px] grid size-[42px] place-items-center rounded-full border border-wd-tan/60 bg-white text-wd-tan shadow-[0_8px_18px_-8px_rgba(17,52,104,0.4)]">
                <Heart size={16} />
              </span>
              <Image
                src="/wedding-en/images/couple/hero-couple.png"
                alt={`${groom.en} and ${bride.en}`}
                width={486}
                height={489}
                className="relative mx-auto h-auto w-full"
              />
            </div>
          </Fade>
          <Fade delay={280}>
            <h1 className="mb-5 font-satisfy text-4xl leading-[1.1] font-normal text-black">
              {groom.en} &amp; {bride.en}
            </h1>
          </Fade>
          <Fade delay={350}>
            <p className="mb-5">
              looking forward to seeing you on <NextEventWhen events={guestEvents} />.
            </p>
          </Fade>
          <Fade delay={420}>
            <PrintButton />
          </Fade>
        </div>
      </Container>
    </footer>
  );
}
