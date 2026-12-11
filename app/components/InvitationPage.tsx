import { Suspense } from "react";
import type { Lang } from "../lib/invite";
import { GuestInvitation } from "./GuestInvitation";
import { Invitation } from "./Invitation";

/**
 * Shared by /ur, /en and /mix. The page shell is prerendered; only the guest
 * name (from the URL) is resolved in the browser, inside the Suspense boundary.
 */
export function InvitationPage({ lang }: { lang: Lang }) {
  return (
    <Suspense fallback={<Invitation lang={lang} guest={null} />}>
      <GuestInvitation lang={lang} />
    </Suspense>
  );
}
