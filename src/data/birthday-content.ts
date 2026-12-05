export interface AppreciationCardItem {
  id: string;
  title: string;
  message: string;
  motif: "flower" | "sparkle" | "sun" | "star" | "butterfly" | "heart";
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface BirthdayContent {
  recipientName: string;
  siteTitle: string;
  siteDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    giftShortcutLabel: string;
    scrollCue: string;
  };
  celebration: {
    eyebrow: string;
    title: string;
    subtitle: string;
    wishButtonLabel: string;
    wishReplayLabel: string;
    wishGrantedMessage: string;
  };
  appreciation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    flipHint: string;
    cards: AppreciationCardItem[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  gift: {
    eyebrow: string;
    title: string;
    promptLine: string;
    openButtonLabel: string;
    replayButtonLabel: string;
    surpriseTitle: string;
    surpriseMessage: string;
  };
  letter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openButtonLabel: string;
    revealAllLabel: string;
    closeButtonLabel: string;
    salutation: string;
    paragraphs: string[];
    signature: string;
  };
  final: {
    eyebrow: string;
    leadLine: string;
    title: string;
    replayButtonLabel: string;
    footerNote: string;
  };
  music: {
    playLabel: string;
    pauseLabel: string;
    audioSrc?: string;
  };
}

export const birthdayContent: BirthdayContent = {
  recipientName: "Palak",
  siteTitle: "A Little World of Magic — For Palak",
  siteDescription:
    "A dreamy, personalized birthday experience crafted with lavender light, soft wishes, and a little magic for Palak.",
  hero: {
    eyebrow: "A Birthday Keepsake",
    title: "A Little World of Magic",
    subtitle: "Something beautiful is waiting for you, Palak.",
    ctaLabel: "Discover Your Surprise",
    giftShortcutLabel: "Jump to your birthday gift",
    scrollCue: "Scroll gently",
  },
  celebration: {
    eyebrow: "Let the celebration begin",
    title: "Happy Birthday, Palak!",
    subtitle: "Today is all about you.",
    wishButtonLabel: "Make a Wish",
    wishReplayLabel: "Make Another Wish",
    wishGrantedMessage:
      "Your wish has been sent up to the stars. May this year shine softly and brightly for you.",
  },
  appreciation: {
    eyebrow: "Six little reminders",
    title: "Reasons You Shine",
    subtitle: "Tap or select any card to uncover a quiet note written for you.",
    flipHint: "Tap to turn",
    cards: [
      {
        id: "kindness",
        title: "Your Kindness",
        message:
          "You bring a gentle warmth into every space you enter, making the people around you feel genuinely cared for.",
        motif: "flower",
      },
      {
        id: "energy",
        title: "Your Beautiful Energy",
        message:
          "There is a calm, luminous grace in the way you carry yourself that lifts the mood of an entire day.",
        motif: "sparkle",
      },
      {
        id: "smile",
        title: "Your Smile",
        message:
          "Bright, effortless, and reassuring—your smile has a quiet way of turning ordinary moments into happy ones.",
        motif: "sun",
      },
      {
        id: "uniqueness",
        title: "Your Uniqueness",
        message:
          "Your perspective, your style, and the little details that make you who you are cannot be replicated.",
        motif: "star",
      },
      {
        id: "positivity",
        title: "Your Positivity",
        message:
          "You look for the silver lining with quiet strength, bringing hope and lightness wherever you go.",
        motif: "butterfly",
      },
      {
        id: "friendship",
        title: "Your Friendship",
        message:
          "Being in your corner feels steady, thoughtful, and rare—a true gift worth celebrating today and always.",
        motif: "heart",
      },
    ],
  },
  gallery: {
    eyebrow: "Dreamy Details",
    title: "A Curated Pastel Gallery",
    subtitle:
      "Soft blooms, silver moonlight, and delicate keepsakes gathered in your palette. Select any piece to view closer.",
    items: [
      {
        id: "lavender-blooms",
        src: "/images/gallery/lavender-blooms.webp",
        alt: "Delicate pastel lavender and blush pink blossoms floating amidst soft silver light",
        caption: "Velvet Lavender Blooms",
        width: 800,
        height: 1000,
      },
      {
        id: "pearl-butterflies",
        src: "/images/gallery/pearl-butterflies.webp",
        alt: "Iridescent pearl-winged butterflies drifting across a dreamy lilac sky",
        caption: "Iridescent Flight",
        width: 800,
        height: 1000,
      },
      {
        id: "crescent-clouds",
        src: "/images/gallery/crescent-clouds.webp",
        alt: "Silver crescent moon nestled in soft cotton-candy lavender and pink clouds with tiny stars",
        caption: "Moonlit Cloudscape",
        width: 800,
        height: 1000,
      },
      {
        id: "satin-ribbons",
        src: "/images/gallery/satin-ribbons.webp",
        alt: "Flowing pastel lavender silk ribbons intertwined with luminous pearls and silver sparkles",
        caption: "Silk & Pearls",
        width: 800,
        height: 1000,
      },
      {
        id: "starlight-bouquet",
        src: "/images/gallery/starlight-bouquet.webp",
        alt: "Pastel pink peonies and lavender sprigs wrapped in translucent pearlescent paper",
        caption: "Starlight Bouquet",
        width: 800,
        height: 1000,
      },
      {
        id: "birthday-keepsake",
        src: "/images/gallery/birthday-keepsake.webp",
        alt: "Pastel frosted celebration centerpiece adorned with delicate pearl beads and soft glowing candles",
        caption: "Sweetest Celebration",
        width: 800,
        height: 1000,
      },
    ],
  },
  gift: {
    eyebrow: "The Signature Surprise",
    title: "Your Birthday Gift",
    promptLine: "A little surprise just for you",
    openButtonLabel: "Open Your Gift",
    replayButtonLabel: "Replay Surprise",
    surpriseTitle: "For You, Palak",
    surpriseMessage:
      "Surprise, Palak! You deserve all the happiness and beautiful moments this world has to offer. Keep shining!",
  },
  letter: {
    eyebrow: "Sealed with Care",
    title: "A Letter for You",
    subtitle: "Open the envelope to read a birthday note crafted for your new year.",
    openButtonLabel: "Read Your Letter",
    revealAllLabel: "Reveal Full Letter",
    closeButtonLabel: "Fold Letter",
    salutation: "Dear Palak,",
    paragraphs: [
      "Wishing you a very Happy Birthday!",
      "May this new chapter of your life be filled with happiness, exciting opportunities, unforgettable memories and countless reasons to smile.",
      "Keep being the amazing person you are. Have the most beautiful birthday!",
    ],
    signature: "With warmth & magic ♥",
  },
  final: {
    eyebrow: "Until the next wish",
    leadLine: "And that’s a little piece of magic for you.",
    title: "Happy Birthday Once Again, Palak!",
    replayButtonLabel: "Replay Experience",
    footerNote: "A Little World of Magic — Made with care for Palak",
  },
  music: {
    playLabel: "Play gentle music",
    pauseLabel: "Pause music",
    audioSrc: "",
  },
};
