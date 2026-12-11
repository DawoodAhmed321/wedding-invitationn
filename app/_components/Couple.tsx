import { invite } from "../lib/invite";
import { Fade } from "./Fade";
import { Heart } from "./Icons";
import { Container, Flower, NARROW, Ornament, paper } from "./ui";

/** The Bismillah, the hosts' welcome, and the two families side by side with a heart between. */
export function Couple() {
  const { couple, family, welcome } = invite;
  return (
    <section id="couple" className={`relative bg-repeat pt-12 pb-[170px] min-[769px]:py-28 ${paper.white}`}>
      <Flower name="right-1" className="top-12 -right-5 h-[200px] md:top-28 md:-right-[30px] md:h-[60%]" />
      <Flower
        name="left-1"
        className="bottom-0 -left-5 h-40 md:top-28 md:bottom-auto md:-left-[30px] md:h-[60%]"
      />
      <Container>
        <Fade className={`${NARROW} mb-6 text-center`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/wedding-en/images/bismillah.svg" alt="Bismillah" className="mb-5 inline-block" />
          <h2 className="mb-5 font-dancing text-[28px] leading-[1.5] font-normal text-wd-navy md:text-[38px]">
            Assalamu&apos;alaikum Wr. Wb.
          </h2>
        </Fade>

        {/* "Mrs. Ijaz warmly welcomes you … at the wedding of her son / Dawood Ahmed / with / Zainab Barlas" */}
        <Fade delay={100} className={`${NARROW} mb-20 text-center`}>
          <p className="font-cormorant text-[clamp(22px,6vw,28px)] font-semibold tracking-[0.12em] text-wd-navy uppercase">
            {welcome.hosts}
          </p>
          <p className="mx-auto mt-2 max-w-[520px] font-cormorant max-sm:px-9 text-[clamp(18px,4.8vw,22px)] leading-snug text-wd-tan italic">
            {welcome.line}
          </p>
          <p className="mt-5 font-dancing text-[clamp(40px,11vw,58px)] leading-[1.1] font-bold text-wd-navy">
            {welcome.groom}
          </p>
          <Ornament line="#cdb08a" className="mx-auto my-2 w-[min(220px,60%)] gap-3">
            <span className="font-oswald text-[13px] tracking-[0.3em] text-wd-tan uppercase">with</span>
          </Ornament>
          <p className="font-dancing text-[clamp(40px,11vw,58px)] leading-[1.1] font-bold text-wd-navy">
            {welcome.bride}
          </p>
        </Fade>

        {/* --p is the size of a photo: it grows with the screen, up to 150px */}
        <div className="relative mx-auto flex w-full [--p:clamp(96px,30vw,150px)] min-[769px]:w-[90%] sm:[--p:clamp(64px,22vw,150px)]">
          <Half side="groom" name={couple.groom.en} father={family.groom.father} mother={family.groom.mother} />
          <p className="absolute top-[calc(var(--p)/2+4px)] right-0 left-0 z-[99] flex -translate-y-1/2 animate-wd-pulse justify-center">
            <Heart className="box-content size-[clamp(13px,4vw,20px)] rounded-full bg-[#f3f3f3] p-[clamp(11px,3.3vw,20px)] text-wd-navy" />
          </p>
          <Half side="bride" name={couple.bride.en} father={family.bride.father} mother={family.bride.mother} />
        </div>
      </Container>
    </section>
  );
}

function Half({
  side,
  name,
  father,
  mother,
}: {
  side: "groom" | "bride";
  name: string;
  father: string;
  mother: string;
}) {
  const groom = side === "groom";
  const parents =
    "font-estonia text-[clamp(15px,4.4vw,22px)] leading-tight font-bold [overflow-wrap:break-word] sm:text-[clamp(14px,3.9vw,25px)]";
  return (
    <Fade
      className={[
        "w-1/2 flex-[0_0_50%] text-center",
        // a tablet / laptop: the photo and the names side by side, the photo next to the heart
        "sm:flex sm:items-start sm:gap-[calc(clamp(6px,2.4vw,30px)-5px)]",
        groom ? "sm:flex-row-reverse sm:text-right" : "sm:text-left",
      ].join(" ")}
    >
      {/* a monogram medallion: the first letter of the name, gold on navy, in a gold ring */}
      <div
        aria-hidden="true"
        className={[
          "mx-auto grid size-(--p) shrink-0 place-items-center rounded-full sm:m-0",
          groom ? "sm:mr-[5px]" : "sm:ml-[5px]",
          "bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.22),rgba(255,255,255,0)_45%),linear-gradient(160deg,#2c5a97,#113468_78%)]",
          "shadow-[0_0_0_4px_#fff,0_0_0_5.5px_rgba(191,155,115,0.95),0_18px_30px_-16px_rgba(17,52,104,0.7)]",
        ].join(" ")}
      >
        <span className="grid size-[82%] place-items-center rounded-full border border-wd-gold/55">
          <span className="translate-y-[4%] font-dancing text-[calc(var(--p)*0.5)] leading-none font-bold text-wd-gold">
            {name.trim().charAt(0)}
          </span>
        </span>
      </div>
      <div className="mt-3 min-w-0 flex-1 px-[6px] sm:mt-0 sm:p-0">
        <h3 className="mb-5 font-sacramento text-[clamp(24px,7vw,32px)] leading-[1.2] font-normal text-wd-navy [overflow-wrap:break-word] sm:text-[clamp(19px,5.8vw,30px)]">
          {name}
        </h3>
        <p className="mb-5 text-[clamp(14px,4vw,16px)] leading-[1.35] sm:text-[clamp(13px,3.6vw,16px)]">
          <span className="text-wd-tan">{groom ? "Son of" : "Daughter of"}</span>
          <br />
          <span className={parents}>{father}</span>
          <br />
          <span className={parents}>{mother}</span>
        </p>
      </div>
    </Fade>
  );
}
