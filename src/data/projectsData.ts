
export interface Project {
  title: string;
  description: string[];
  techStack: string[];
  image: string;
  links: { 
    demo?: string; 
    github?: string; 
    playstore?: string;
    playstoreLabel?: string;
  };
}

export const featuredProjects: Project[] = [
  {
    title: "Polishly – Virtual nail polish try-on",
    description: [
      "Preview nail polish shades on a hand photo while preserving its lighting and shine.",
      "Compare, mix, and save shades in a shared Android and iOS app. Nail detection runs on the device."
    ],
    techStack: ["Kotlin Multiplatform", "Compose Multiplatform", "On-device ML (ONNX Runtime)", "Supabase"],
    image: "polishly_icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=ai.nailart.app", github: "https://github.com/jemish-169/Polishly" }
  },
  {
    title: "Elite.Paper – Exam paper builder",
    description: [
      "Built a guided exam editor for teachers with reusable templates and a searchable question bank.",
      "Added print-ready PDFs, shuffled versions, and answer keys."
    ],
    techStack: ["React", "TypeScript", "TanStack Start", "Supabase"],
    image: "elite-paper_icon.svg",
    links: { demo: "https://elite-paper.vercel.app/", github: "https://github.com/jemish-169/Elite.paper" }
  },
  {
    title: "PDF Scanner – Document capture",
    description: [
      "Scan documents with automatic edge detection and cropping.",
      "Organize scans into categories and open them in the built-in PDF viewer."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Coroutines", "MVVM", "ML Kit", "Material Design", "File Management"],
    image: "pro-scanner_icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.elite.scanner", playstoreLabel: "View EliteScan on Google Play", github: "https://github.com/jemish-169/PDF-Scanner" }
  },
  {
    title: "Agri Price – Daily market yard prices",
    description: [
      "Check daily crop prices and compare market trends across Gujarat.",
      "Browse recent prices offline and get market update notifications."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Python", "Room", "Koin", "Notifications", "Navigation 3", "Offline-first", "Material Design"],
    image: "/agri-price-icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.elite.agriprice", github: "https://github.com/jemish-169/Agri-Price" }
  },
  {
    title: "Bhagavad Gita – Hindi and English verses",
    description: [
      "Read and listen to verses with translations, commentary, and chapter summaries.",
      "Save bookmarks, share verse cards, and revisit cached content offline."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "MVVM", "Ktor", "Notifications", "Navigation 3", "Room", "MediaPlayer", "Supabase"],
    image: "gita_icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.practice.gita", github: "https://github.com/jemish-169/Bhagavad-Gita" }
  },
  {
    title: "2048 – Number puzzle",
    description: [
      "Play 2048 offline with undo, a hammer to remove tiles, and selectable themes.",
      "Resume a saved game where you left off."
    ],
    techStack: ["Android", "Kotlin", "XML", "MVP", "Navigation Component", "Material Design", "SharedPreferences"],
    image: "2048_icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.app.slidesum", github: "https://github.com/jemish-169/2048" }
  }
];

export const minorProjects: Project[] = [
  {
    title: "Android-Launcher – App scaffolding",
    description: [
      "Built a web tool that generates downloadable Android starter projects from configurable templates.",
      "Used Python and Jinja2 to generate files, with a Netlify frontend and an AWS Lambda backend."
    ],
    techStack: ["Web App", "Python", "Jinja2", "Docker", "AWS Lambda", "Netlify"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Android-Launcher" }
  },
  {
    title: "Fitness91 – Workout and meal tracker",
    description: [
      "Built an Android app for tracking workouts, facial exercises, and meal plans.",
      "Added progress dashboards and used Supabase for authentication and progress tracking."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Coroutines", "Hilt", "MVVM", "Clean Architecture", "Animations", "Material Design"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Fitness91" }
  },
  {
    title: "Stocky – Inventory and POS",
    description: [
      "Built an inventory and sales app with PDF invoices and analytics.",
      "Used Supabase RPCs to handle concurrent transactions."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Coroutines", "Hilt", "MVVM", "Clean Architecture", "Animations", "Material Design"],
    image: "stocky_icon.png",
    links: { github: "https://github.com/jemish-169/Stocky" }
  },
  {
    title: "Travenor – Travel booking prototype",
    description: [
      "Explore a travel-booking prototype with onboarding and destination search.",
      "Move between screens with animated transitions and dynamic themes."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Coroutines", "Animations", "Material Design"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Travenor" }
  },
  {
    title: "CricketScore – Live cricket scoring",
    description: [
      "Built a live cricket score tracker with automatic run totals, strike changes, and bowler management.",
      "Used Firebase to share match state across devices."
    ],
    techStack: ["Android", "Kotlin", "XML", "Firebase Realtime Database", "Navigation Component", "Material Design"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/CricketScore" }
  },
  {
    title: "Trello – Collaborative project boards",
    description: [
      "Collaborate on shared project boards in real time.",
      "Added boards, lists, cards, and role-based permissions."
    ],
    techStack: ["Android", "Kotlin", "XML", "Firebase", "Cloud Firestore", "Modular Architecture", "Coroutines", "Material Design"],
    image: "trello_icon.png",
    links: { github: "https://github.com/jemish-169/Trello" }
  },
  {
    title: "HelpDesk – Support ticketing",
    description: [
      "Built a Power Apps tool for creating, assigning, and updating support tickets.",
      "Used SharePoint for storage and Power Automate for email notifications."
    ],
    techStack: ["Microsoft Power Platform", "SharePoint", "Canvas App", "Power Automate", "Connectors"],
    image: "helpdesk_icon.png",
    links: { github: "https://github.com/jemish-169/HelpDesk" }
  },
  {
    title: "Mausam – Local weather forecasts",
    description: [
      "Look up current conditions, hourly forecasts, and astronomy data by location.",
      "See animated visuals for local weather conditions."
    ],
    techStack: ["Android", "Kotlin", "XML", "Retrofit", "Lottie"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Mausam" }
  },
  {
    title: "BuzzTalk – Social feeds and chat",
    description: [
      "Post to a social feed, comment, and tag other users.",
      "Chat with other users in real time."
    ],
    techStack: ["Android", "Kotlin", "XML", "MVVM", "Retrofit", "Hilt", "Socket.IO"],
    image: "buzztalk_icon.png",
    links: { github: "https://github.com/jemish-169/BuzzTalk" }
  },
  {
    title: "ChatAI – Android client for Gemini",
    description: [
      "Use Google’s AI chatbot, originally known as Bard, in an Android WebView.",
      "Includes onboarding and an in-app FAQ."
    ],
    techStack: ["Android", "Kotlin", "XML", "WebView"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Chat-AI" }
  },
  {
    title: "Brighter – Photo filters and editing",
    description: [
      "Built a photo editor with filters, frames, and brightness controls.",
      "Save edited photos directly to the device."
    ],
    techStack: ["Android", "Kotlin", "XML", "Lottie", "DS Photo Editor SDK"],
    image: "brighter_icon.png",
    links: { github: "https://github.com/jemish-169/Brighter" }
  }
];
