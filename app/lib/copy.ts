import type { Pair } from "./invite";

/** All visible text, in both languages. The "mix" page shows both. */
export const copy = {
  // ── Envelope
  envKicker: { en: "A Wedding Invitation", ur: "شادی کا دعوت نامہ" },
  tapToOpen: { en: "Tap to open", ur: "کھولنے کے لیے ٹیپ کریں" },
  openLabel: { en: "Open the invitation", ur: "دعوت نامہ کھولیں" },
  cardYoureInvited: { en: "You are invited", ur: "آپ مدعو ہیں" },

  // ── Hero
  bismillahAr: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  bismillahMeaning: {
    en: "In the name of Allah, the Most Gracious, the Most Merciful",
    ur: "شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے",
  },
  heroIntro: {
    en: "By the grace of Allah, two hearts become one. Scratch to discover the lucky couple.",
    ur: "اللہ کے فضل سے دو دل ایک ہو رہے ہیں۔ کھرچ کر جانیے، یہ خوش نصیب جوڑا کون ہے؟",
  },
  scratchHint: { en: "Scratch here", ur: "یہاں کھرچیں" },
  scratchSkip: { en: "Reveal instantly", ur: "فوراً دکھائیں" },
  mashaAllah: "مَا شَاءَ ٱللَّٰه",
  afterReveal: {
    en: "joyfully invite you to share in the happiness of their wedding",
    ur: "آپ کو اپنی شادی کی خوشیوں میں شریک ہونے کی دعوت دیتے ہیں",
  },
  scrollCue: { en: "Scroll", ur: "نیچے دیکھیں" },
  and: { en: "&", ur: "اور" },

  // ── Blessing
  blessingKicker: {
    en: "A blessing for the couple",
    ur: "نئے جوڑے کے لیے دعا",
  },
  blessingAr: "بَارَكَ ٱللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  blessingTranslit:
    "Bārakallāhu lakumā wa bāraka ʿalaykumā wa jamaʿa baynakumā fī khayr",
  blessingMeaning: {
    en: "May Allah bless you both, shower His blessings upon you, and unite you in goodness.",
    ur: "اللہ آپ دونوں کو برکت دے، آپ پر برکتیں نازل فرمائے اور آپ دونوں کو خیر کے ساتھ ایک ساتھ رکھے۔",
  },

  // ── Countdown
  countKicker: { en: "Counting down", ur: "الٹی گنتی" },
  countTitle: {
    en: "Until the big day",
    ur: "خوشی کی گھڑی میں باقی وقت",
  },
  days: { en: "Days", ur: "دن" },
  hours: { en: "Hours", ur: "گھنٹے" },
  minutes: { en: "Minutes", ur: "منٹ" },
  seconds: { en: "Seconds", ur: "سیکنڈ" },
  countDone: {
    en: "Alhamdulillah, the day is here!",
    ur: "الحمدللہ، وہ دن آ گیا!",
  },
  addCalendar: { en: "Add to calendar", ur: "کیلنڈر میں شامل کریں" },
  googleCalendar: { en: "Google Calendar", ur: "گوگل کیلنڈر" },

  // ── Events
  eventsKicker: { en: "The celebrations", ur: "تقریبات" },
  eventsTitle: { en: "Join us for", ur: "شرکت کیجیے" },

  // ── Venue
  venueKicker: { en: "The venue", ur: "مقامِ تقریب" },
  openMap: { en: "Open in Maps", ur: "نقشے میں کھولیں" },
  directions: { en: "Get directions", ur: "راستہ دیکھیں" },

  // ── Closing
  closingAr: "جَزَاكُمُ ٱللَّهُ خَيْرًا",
  closingText: {
    en: "Your presence will complete our joy. Please remember us in your duas.",
    ur: "آپ کی تشریف آوری ہماری خوشیوں کو مکمل کر دے گی۔ ہمیں اپنی دعاؤں میں یاد رکھیے گا۔",
  },
  withLove: { en: "With love & duas", ur: "محبتوں اور دعاؤں کے ساتھ" },

  // ── Bottom dock (screen-reader labels)
  navHome: { en: "Top", ur: "شروع" },
  navBlessing: { en: "Blessing", ur: "دعا" },
  navCountdown: { en: "Countdown", ur: "الٹی گنتی" },
  navEvents: { en: "Events", ur: "تقریبات" },
  navVenue: { en: "Venue", ur: "مقام" },

  // ── Music
  musicOn: { en: "Turn music off", ur: "موسیقی بند کریں" },
  musicOff: { en: "Turn music on", ur: "موسیقی چلائیں" },
} satisfies Record<string, Pair | string>;
