// Complete PassQo Event Templates for all 10 Event Categories

export const FEATURE_TOGGLES = [
  { key: "lineup", label: "Artist Lineup", desc: "Headliner & supporting acts" },
  { key: "profiles", label: "Speakers / Hosts", desc: "Speakers, instructors, chefs, or curators" },
  { key: "schedule", label: "Schedule & Agenda", desc: "Time-slotted event timeline" },
  { key: "stages", label: "Stages & Zones", desc: "Multiple stages or venue rooms" },
  { key: "curriculumSyllabus", label: "Curriculum & Syllabus", desc: "Course modules & outcomes" },
  { key: "tastingMenu", label: "Tasting Menu", desc: "Courses, pairings & chef notes" },
  { key: "timedEntrySlots", label: "Timed Entry Slots", desc: "Hourly gallery / exhibition slots" },
  { key: "b2bNetworking", label: "B2B Networking", desc: "Attendee matchmaking & lounges" },
  { key: "merchandisePreorder", label: "Official Merchandise", desc: "Apparel & collectible add-ons" },
  { key: "partnerSponsors", label: "Partners & Sponsors", desc: "Sponsor logos & tiers" },
  { key: "dietaryAndAccessibility", label: "Dietary & Accessibility", desc: "Wheelchair, vegan, allergen info" },
  { key: "donationBasedTickets", label: "Community Donations", desc: "Optional cause & charity support" },
  { key: "thingsToKnow", label: "Things to Know", desc: "Custom entry rules & guidelines" },
];

export const CURATED_SAMPLE_IMAGES = [
  { label: "Festival Stage", url: "/images/figma-sample/goa/goa-hero.png" },
  { label: "Live Performance", url: "/images/figma-sample/goa/performance.png" },
  { label: "Artist Poster", url: "/images/figma-sample/goa/artist-poster.png" },
  { label: "Main Arena", url: "/images/figma-sample/goa/stage-a.png" },
  { label: "Crowd & Lights", url: "/images/figma-sample/goa/gallery-1.png" },
  { label: "Karting / Sport", url: "/images/figma-sample/f9-karting.webp" },
];

export const EVENT_TYPE_TEMPLATES = {
  MUSIC_ENTERTAINMENT: {
    category: "MUSIC_ENTERTAINMENT",
    badge: "Concerts & Festivals",
    tagline: "Lineup, stages, set times, merch & 18+ entry guidelines",
    recommendedFeatures: ["lineup", "schedule", "stages", "merchandisePreorder"],
    defaults: {
      name: "Suncoast Electronic Beat 2026",
      format: "IN_PERSON",
      ageRestriction: "EIGHTEEN_PLUS",
      doors: "Doors open at 5:30 PM",
      venue: "Jio World Garden, BKC",
      city: "Mumbai",
      description:
        "An open-air electronic music experience featuring world-class modular synthesizers, live AV projection mapping, and curated sunset-to-midnight DJ sets.",
      image: "/images/figma-sample/goa/goa-hero.png",
      heroImages: [
        "/images/figma-sample/goa/goa-hero.png",
        "/images/figma-sample/goa/performance.png",
        "/images/figma-sample/goa/gallery-1.png",
      ],
      isBlockchain: true,
      isSellingFast: true,
      headliner: {
        name: "Mira Collective",
        role: "Melodic Techno / Live AV",
        slot: "9:30 PM – 11:30 PM · Main Arena",
        bio: "Critically acclaimed electronic duo performing an exclusive live hardware set.",
        image: "/images/figma-sample/goa/headliner.png",
      },
      supporting: [
        { name: "Kayan & Friends", role: "Indie Electronic", slot: "7:30 PM – 9:00 PM" },
        { name: "Rhea D'Souza", role: "Deep House Opener", slot: "6:00 PM – 7:30 PM" },
      ],
      schedule: [
        { time: "5:30 PM", title: "Gates Open & Sunset Warmup", stage: "Palm Courtyard" },
        { time: "7:30 PM", title: "Kayan & Friends (Live)", stage: "Main Arena" },
        { time: "9:30 PM", title: "Mira Collective Headline Set", stage: "Main Arena" },
      ],
      stages: [
        { name: "Main Arena", capacity: "1,800", vibe: "Headline Live AV & Lasers" },
        { name: "Palm Courtyard", capacity: "450", vibe: "Sunset Vinyl & Lounge" },
      ],
      thingsToKnow: [
        "Valid government photo ID required at turnstiles for 18+ entry",
        "Official RFID wristband required for re-entry",
        "No outside food, glassware, or professional zoom lenses",
      ],
      faqs: [
        { q: "Are tickets transferable?", a: "Yes, PassQo on-chain tickets can be transferred up to 2 hours before doors." },
        { q: "Is parking available at the venue?", a: "Valet and basement parking are available at BKC Gate 3." },
      ],
      tiers: [
        { id: "t1", name: "General Admission (Phase 1)", price: 999, quantity: 350, description: "Full access to Main Arena & Courtyard" },
        { id: "t2", name: "VIP Deck & Backstage Lounge", price: 2499, quantity: 80, description: "Elevated viewing deck, fast-track entry & 2 drink tokens" },
      ],
    },
  },

  BUSINESS: {
    category: "BUSINESS",
    badge: "Summits & Networking",
    tagline: "Keynote speakers, multi-track agenda, B2B matchmaking & sponsors",
    recommendedFeatures: ["profiles", "schedule", "b2bNetworking", "partnerSponsors"],
    defaults: {
      name: "PassQo Founders & AI Product Summit 2026",
      format: "HYBRID",
      ageRestriction: "NONE",
      doors: "Registration & Breakfast from 8:30 AM",
      venue: "HICC Novotel Convention Centre",
      city: "Hyderabad",
      description:
        "Join 800+ founders, product leaders, and investors for a full-day summit on applied AI, fintech infrastructure, and live ticketing ecosystems.",
      image: "/images/figma-sample/goa/stage-a.png",
      heroImages: [
        "/images/figma-sample/goa/stage-a.png",
        "/images/figma-sample/goa/performance.png",
      ],
      isBlockchain: true,
      isSellingFast: false,
      profilesTitle: "Keynote Speakers",
      profiles: [
        { name: "Ananya Rao", role: "VP Product, FinStack", bio: "Scaling real-time payment rails across APAC." },
        { name: "Vikram Sethi", role: "Partner, Horizon Ventures", bio: "Early-stage investor in consumer & SaaS." },
      ],
      schedule: [
        { time: "9:00 AM", title: "Opening Keynote: The Autonomous Product Stack", stage: "Grand Ballroom" },
        { time: "11:30 AM", title: "Fireside Chat: Monetizing Live Experiences", stage: "Hall B" },
        { time: "2:30 PM", title: "Curated B2B Founder-Investor Roundtables", stage: "Executive Lounge" },
      ],
      thingsToKnow: [
        "Corporate GST invoices are emailed automatically on checkout",
        "Includes buffet lunch, specialty coffee bar & HD session recordings",
        "Bring business cards or enable PassQo QR networking badge",
      ],
      faqs: [
        { q: "Are group discounts available?", a: "Teams of 4+ receive an automatic 15% corporate discount." },
      ],
      tiers: [
        { id: "t1", name: "Standard Conference Pass", price: 1999, quantity: 400, description: "All keynotes, lunch & networking app access" },
        { id: "t2", name: "Executive VIP & Speaker Dinner", price: 4999, quantity: 60, description: "Front-row seating + private speaker dinner" },
      ],
    },
  },

  EDUCATION: {
    category: "EDUCATION",
    badge: "Workshops & Bootcamps",
    tagline: "Instructors, structured syllabus, recordings & completion certificate",
    recommendedFeatures: ["profiles", "curriculumSyllabus", "schedule", "dietaryAndAccessibility"],
    defaults: {
      name: "Full-Stack AI Engineering Intensive",
      format: "ONLINE",
      ageRestriction: "NONE",
      doors: "Live stream lobby opens 15 mins prior",
      venue: "PassQo Live Classroom",
      city: "Online",
      description:
        "A hands-on weekend bootcamp covering LLM agents, vector retrieval, production evals, and deployment with live instructor code reviews.",
      image: "/images/figma-sample/goa/gallery-2.png",
      heroImages: ["/images/figma-sample/goa/gallery-2.png"],
      isBlockchain: false,
      isSellingFast: true,
      profilesTitle: "Lead Instructors",
      profiles: [
        { name: "Dr. Kabir Sharma", role: "Principal AI Architect", bio: "10+ years building distributed ML systems." },
      ],
      curriculum: [
        { module: "Module 1", title: "Tool-Calling & Agentic Workflows", duration: "90 mins" },
        { module: "Module 2", title: "RAG Pipelines & Evaluation Harnesses", duration: "120 mins" },
        { module: "Module 3", title: "Deploying & Monitoring in Production", duration: "90 mins" },
      ],
      schedule: [
        { time: "10:00 AM", title: "Live Architecture Walkthrough", stage: "Main Stream" },
        { time: "1:30 PM", title: "Hands-On Lab & Q&A", stage: "Breakout Rooms" },
      ],
      thingsToKnow: [
        "Verifiable Certificate of Completion issued after final project",
        "Lifetime access to HD recordings and starter GitHub repository",
      ],
      faqs: [
        { q: "What prerequisites are needed?", a: "Basic familiarity with JavaScript/TypeScript or Python." },
      ],
      tiers: [
        { id: "t1", name: "Workshop Seat + Recordings", price: 799, quantity: 200, description: "Live interactive access + recordings + certificate" },
      ],
    },
  },

  HEALTH_WELLNESS: {
    category: "HEALTH_WELLNESS",
    badge: "Retreats & Mindfulness",
    tagline: "Facilitators, calm session flow, what to bring & dietary notes",
    recommendedFeatures: ["profiles", "schedule", "dietaryAndAccessibility"],
    defaults: {
      name: "Sunrise Breathwork, Yoga & Sound Bath",
      format: "IN_PERSON",
      ageRestriction: "NONE",
      doors: "Mat setup from 6:30 AM",
      venue: "Cubbon Park Bamboo Grove",
      city: "Bengaluru",
      description:
        "Reconnect with your breath and body in an unhurried morning session combining Vinyasa flow, guided pranayama, and crystal singing bowls.",
      image: "/images/figma-sample/goa/gallery-3.png",
      heroImages: ["/images/figma-sample/goa/gallery-3.png"],
      isBlockchain: false,
      isSellingFast: false,
      profilesTitle: "Wellness Facilitators",
      profiles: [
        { name: "Meera Krishnan", role: "Certified Breathwork & Sound Therapist", bio: "Trained in Rishikesh & Bali." },
      ],
      schedule: [
        { time: "7:00 AM", title: "Grounding Breathwork & Mobility", stage: "Lawn A" },
        { time: "8:00 AM", title: "Crystal Sound Bath & Herbal Tea", stage: "Pavilion" },
      ],
      thingsToKnow: [
        "Please bring your own yoga mat and reusable water bottle",
        "Vegan & gluten-free post-session refreshments included",
      ],
      faqs: [
        { q: "Is it beginner friendly?", a: "Yes, all postures and breathwork levels are gently guided." },
      ],
      tiers: [
        { id: "t1", name: "Morning Pass", price: 499, quantity: 60, description: "Includes herbal tea & healthy breakfast bowl" },
      ],
    },
  },

  FOOD_DRINK: {
    category: "FOOD_DRINK",
    badge: "Tastings & Supper Clubs",
    tagline: "Chefs, curated tasting menu, pairings & dietary accommodations",
    recommendedFeatures: ["profiles", "tastingMenu", "dietaryAndAccessibility"],
    defaults: {
      name: "Coastal Spice & Natural Wine Supper Club",
      format: "IN_PERSON",
      ageRestriction: "TWENTY_ONE_PLUS",
      doors: "Welcome aperitif served at 7:30 PM",
      venue: "The Conservatory Courtyard",
      city: "Goa",
      description:
        "An intimate 6-course coastal tasting menu celebrating heirloom ingredients, wood-fired seafood, and small-batch natural wines.",
      image: "/images/figma-sample/goa/highlight.png",
      heroImages: ["/images/figma-sample/goa/highlight.png"],
      isBlockchain: false,
      isSellingFast: true,
      profilesTitle: "Chefs & Sommeliers",
      profiles: [
        { name: "Chef Rohan Fernandes", role: "Executive Chef", bio: "Modern Konkan & Goan coastal gastronomy." },
      ],
      tastingMenu: [
        { course: "Course 1", title: "Charred Kokum & Raw Mango Tartlet", pairing: "Sparkling Pet-Nat" },
        { course: "Course 2", title: "Wood-Fired Snapper in Banana Leaf", pairing: "Coastal Chenin Blanc" },
        { course: "Course 3", title: "Smoked Jaggery & Coconut Gelato", pairing: "Aged Feni Digestif" },
      ],
      schedule: [
        { time: "7:30 PM", title: "Aperitif & Canapés", stage: "Courtyard" },
        { time: "8:15 PM", title: "6-Course Seated Dinner", stage: "Long Table" },
      ],
      thingsToKnow: [
        "21+ only for wine pairing menu; zero-proof botanical pairings available",
        "Vegetarian and nut-free menus available with 24h prior notice",
      ],
      faqs: [],
      tiers: [
        { id: "t1", name: "6-Course Tasting Menu", price: 2800, quantity: 36, description: "Includes zero-proof botanical pairings" },
        { id: "t2", name: "Tasting + Sommelier Wine Pairing", price: 4200, quantity: 24, description: "6-course dinner + 5 curated wine pours" },
      ],
    },
  },

  SPORTS: {
    category: "SPORTS",
    badge: "Matches & Motorsport",
    tagline: "Fixtures, stadium/track zones, safety gear & merch",
    recommendedFeatures: ["schedule", "stages", "merchandisePreorder"],
    defaults: {
      name: "PassQo Night Karting Grand Prix",
      format: "IN_PERSON",
      ageRestriction: "EIGHTEEN_PLUS",
      doors: "Driver briefing at 6:00 PM",
      venue: "F9 Karting International Circuit",
      city: "Gurugram",
      description:
        "Floodlit endurance & sprint karting championship with live timing telemetry, pit-lane hospitality, and podium trophies.",
      image: "/images/figma-sample/f9-karting.webp",
      heroImages: ["/images/figma-sample/f9-karting.webp"],
      isBlockchain: true,
      isSellingFast: true,
      schedule: [
        { time: "6:00 PM", title: "Safety Briefing & Helmet Fitment", stage: "Pit Lane" },
        { time: "6:45 PM", title: "Qualifying Heats (10 Laps)", stage: "Main Track" },
        { time: "8:30 PM", title: "Grand Final & Podium Ceremony", stage: "Main Track" },
      ],
      stages: [
        { name: "Main Floodlit Circuit", capacity: "1,200m", vibe: "High-speed chicane & hairpin turns" },
      ],
      thingsToKnow: [
        "Closed-toe shoes mandatory; helmets & race suits provided",
        "Spectator grandstand entry is free for ticketed driver guests",
      ],
      faqs: [],
      tiers: [
        { id: "t1", name: "Sprint Driver Entry", price: 1499, quantity: 40, description: "Qualifying + 15-lap heat + live lap telemetry" },
        { id: "t2", name: "Spectator Paddock Pass", price: 299, quantity: 150, description: "Trackside viewing + pit-lane access" },
      ],
    },
  },

  VIRTUAL: {
    category: "VIRTUAL",
    badge: "Livestreams & Global",
    tagline: "HD stream access, speaker lineup, agenda & live Q&A",
    recommendedFeatures: ["profiles", "schedule", "curriculumSyllabus"],
    defaults: {
      name: "Global Design Systems & Motion Live",
      format: "ONLINE",
      ageRestriction: "NONE",
      doors: "Stream room opens 15 minutes early",
      venue: "PassQo HD Stage",
      city: "Online",
      description:
        "A global virtual conference exploring tactile micro-interactions, Framer Motion physics, and scalable multi-brand design tokens.",
      image: "/images/figma-sample/goa/stage-b.png",
      heroImages: ["/images/figma-sample/goa/stage-b.png"],
      isBlockchain: false,
      isSellingFast: false,
      profilesTitle: "Featured Speakers",
      profiles: [
        { name: "Elena Rostova", role: "Staff Design Engineer", bio: "Author of Motion Primitives for the Web." },
      ],
      schedule: [
        { time: "5:00 PM", title: "Designing with Spring Physics", stage: "Stream A" },
        { time: "6:15 PM", title: "Live Token Architecture Audit", stage: "Stream A" },
      ],
      thingsToKnow: [
        "Unique stream link unlocked in My Passes immediately after booking",
        "Full 4K replay available for 90 days",
      ],
      faqs: [],
      tiers: [
        { id: "t1", name: "Free Community Pass", price: 0, quantity: 1000, description: "Live stream + Q&A chat" },
        { id: "t2", name: "Pro Pass + Figma Kit", price: 499, quantity: 300, description: "Live stream + 4K replay + Figma token kit" },
      ],
    },
  },

  EXHIBITIONS: {
    category: "EXHIBITIONS",
    badge: "Galleries & Immersive",
    tagline: "Curators, timed entry slots & gallery accessibility guidelines",
    recommendedFeatures: ["profiles", "timedEntrySlots", "dietaryAndAccessibility"],
    defaults: {
      name: "Light & Echoes: Immersive Digital Art",
      format: "IN_PERSON",
      ageRestriction: "NONE",
      doors: "Timed entry every 45 minutes",
      venue: "Kala Ghoda Contemporary Space",
      city: "Mumbai",
      description:
        "Walk through 12,000 sq ft of reactive projection rooms, spatial audio sculptures, and kinetic light installations.",
      image: "/images/figma-sample/goa/artist-poster.png",
      heroImages: ["/images/figma-sample/goa/artist-poster.png", "/images/figma-sample/goa/gallery-1.png"],
      isBlockchain: false,
      isSellingFast: false,
      profilesTitle: "Curators & Artists",
      profiles: [
        { name: "Studio Prismatic", role: "Lead Installation Collective", bio: "Interactive projection & spatial acoustics." },
      ],
      timedEntry: [
        { slot: "11:00 AM – 12:00 PM", remaining: 28 },
        { slot: "1:00 PM – 2:00 PM", remaining: 14 },
        { slot: "4:00 PM – 5:00 PM", remaining: 8 },
      ],
      thingsToKnow: [
        "Flash photography is disabled inside projection rooms",
        "Fully wheelchair accessible across all 4 gallery levels",
      ],
      faqs: [],
      tiers: [
        { id: "t1", name: "Timed Entry Ticket", price: 650, quantity: 250, description: "60-minute guided exhibition walkthrough" },
      ],
    },
  },

  COMMUNITY: {
    category: "COMMUNITY",
    badge: "Meetups & Social Impact",
    tagline: "Community schedule, donation tiers & inclusive access",
    recommendedFeatures: ["schedule", "donationBasedTickets", "dietaryAndAccessibility"],
    defaults: {
      name: "Sunday Makers Market & Indie Book Swap",
      format: "IN_PERSON",
      ageRestriction: "NONE",
      doors: "Open from 10:00 AM to 6:00 PM",
      venue: "Bandstand Promenade Plaza",
      city: "Mumbai",
      description:
        "Celebrate local artisans, zine creators, acoustic buskers, and zero-waste coffee pop-ups at our monthly neighbourhood gathering.",
      image: "/images/figma-sample/goa/support-1.png",
      heroImages: ["/images/figma-sample/goa/support-1.png"],
      isBlockchain: false,
      isSellingFast: false,
      schedule: [
        { time: "10:30 AM", title: "Book Swap & Coffee Social", stage: "North Lawn" },
        { time: "3:00 PM", title: "Acoustic Open Mic", stage: "Gazebo" },
      ],
      thingsToKnow: [
        "Pet-friendly outdoor venue",
        "100% of optional donation tickets support local youth arts grants",
      ],
      faqs: [],
      tiers: [
        { id: "t1", name: "Free RSVP", price: 0, quantity: 400, description: "Complimentary entry pass" },
        { id: "t2", name: "Supporter Pass (Donation)", price: 250, quantity: 100, description: "Includes indie tote bag + arts grant donation" },
      ],
    },
  },

  OTHER: {
    category: "OTHER",
    badge: "Custom Event",
    tagline: "Flexible blank-slate template — enable any PassQo module",
    recommendedFeatures: ["schedule"],
    defaults: {
      name: "Special Showcase 2026",
      format: "IN_PERSON",
      ageRestriction: "NONE",
      doors: "Doors open at 6:00 PM",
      venue: "Central Pavilion",
      city: "Mumbai",
      description:
        "Describe what makes your gathering unforgettable, who it's for, and what attendees can expect on arrival.",
      image: "/images/figma-sample/goa/support-2.png",
      heroImages: ["/images/figma-sample/goa/support-2.png"],
      isBlockchain: false,
      isSellingFast: false,
      schedule: [{ time: "6:30 PM", title: "Welcome & Opening", stage: "Main Hall" }],
      thingsToKnow: ["Bring your PassQo QR ticket for express check-in"],
      faqs: [],
      tiers: [
        { id: "t1", name: "General Admission", price: 499, quantity: 150, description: "Standard entry pass" },
      ],
    },
  },
};
