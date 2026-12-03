interface Experience {
  title: string;
  company: string;
  period: string;
  skills: string[];
  responsibilities: string[];
  project?: { name: string; url: string };
}

export const experiences: Experience[] = [
  {
    title: "Software Engineer I",
    company: "Genuin LLP",
    period: "Apr 2026 – Present",
    skills: ["Android SDK Development", "Kotlin", "Jetpack Compose", "ExoPlayer", "Coroutines", "Kotlin Flow", "MVI"],
    responsibilities: [
      "Built sectioned and reels-style feeds for an Android video SDK. Centralized playback control, reused players, and preloaded and cached video.",
      "Kept playback continuous between the feed and fullscreen, cutting the carousel-to-fullscreen transition from ~400 ms to ~220 ms.",
      "Built server-driven layouts and configurable playback, plus sprite-sheet previews for video seeking.",
      "Built Community, Group, and Profile features for invites, join requests, and moderation, and optimized avatar and banner cropping."
    ]
  },
  {
    title: "Software Engineer L2",
    company: "Crest Infosystems Pvt. Ltd.",
    period: "Jun 2024 – Apr 2026",
    skills: [
      "Android Development", "Kotlin", "Jetpack Compose", "Compose Multiplatform", "Java", "XML",
      "Room", "WorkManager", "Retrofit", "SOAP", "GraphQL", "CI/CD", "Pagination", "POS Systems", "Barcode Scanning"
    ],
    responsibilities: [
      "Automated nightly Android builds for three product flavors across three repositories, saving QA and release teams 30 minutes a day.",
      "Cut POS checkout time by 20% with fewer steps, parallel payment API calls, and local recovery. Loaded UI fragments dynamically for different devices.",
      "Built a cross-platform project management app with a signature pad that smooths strokes and handles gestures. Worked on a multiplatform POS with barcode scanning and sales reports.",
      "Built offline delivery with automatic sync, added ROA and ADJ modules, integrated Expinet payments, and added GraphQL-backed loyalty programs.",
      "Used Firebase Crashlytics to identify and fix crash sources, reducing app crashes by about 60%."
    ]
  },
  {
    title: "Software Engineer L1",
    company: "Crest Infosystems Pvt. Ltd.",
    period: "Dec 2023 – Jun 2024",
    skills: [
      "Android Development", "Kotlin", "XML", "Jetpack Compose", "MVVM", "Clean Architecture",
      "Dagger & Hilt", "Room", "Coroutines", "WorkManager", "AlarmManager"
    ],
    responsibilities: [
      "Added barcode-based search and pagination to a warehouse management app.",
      "Built Android features for background work, alarms, push notifications, and local storage."
    ]
  },
  {
    title: "Web Development Intern",
    company: "Tatvasoft",
    period: "May 2023 – Jun 2023",
    skills: ["Web Development", "React", "HTML5", "CSS3", "REST APIs", "Axios", "Material UI", "Formik", "React-Toastify"],
    responsibilities: [
      "Built a bookstore storefront with registration, sign-in, catalog search, and a shopping cart.",
      "Connected it to REST APIs and used React Hooks to manage forms and UI state."
    ],
    project: { name: "BookKart", url: "https://github.com/jemish-169/BookKart" }
  },
  {
    title: "Android Development Intern",
    company: "Infinity Brains",
    period: "May 2022 – Aug 2022",
    skills: ["Android Development", "Kotlin", "XML", "MVVM", "Retrofit", "SQLite", "REST APIs"],
    responsibilities: [
      "Updated dashboard, navigation, and profile screens in a team management app.",
      "Added Excel uploads for bulk work entries, saving about six minutes per use.",
      "Cached Indian city names locally, cutting loading time by about two seconds."
    ]
  }
];
