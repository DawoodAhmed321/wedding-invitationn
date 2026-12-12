# Wedding invitation

An interactive invitation: tap the envelope, scratch the gold foil to reveal the couple, then scroll through the blessing, countdown, events and venue.

## Change the details

Everything lives in **`app/lib/invite.ts`**: names, venue, events (dates and times), parents' names, music and the gallery. Anything marked `TODO` is a placeholder to replace before sharing.

## How it is built

The page is a React + Tailwind port of the open-source template [The Wedding of Rehan & Maulidan](https://github.com/NgodingSolusi/the-wedding-of-rehan-maulidan) (translated to English), with our envelope-opening animation as its cover. It is plain Next.js: `app/page.tsx` assembles the sections in `app/_components/`, styled with Tailwind classes (colours, fonts and keyframes live in `app/globals.css`; fonts in `app/fonts.ts`).

- **Pictures:** the couple's painting `public/wedding-en/images/couple/hero-couple.png` is shown at the top and again, in an arched frame, in the last section; overwrite the file to change both. The groom and bride are shown as monogram medallions (the first letter of each name), so no portraits are needed. Gallery photos are listed under `gallery` in `invite.ts`.
- **Page text** is in the components of `app/_components/` (e.g. `Sections.tsx` for the verse, dress code, transportation, RSVP and footer; `Couple.tsx`; `Countdown.tsx`; `Events.tsx`). Event cards, names and dates are filled in from `invite.ts`.
- **Music** is a YouTube video: set `youtube` in `invite.ts` (it is currently the original template's track). Use `""` for no music. A round button at the top right mutes / plays it.
- **Dress code, Transportation and "Looking forward to seeing you"** are editable in `invite.ts` (`dressCode`, `transport`, `lookingForward` — the 8 names, each with an optional `relation`). To show an "RSVP on WhatsApp" button under those names, set `rsvpWhatsApp` to a number (digits, with country code); leave it empty for no button. Empty a list to hide that section.
- **Scratch card:** the couple's names sit under gold foil in the hero; guests scratch to reveal them (or tap "Reveal instantly"). Until then nothing else is shown, so they can't scroll ahead.
- **Gallery:** list your photos (file names in `public/wedding-en/images/gallery/`, plus optional captions) under `gallery` in `invite.ts`. It is a swipeable carousel; tapping a photo opens it full screen.
- The template's guestbook was removed: it loaded another couple's messages from GitHub.
- **Credits:** the template asks that its credits be kept: Invitation template "The Wedding" by NgodingSolusi / NikahDigital (open source, link above); base template FREE HTML5 by FREEHTML5.CO; artwork and icons from Freepik and Flaticon. Please leave this note.

## Personal links

Add `?guest=Name` to the link and the envelope greets that person: `/?guest=Ahmed%20Family`.

Add `&events=` to invite someone to only some events, using the event `id`s from `invite.ts` separated by commas: `/?guest=Muneeb&events=mehndi` or `/?guest=Ahmed%20Family&events=barat,walima`. That guest sees only those event cards; the countdown, footer date and calendar download follow their first event. Without `events` (or with no id that matches) every event is shown. A guest who edits the link can change what they see, so this is a convenience, not a lock.

## Link preview

When the link is pasted into WhatsApp it shows a generated "You're Invited" card (`app/lib/og.tsx`). It deliberately does not show the names, so the scratch card stays a surprise.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

To open the dev server on a phone, use the **Network** address `next dev` prints (for example `http://192.168.1.20:3000`) with the phone on the same Wi-Fi. `next.config.ts` already allows local-network addresses for this.

## Put it online

The simplest route is [Vercel](https://vercel.com): push the project to GitHub, import it there, and you get a public link. If you use another host or a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://our-wedding.com`) so link previews find their image.
