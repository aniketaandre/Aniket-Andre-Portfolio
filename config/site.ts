// =====================================================================
//  EDIT YOUR LINKTREE HERE
//  Change the values below and save — the page updates automatically.
// =====================================================================

export type SocialLink = {
  /** Platform name — used for the tooltip and aria-label */
  name: string;
  /** Full URL to your profile */
  url: string;
  /** Inline SVG path data (24x24 viewBox). Leave as-is for brand icons. */
  icon: string;
};

export type MainLink = {
  /** Button title */
  title: string;
  /** Short subtitle shown under the title */
  subtitle?: string;
  /** Full URL the button opens */
  url: string;
};

export type ContactInfo = {
  // Your email — NOTE: add the full address with @domain for the mailto
  // link and the feedback form to actually deliver.
  email: string;
  // Optional secondary email / handle shown alongside
  emailDisplay?: string;
  // Phone numbers (E.164 with +91 works best for tel: links)
  phones: { display: string; tel: string }[];
};

export const site = {
  // ---- Profile -------------------------------------------------------
  name: "ANIKET ANDRE",
  bio: "A Creator. Who is Developer-Thinker-Reader.",
  // Profile image: a file in /public — currently using your uploaded photo.
  avatar: "/avatar.png",

  // ---- Main link buttons --------------------------------------------
  links: [
    {
      title: "My Portfolio",
      subtitle: "My work & projects",
      url: "https://github.com/aniketaandre",
    },
    {
      title: "My Blogs",
      subtitle: "Notes & writings",
      // TODO: replace with your real blog URL when you have one
      url: "https://yourblog.com",
    },
    {
      title: "Contribution",
      subtitle: "Open source work",
      url: "https://github.com/aniketaandre",
    },
  ] as MainLink[],

  // ---- Social icon row (small circular icons) -----------------------
  // YouTube removed per your request.
  socials: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/aniketaandre/",
      icon: "M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s0-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5 0-4.74.07-.9.04-1.38.19-1.7.32-.43.16-.74.36-1.06.68-.32.32-.52.63-.68 1.06-.13.32-.28.8-.32 1.7C3.43 8.5 3.42 8.85 3.42 12s0 3.5.07 4.74c.04.9.19 1.38.32 1.7.16.43.36.74.68 1.06.32.32.63.52 1.06.68.32.13.8.28 1.7.32 1.24.07 1.59.07 4.74.07s3.5 0 4.74-.07c.9-.04 1.38-.19 1.7-.32.43-.16.74-.36 1.06-.68.32-.32.52-.63.68-1.06.13-.32.28-.8.32-1.7.07-1.24.07-1.59.07-4.74s0-3.5-.07-4.74c-.04-.9-.19-1.38-.32-1.7a2.85 2.85 0 0 0-.68-1.06 2.85 2.85 0 0 0-1.06-.68c-.32-.13-.8-.28-1.7-.32C15.5 4 15.15 4 12 4Zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 1.8A3.14 3.14 0 1 0 15.14 12 3.14 3.14 0 0 0 12 8.86Zm5.14-.9a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z",
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/aniketaandre",
      icon: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.81-5.96 6.81H1.69l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 18h1.83L7.01 4.13H5.05L17.08 20.25Z",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/aniketandre/",
      icon: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
    },
    {
      name: "GitHub",
      url: "https://github.com/aniketaandre",
      icon: "M12 .5A11.5 11.5 0 0 0 .5 12 11.5 11.5 0 0 0 8.4 22.91c.59.11.81-.26.81-.57v-2c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22v3.29c0 .31.22.69.82.57A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z",
    },
  ] as SocialLink[],

  // ---- Contact (shown on the Contact section) -----------------------
  contact: {
    email: "aniketaandre",
    emailDisplay: "aniketaandre",
    phones: [
      { display: "+91 90820 41916", tel: "+919082041916" },
      { display: "+91 74002 56279", tel: "+917400256279" },
    ],
  } as ContactInfo,

  // ---- About section (the third nav tab) ----------------------------
  // Narrative + focus cards. Edit freely.
  about: {
    paragraphs: [
      "I'm ANIKET ANDRE — a creator who builds, thinks, and reads, often all at once.",
      "As a developer I turn ideas into working software, care about clean code, and ship things people actually use.",
      "As a thinker I like to sit with a problem before jumping to a solution — the conversation between what's possible and what's worth doing is the part I enjoy most.",
      "And as a reader I keep learning. Books, code, and conversations — the work never stops being interesting.",
    ],
    focus: [
      {
        title: "Developer",
        desc: "Building software and shipping things that work.",
        icon: "code",
      },
      {
        title: "Thinker",
        desc: "Asking why before how. Sitting with the problem.",
        icon: "lightbulb",
      },
      {
        title: "Reader",
        desc: "Books, code, and conversations. Always learning.",
        icon: "book",
      },
    ],
  },
};

export type SiteConfig = typeof site;
