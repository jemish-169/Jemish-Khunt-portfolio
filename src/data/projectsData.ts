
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
      "Preview nail polish shades on a photo with on-device nail detection.",
      "Built a shared Compose UI for Android and iOS and used Supabase to deliver the model and shade catalog."
    ],
    techStack: ["Kotlin Multiplatform", "Compose Multiplatform", "On-device ML", "Supabase"],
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
      "Built a document scanner with automatic detection and cropping using ML Kit.",
      "Added document categories and PDF viewing."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Coroutines", "MVVM", "ML Kit", "Material UI", "File Management"],
    image: "pro-scanner_icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.elite.scanner", playstoreLabel: "View EliteScan on Google Play", github: "https://github.com/jemish-169/PDF-Scanner" }
  },
  {
    title: "Agri Price – Daily market yard prices",
    description: [
      "Built an Android app for daily crop prices and market trends in Gujarat.",
      "Fetched public price data with Python, stored it in Supabase, and cached it locally with Room."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Room", "Koin", "Notification", "Navigation 3", "Offline-first", "Material UI"],
    image: "/agri-price-icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.elite.agriprice", github: "https://github.com/jemish-169/Agri-Price" }
  },
  {
    title: "Bhagavad Gita – Hindi and English verses",
    description: [
      "Built an Android app for reading, listening to, bookmarking, and sharing verses.",
      "Used Jetpack Compose and Navigation 3 for the UI, Room for offline access, and Supabase for data."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "MVVM", "Navigation 3", "Room", "Supabase", "MediaPlayer"],
    image: "gita_icon.png",
    links: { playstore: "https://play.google.com/store/apps/details?id=com.practice.gita", github: "https://github.com/jemish-169/Bhagavad-Gita" }
  },
  {
    title: "2048 – Number puzzle",
    description: [
      "Built an offline 2048 game with undo, a tool to remove tiles, and selectable themes.",
      "Saved progress locally with SharedPreferences."
    ],
    techStack: ["Android", "Kotlin", "XML", "MVP", "Navigation Library", "Material UI", "SharedPreferences"],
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
    links: { demo: "https://android-launcher.netlify.app/", github: "https://github.com/jemish-169/Android-Launcher" }
  },
  {
    title: "Fitness91 – Workout and meal tracker",
    description: [
      "Built an Android app for tracking workouts, facial exercises, and meal plans.",
      "Added progress dashboards and used Supabase for authentication and progress tracking."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Coroutines", "Hilt", "MVVM", "Clean Architecture", "Animations", "Material UI"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Fitness91-App/" }
  },
  {
    title: "Stocky – Inventory and POS",
    description: [
      "Built an inventory and sales app with PDF invoices and analytics.",
      "Used Supabase RPCs to handle concurrent transactions."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Coroutines", "Hilt", "MVVM", "Clean Architecture", "Animations", "Material UI"],
    image: "stocky_icon.png",
    links: { github: "https://github.com/jemish-169/Stocky-Inventory-Management-POS/" }
  },
  {
    title: "Travenor – Travel booking prototype",
    description: [
      "Built a travel-booking interface with Jetpack Compose.",
      "Added onboarding, destination search, and animated navigation."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Coroutines", "Animations", "Material UI"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Travenor-Destination-booking-app" }
  },
  {
    title: "CricketScore – Live cricket scoring",
    description: [
      "Built a live cricket score tracker with automatic run totals, strike changes, and bowler management.",
      "Used Firebase to share match state across devices."
    ],
    techStack: ["Android", "Kotlin", "XML", "Firebase Realtime", "NavGraph", "Material UI"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/cricketscore" }
  },
  {
    title: "Trello – Collaborative project boards",
    description: [
      "Built a Trello-style app with real-time collaboration using Firebase.",
      "Added boards, lists, cards, and role-based permissions."
    ],
    techStack: ["Android", "Kotlin", "XML", "Firebase", "Modular Architecture", "Coroutines", "Material Design"],
    image: "trello_icon.png",
    links: { github: "https://github.com/jemish-169/Trello-Project-Management-App" }
  },
  {
    title: "HelpDesk – Support ticketing",
    description: [
      "Built a Power Apps tool for creating, assigning, and updating support tickets.",
      "Used SharePoint for storage and Power Automate for email notifications."
    ],
    techStack: ["Power Platform", "SharePoint", "Canvas app", "Power Automate", "Connectors"],
    image: "helpdesk_icon.png",
    links: { github: "https://github.com/jemish-169/HelpDesk" }
  },
  {
    title: "Mausam – Local weather forecasts",
    description: [
      "Built a weather app for current conditions, hourly forecasts, and astronomy data.",
      "Integrated WeatherAPI with Retrofit."
    ],
    techStack: ["Android", "Kotlin", "XML", "Retrofit", "JSON Animation"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Mausam" }
  },
  {
    title: "BuzzTalk – Social feeds and chat",
    description: [
      "Built a social app with posts, comments, tagging, and real-time chat.",
      "Used Socket.IO for chat and Retrofit for REST API calls."
    ],
    techStack: ["Android", "Kotlin", "XML", "MVVM", "Retrofit", "Dagger Hilt"],
    image: "buzztalk_icon.png",
    links: { github: "https://github.com/jemish-169/BuzzTalk/" }
  },
  {
    title: "ChatAI – Android client for Gemini",
    description: [
      "A secure webview based chat-bot to interact with Gemini AI by Google.",
      "FAQ and user guide to onboard user and guide for use of chatBot."
    ],
    techStack: ["Android", "Kotlin", "XML", "WebView"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Chat-AI" }
  },
  {
    title: "Brighter – Photo filters and editing",
    description: [
      "Built a photo editor with filters, frames, and brightness controls.",
      "Used Lottie for animations and saved edited photos locally."
    ],
    techStack: ["Android", "Kotlin", "XML", "JSON Animation", "DS photo SDK"],
    image: "brighter_icon.png",
    links: { github: "https://github.com/jemish-169/Brighter" }
  }
];
