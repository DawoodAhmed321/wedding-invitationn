import type { ReactNode, SVGProps } from "react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number };

/** A 24×24 line icon. Colour comes from the text colour (currentColor). */
function Line({ size = 20, strokeWidth = 1.9, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {children}
    </svg>
  );
}

/** The eight-pointed star used as the invitation's ornament. */
export function Star({
  size = 26,
  strokeWidth = 1.6,
  dot = 3.2,
  ...rest
}: IconProps & { dot?: number }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      {...rest}
    >
      <rect x="9" y="9" width="22" height="22" />
      <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
      {dot > 0 && <circle cx="20" cy="20" r={dot} fill="currentColor" stroke="none" />}
    </svg>
  );
}

export function Heart({ size = 20, ...rest }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor" {...rest}>
      <path d="M12 21.2s-8.6-5.3-10.2-10.5C.7 7 2.9 3.8 6.3 3.8c2.2 0 4.1 1.2 5.7 3.3 1.6-2.1 3.5-3.3 5.7-3.3 3.4 0 5.6 3.2 4.5 6.9C20.6 15.9 12 21.2 12 21.2Z" />
    </svg>
  );
}

export const ClockIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.2l3.4 2" />
  </Line>
);
export const CalendarIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Line>
);
export const MapIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4ZM9 4v14M15 6v14" />
  </Line>
);
export const DownloadIcon = (p: IconProps) => (
  <Line strokeWidth={2} {...p}>
    <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
  </Line>
);
export const PhoneIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Line>
);
export const ShirtIcon = (p: IconProps) => (
  <Line strokeWidth={1.6} {...p}>
    <path d="M8.5 3 3 6l1.8 4.2 2.7-1V21h9V9.2l2.7 1L21 6l-5.5-3a3.8 3.8 0 0 1-7 0Z" />
  </Line>
);
export const ChevronLeft = (p: IconProps) => (
  <Line strokeWidth={2.4} {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Line>
);
export const ChevronRight = (p: IconProps) => (
  <Line strokeWidth={2.4} {...p}>
    <path d="M9 5l7 7-7 7" />
  </Line>
);
export const CloseIcon = (p: IconProps) => (
  <Line strokeWidth={2.2} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Line>
);
export const ExpandIcon = (p: IconProps) => (
  <Line strokeWidth={2} {...p}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </Line>
);
export const SoundOn = (p: IconProps) => (
  <Line size={22} {...p}>
    <path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4Z" fill="currentColor" stroke="none" />
    <path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.8a7.4 7.4 0 0 1 0 10.4" />
  </Line>
);
export const SoundOff = (p: IconProps) => (
  <Line size={22} {...p}>
    <path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4Z" fill="currentColor" stroke="none" />
    <path d="m16 9.5 5 5m0-5-5 5" />
  </Line>
);
export const WhatsAppIcon = ({ size = 20, ...rest }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor" {...rest}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.05-1.55A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.98l-.3-.19-3 .92.95-2.93-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.9c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.1 4.5 2.5 1.05 3 .85 3.55.8.55-.05 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.65-.93-2.25-.24-.58-.5-.5-.68-.5h-.58Z" />
  </svg>
);

/** The pictures for the transportation section. `icon` in app/lib/invite.ts picks one. */
const TRANSPORT: Record<string, ReactNode> = {
  car: (
    <>
      <path d="M3 15v-3.2a1.8 1.8 0 0 1 .6-1.3L6 8.5l1.3-2.6A2 2 0 0 1 9.1 5h5.8a2 2 0 0 1 1.8 1.1L18 8.5l2.4 2a1.8 1.8 0 0 1 .6 1.3V15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
      <path d="M3.5 11h17" />
      <circle cx="7.5" cy="16.5" r="1.8" />
      <circle cx="16.5" cy="16.5" r="1.8" />
    </>
  ),
  parking: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3" />
    </>
  ),
  ride: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
      <path d="M12 12.5s-2.6-2.1-2.6-4.1a2.6 2.6 0 0 1 5.2 0c0 2-2.6 4.1-2.6 4.1Z" />
      <path d="M11 18.5h2" />
    </>
  ),
  bus: (
    <>
      <rect x="4" y="3.5" width="16" height="14" rx="2.5" />
      <path d="M4 11h16M8 21v-3.5M16 21v-3.5" />
      <circle cx="8" cy="14.2" r=".9" />
      <circle cx="16" cy="14.2" r=".9" />
    </>
  ),
};
export function TransportIcon({ name, ...rest }: IconProps & { name: string }) {
  return (
    <Line size={30} strokeWidth={1.6} {...rest}>
      {TRANSPORT[name] ?? TRANSPORT.car}
    </Line>
  );
}
