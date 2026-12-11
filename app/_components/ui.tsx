import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from "react";
import { cx } from "../lib/cx";
import { Heart } from "./Icons";

/** Bootstrap's centred page column (750 / 970 / 1170px wide), with 15px of side padding. */
export function Container({
  className,
  fluid,
  children,
}: {
  className?: string;
  /** Fill the screen up to 1170px instead of stepping through 750 / 970 / 1170. */
  fluid?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "relative mx-auto w-full px-[15px]",
        fluid ? "max-w-[1170px]" : "min-[768px]:w-[750px] min-[992px]:w-[970px] min-[1200px]:w-[1170px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Two thirds of the column, centred (Bootstrap's col-md-8 col-md-offset-2); full width on a phone. */
export const NARROW = "mx-auto min-[992px]:w-[calc((100%+30px)*8/12-30px)] min-[992px]:flow-root";
/** Five sixths of the column, centred (col-md-10 col-md-offset-1). */
export const WIDE = "mx-auto min-[992px]:w-[calc((100%+30px)*10/12-30px)] min-[992px]:flow-root";

/** A pill button / link. */
export function Btn({
  tone = "primary",
  className,
  children,
  ...rest
}: {
  tone?: "primary" | "info" | "outline";
  className?: string;
  children: ReactNode;
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...rest}
      className={cx(
        "mr-1 mb-1 inline-block cursor-pointer rounded-[30px] border-2 px-5 py-2 text-center align-middle font-didact text-base leading-[1.42857] font-normal whitespace-nowrap select-none",
        "outline-none transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wd-gold print:hidden",
        tone === "primary"
          ? "border-wd-navy bg-wd-navy text-white hover:border-[#153f7e] hover:bg-[#153f7e] hover:text-white focus:text-white"
          : tone === "outline"
            ? "border-wd-navy/80 bg-transparent text-wd-navy hover:bg-wd-navy hover:text-white"
            : "border-[#5bc0de] bg-[#5bc0de] text-white hover:border-[#46b8da] hover:bg-[#46b8da] hover:text-white focus:text-white",
        className,
      )}
    >
      {children}
    </a>
  );
}

/** A thin rule with something small in the middle (a heart, a diamond…), fading out at both ends. */
export function Ornament({
  className,
  line,
  children,
}: {
  className?: string;
  /** Colour at the centre end of the lines. */
  line: string;
  children?: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ "--c": line } as CSSProperties}
      className={cx("flex items-center justify-center", className)}
    >
      <span className="h-px flex-1 bg-[linear-gradient(90deg,transparent,var(--c))]" />
      {children}
      <span className="h-px flex-1 -scale-x-100 bg-[linear-gradient(90deg,transparent,var(--c))]" />
    </div>
  );
}

/** The ornament with a small heart, used under section titles. */
export function HeartRule() {
  return (
    <Ornament line="#cdb08a" className="mx-auto mt-[6px] mb-[14px] w-[min(240px,70%)] gap-3 text-wd-tan">
      <Heart size={14} />
    </Ornament>
  );
}

/** A watercolour flower in a corner of a section. Decorative. */
export function Flower({ name, className }: { name: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/wedding-en/images/background/flowers/${name}.svg`}
      alt=""
      aria-hidden="true"
      className={cx("pointer-events-none absolute max-w-none", className)}
    />
  );
}

/** The tiled paper backgrounds the template uses (public/wedding-en/images/background/repeat-background). */
export const paper = {
  white: "bg-[url('/wedding-en/images/background/repeat-background/so-white.png')]",
  snow: "bg-[url('/wedding-en/images/background/repeat-background/nice_snow.png')]",
  wall: "bg-[url('/wedding-en/images/background/repeat-background/witewall_3.png')]",
} as const;

/** The big script title of a section ("Save The Date"…). */
export const H2 =
  "font-dancing text-[40px] leading-[1.5] font-bold text-wd-navy md:text-[60px]";
