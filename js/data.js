/**
 * Centralized portfolio data & configuration for ANANT (ANANT_ae).
 * Update portfolioSlots, contactConfig, or youtubeConfig when adding new media or API keys.
 */
window.ANANT_DATA = {
  roles: [
    "Video Editor",
    "Motion Graphics Artist",
    "Visual Storyteller",
    "Creative Editor"
  ],

  services: [
    {
      title: "Video Editing",
      iconKey: "videoEditing",
      tag: "NARRATIVE & PACING",
      description:
        "Precision timeline assembly, rhythmic cutting, and seamless audio-visual flow tailored to hold attention from frame one."
    },
    {
      title: "Motion Graphics",
      iconKey: "motionGraphics",
      tag: "KINETIC DESIGN",
      description:
        "Custom typography animations, sleek HUD elements, lower thirds, and dynamic transitions engineered in After Effects."
    },
    {
      title: "Cinematic Editing",
      iconKey: "cinematicEditing",
      tag: "ATMOSPHERIC CUTS",
      description:
        "Mood-driven trailers, music-synced sequences, and widescreen storytelling with deliberate tension and emotional arc."
    },
    {
      title: "Visual Effects",
      iconKey: "visualEffects",
      tag: "VFX & COMPOSITING",
      description:
        "Clean rotoscoping, camera tracking, lighting integration, and stylized visual enhancements that blend naturally into the shot."
    },
    {
      title: "Color Grading",
      iconKey: "colorGrading",
      tag: "LOOK DEVELOPMENT",
      description:
        "Film-inspired tone mapping, shot matching, and stylized color palettes crafted inside DaVinci Resolve for a unified aesthetic."
    },
    {
      title: "YouTube Content Editing",
      iconKey: "youtubeEditing",
      tag: "CREATOR RETENTION",
      description:
        "High-impact hooks, engaging pacing, sound design layering, and visual callouts built for long-form YouTube and Shorts."
    }
  ],

  /**
   * Video showcase items for ANANT's Selected Creations gallery.
   * To attach a real video: set `videoType` to "youtube" (with `videoSrc` = YouTube video ID)
   * or "mp4" (with `videoSrc` = "./assets/videos/your-edit.mp4"), and set `isPlaceholder: false`.
   */
  portfolioSlots: [
    {
      id: "cinematic-sequence",
      title: "Cinematic Sequence",
      category: "Cinematic Edits",
      contactCategory: "Cinematic Edit",
      aspect: "2.39:1 • 24 FPS",
      thumbnail: "./assets/images/project-slot-01.svg",
      description:
        "Atmospheric widescreen storytelling cut with deliberate tension, dynamic sound layering, and film-emulated color grading.",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      isPlaceholder: true,
      videoType: "placeholder",
      videoSrc: ""
    },
    {
      id: "motion-graphics-reel",
      title: "Motion Graphics Reel",
      category: "Motion Graphics",
      contactCategory: "Motion Graphics",
      aspect: "16:9 • 60 FPS",
      thumbnail: "./assets/images/project-slot-02.svg",
      description:
        "Kinetic typography, custom brand title systems, and smooth easing transitions engineered inside Adobe After Effects.",
      tools: ["After Effects", "Illustrator"],
      isPlaceholder: true,
      videoType: "placeholder",
      videoSrc: ""
    },
    {
      id: "vfx-compositing",
      title: "VFX Compositing Breakdown",
      category: "Visual Effects",
      contactCategory: "Visual Effects",
      aspect: "16:9 • 24 FPS",
      thumbnail: "./assets/images/project-slot-03.svg",
      description:
        "Clean 3D camera tracking, rotoscoping, atmospheric glow compositing, and seamless visual effects integration.",
      tools: ["After Effects", "Photoshop"],
      isPlaceholder: true,
      videoType: "placeholder",
      videoSrc: ""
    },
    {
      id: "youtube-long-form",
      title: "Long-Form YouTube Cut",
      category: "YouTube Edits",
      contactCategory: "YouTube Content Editing",
      aspect: "16:9 • 60 FPS",
      thumbnail: "./assets/images/project-slot-04.svg",
      description:
        "Retention-driven pacing, strong opening hooks, multi-track SFX, and clean motion callouts tailored for YouTube creators.",
      tools: ["Premiere Pro", "After Effects"],
      isPlaceholder: true,
      videoType: "placeholder",
      videoSrc: ""
    },
    {
      id: "short-form-vertical",
      title: "Short-Form Vertical Edit",
      category: "Shorts & Reels",
      contactCategory: "Shorts & Reels",
      aspect: "9:16 • 60 FPS",
      thumbnail: "./assets/images/project-slot-05.svg",
      description:
        "High-impact vertical edits with beat-synced speed ramps, crisp kinetic captions, and punchy transitions for Reels & Shorts.",
      tools: ["After Effects", "Premiere Pro"],
      isPlaceholder: true,
      videoType: "placeholder",
      videoSrc: ""
    },
    {
      id: "color-grading-lookdev",
      title: "Color Grading & Look Dev",
      category: "Cinematic Edits",
      contactCategory: "Color Grading",
      aspect: "2.39:1 • 24 FPS",
      thumbnail: "./assets/images/project-slot-06.svg",
      description:
        "Balanced exposure, natural skin tones, shot matching, and custom film-inspired node trees inside DaVinci Resolve.",
      tools: ["DaVinci Resolve", "Premiere Pro"],
      isPlaceholder: true,
      videoType: "placeholder",
      videoSrc: ""
    }
  ],

  /**
   * Core software stack — strictly creative video/design tools used by ANANT.
   * Uses workflow role tags and animated pulse bars rather than arbitrary percentages.
   */
  tools: [
    {
      name: "Adobe After Effects",
      shortCode: "Ae",
      iconKey: "afterEffects",
      role: "Motion Graphics & VFX Compositing",
      focus: "Keyframes • Expressions • 3D Camera • Effects",
      accent: "#9999FF",
      cadence: [4, 7, 5, 9, 6, 8, 5, 7]
    },
    {
      name: "Adobe Premiere Pro",
      shortCode: "Pr",
      iconKey: "premierePro",
      role: "Primary NLE & Narrative Assembly",
      focus: "Pacing • Multi-Track Audio • Transitions • Cuts",
      accent: "#9999FF",
      cadence: [6, 5, 8, 7, 9, 6, 8, 5]
    },
    {
      name: "Adobe Photoshop",
      shortCode: "Ps",
      iconKey: "photoshop",
      role: "Thumbnails, Matte Prep & Retouching",
      focus: "Layer Prep • Masking • Title Art • Compositing",
      accent: "#31A8FF",
      cadence: [5, 8, 4, 7, 6, 9, 5, 6]
    },
    {
      name: "Adobe Illustrator",
      shortCode: "Ai",
      iconKey: "illustrator",
      role: "Vector Graphics & Brand Elements",
      focus: "Clean Vectors • Icons • Motion-Ready Paths",
      accent: "#FF9A00",
      cadence: [7, 4, 6, 8, 5, 7, 9, 4]
    },
    {
      name: "DaVinci Resolve",
      shortCode: "DR",
      iconKey: "davinciResolve",
      role: "Color Grading & Finishing Pipeline",
      focus: "Node Trees • Skin Tones • Film Look • Mastering",
      accent: "#3B82F6",
      cadence: [5, 7, 9, 6, 8, 5, 7, 8]
    }
  ],

  processSteps: [
    {
      step: "01",
      title: "Understanding the Vision",
      iconKey: "vision",
      description:
        "Aligning on tone, target audience, music feel, pacing references, and the core emotion the final cut needs to evoke."
    },
    {
      step: "02",
      title: "Planning & Storyboarding",
      iconKey: "storyboard",
      description:
        "Structuring the narrative arc, selecting the strongest takes, mapping beat markers, and planning motion moments."
    },
    {
      step: "03",
      title: "Editing & Composition",
      iconKey: "composition",
      description:
        "Crafting tight assembly cuts, refining rhythm, layering sound design, and locking the visual flow of the sequence."
    },
    {
      step: "04",
      title: "Motion Graphics & Effects",
      iconKey: "effects",
      description:
        "Enhancing scenes with custom After Effects typography, speed ramps, transitions, tracking, and visual polish."
    },
    {
      step: "05",
      title: "Final Color & Delivery",
      iconKey: "delivery",
      description:
        "Balancing exposure, sculpting cinematic color grades in DaVinci Resolve, mastering audio, and exporting crisp masters."
    }
  ],

  youtubeConfig: {
    handle: "@ANANT_ae",
    channelUrl: "https://www.youtube.com/@ANANT_ae",
    channelId: "UCx5v8KZU3mxNJyWuJzSRAlA",
    // Optional: Add a YouTube Data API v3 key to fetch uploads when you want live API integration.
    apiKey: "",
    // Optional: Add your chosen YouTube video objects here:
    // { id: "YOUR_VIDEO_ID", title: "Your Edit Title", published: "YYYY-MM-DD" }
    featuredVideos: [],
    // Clean channel showcase cards displayed when featuredVideos is empty
    placeholderSlots: [
      {
        slotLabel: "CINEMATIC EDITS",
        title: "Atmospheric & Story-Driven Cuts",
        description: "Widescreen pacing, moody color grades, and sound-led storytelling.",
        thumbnail: "./assets/images/project-slot-01.svg"
      },
      {
        slotLabel: "MOTION DESIGN",
        title: "After Effects Visual Systems",
        description: "Kinetic typography, seamless transitions, and custom visual effects.",
        thumbnail: "./assets/images/project-slot-02.svg"
      },
      {
        slotLabel: "SHORT-FORM REELS",
        title: "High-Retention Vertical Edits",
        description: "Beat-synced cuts engineered for YouTube Shorts and Reels.",
        thumbnail: "./assets/images/project-slot-05.svg"
      }
    ]
  },

  contactConfig: {
    businessEmail: "anantxae@gmail.com",
    // Live FormSubmit AJAX endpoint routed directly to ANANT's business email.
    // On the very first submission from a live domain, FormSubmit sends a one-time confirmation link to anantxae@gmail.com.
    formEndpoint: "https://formsubmit.co/ajax/anantxae@gmail.com",
    // Optional alternative: Web3Forms access key (uses https://api.web3forms.com/submit)
    web3FormsAccessKey: "",
    // Direct mailto fallback used automatically when running via file:// or if AJAX delivery is blocked
    fallbackEmail: "anantxae@gmail.com"
  }
};
