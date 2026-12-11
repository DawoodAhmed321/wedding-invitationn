"use client";

import type { ReactNode } from "react";
import { useInvite } from "./InviteProvider";

/**
 * The page itself. Until the scratch card is scratched everything after the first screen is
 * hidden (`data-locked`), so there is nothing to scroll to; until the envelope is opened nothing
 * in it can be reached (`inert`). Sections react with `group-data-[locked]/page:…`.
 */
export function PageShell({ children }: { children: ReactNode }) {
  const { opened, revealed } = useInvite();
  return (
    <div
      id="page"
      inert={!opened}
      data-locked={!revealed || undefined}
      className="group/page relative w-full overflow-x-clip bg-white print:overflow-visible"
    >
      {children}
    </div>
  );
}

/** Everything after the first screen: hidden until the scratch card is scratched (but printed). */
export function AfterReveal({ children }: { children: ReactNode }) {
  return <div className="not-print:group-data-[locked]/page:hidden">{children}</div>;
}
