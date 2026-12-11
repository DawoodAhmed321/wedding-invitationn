import Image from "next/image";
import { invite } from "../../lib/invite";
import { Fade } from "./Fade";
import { ScratchHeart } from "./ScratchHeart";
import { Container, Flower, H2, paper } from "./ui";

/** The first screen: the picture and the scratch card. Until it is scratched, nothing else shows. */
export function Hero() {
  return (
    <section
      id="hero"
      className={[
        "relative box-border flex min-h-screen bg-repeat pt-[100px] pb-0 print:min-h-0! print:pt-[20mm]!",
        // before the scratch the hero fills the (small) screen, so no bare strip shows underneath
        "group-data-[locked]/page:min-h-svh group-data-[locked]/page:pb-6",
        // a short screen (a phone, a laptop): keep the scratch card on the first screen
        "h900:pt-[76px] h760:pt-[56px] lap:pt-[46px]",
        paper.snow,
      ].join(" ")}
    >
      <Container fluid className="flex flex-col items-center justify-center">
        <Flower name="top-right-1" className="top-0 right-0 h-[150px] md:h-[380px]" />
        <Flower name="top-left-1" className="top-0 -left-[25px] h-[150px] md:h-[380px]" />

        <Fade when="opened" delay={60} className="mb-[10px] w-full text-center min-[992px]:mb-5">
          <h2 className={H2}>The Wedding Of</h2>
        </Fade>

        <Fade when="opened" delay={260} className="mb-[10px] w-full text-center">
          <Image
            src="/wedding-en/images/couple/hero-couple.png"
            alt="The bride and groom"
            width={486}
            height={489}
            priority
            className="mx-auto h-auto w-auto max-w-[90%] max-h-[min(380px,40svh)] md:max-h-[min(430px,30svh)] h760:max-h-[27svh] lap:max-h-[min(430px,24svh)]"
          />
        </Fade>

        <Fade when="opened" delay={460} className="mb-[10px] w-full text-center">
          <ScratchHeart groom={invite.couple.groom.en} bride={invite.couple.bride.en} />
        </Fade>
      </Container>
    </section>
  );
}
