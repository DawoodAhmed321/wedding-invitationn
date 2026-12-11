"use client";

import { useSearchParams } from "next/navigation";
import type { Lang } from "../lib/invite";
import { cleanGuestName } from "../lib/utils";
import { Invitation } from "./Invitation";

/** Reads `?guest=Name` from the link and personalises the invitation. */
export function GuestInvitation({ lang }: { lang: Lang }) {
  const params = useSearchParams();
  const guest = cleanGuestName(params.get("guest") ?? params.get("to"));
  return <Invitation lang={lang} guest={guest} />;
}
