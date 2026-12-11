# Wedding invitation

An interactive invitation: tap the envelope, scratch the gold foil to reveal the couple, then scroll through the blessing, countdown, events and venue.

Three language versions share one design:

| Link     | Language                       |
| -------- | ------------------------------ |
| `/ur`    | Pure Urdu                      |
| `/en`    | Pure English (a clone of an open-source wedding template — see below) |
| `/mix`   | English with Urdu beneath it   |
| `/`      | Lets a visitor pick a language |

## Change the details

Everything lives in **`app/lib/invite.ts`**: names, venue, events (dates and times), and optional music files. Anything marked `TODO` is a placeholder to replace before sharing. The wording for `/ur` and `/mix` is in `app/lib/copy.ts`.

## The English page (`/en`)

`/en` is a React + Tailwind port of the open-source template [The Wedding of Rehan & Maulidan](https://github.com/NgodingSolusi/the-wedding-of-rehan-maulidan) (translated to English), with our envelope-opening animation as its cover. It is plain Next.js: `app/en/page.tsx` assembles the sections in `app/en/_components/`, styled with Tailwind classes (colours, fonts and keyframes live in `app/globals.css`; fonts in `app/en/fonts.ts`). It reads your names, events, venue, parents' names, music and the countdown date from `app/lib/invite.ts`, so one edit updates every language.

- **Replace the pictures** by overwriting these files in `public/wedding-en/images/` (same file names, any photos you like):
  `couple/hero-couple.png` (the illustration at the top — currently the picture you supplied), `couple/groom.jpg`, `couple/bride.jpg` (square), `couple/logo-circle.png` (footer), and the gallery photos (list their file names under `gallery` in `invite.ts`).
- **Page text** is in the components of `app/en/_components/` (e.g. `Sections.tsx` for the verse, dress code, transportation, RSVP and footer; `Couple.tsx`; `Countdown.tsx`; `Events.tsx`). Event cards, names and dates are filled in from `invite.ts`.
- **Music** is a YouTube video: set `youtube` in `invite.ts` (it is currently the original template's track). Use `""` for no music. A round button at the top right mutes / plays it.
- **Dress code, Transportation and "Looking forward to seeing you"** are editable in `invite.ts` (`dressCode`, `transport`, `lookingForward` — the 8 names, each with an optional `relation`). To show an "RSVP on WhatsApp" button under those names, set `rsvpWhatsApp` to a number (digits, with country code); leave it empty for no button. Empty a list to hide that section.
- **Scratch card:** the couple's names sit under gold foil in the hero; guests scratch to reveal them (or tap "Reveal instantly"). Until then nothing else is shown, so they can't scroll ahead.
- **Gallery:** list your photos (file names in `public/wedding-en/images/gallery/`, plus optional captions) under `gallery` in `invite.ts`. It is a swipeable carousel; tapping a photo opens it full screen.
- The template's guestbook was removed: it loaded another couple's messages from GitHub.
- **Credits:** the template asks that its credits be kept: Invitation template "The Wedding" by NgodingSolusi / NikahDigital (open source, link above); base template FREE HTML5 by FREEHTML5.CO; artwork and icons from Freepik and Flaticon. Please leave this note.

## Personal links

Add `?guest=Name` to any link and the envelope greets that person: `/mix?guest=Ahmed%20Family`.

Open **`/links`** on the running site to paste a list of names and get a link (and a ready-made WhatsApp message) for each one.

## Music

With no setup, a soft ambient sound is generated in the browser (an Islamic maqam flavour on `/ur`). To use a real track, put an `.mp3` in `public/audio/` and point to it in `invite.ts`, e.g. `ur: "/audio/nasheed.mp3"`. Use something you have the rights to.

Music starts on the first tap (browsers require that) and the speaker button in the bottom bar mutes it.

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
