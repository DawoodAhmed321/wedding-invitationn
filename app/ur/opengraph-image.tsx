import { ogAlt, renderOgImage } from "../lib/og";

// Each route needs its own copy: a page that sets its own `openGraph`
// metadata does not inherit the parent's preview image.
export const alt = ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
