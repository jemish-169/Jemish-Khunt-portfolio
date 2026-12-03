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
      "Designed player management for the Android video SDK, using player reuse, preloading, caching, and centralized playback control across sectioned and reels-style feeds.",
      "Cut carousel-to-fullscreen transitions from ~400 ms to ~220 ms by keeping the same player active and playback continuous.",
      "Built server-driven Compose layouts and playback settings that clients could configure without an SDK release. Added sprite-sheet previews for video seeking.",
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
      "Improved POS checkout, reducing transaction completion time by 20% with parallel payment API calls and local recovery. Loaded UI fragments dynamically for different devices.",
      "Built a cross-platform project management app with custom signature capture, path smoothing, and gesture handling for task approvals. Worked on a multiplatform POS with barcode scanning and sales reports.",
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
      "Built Android features with Jetpack Compose and coroutines, and used WorkManager, AlarmManager, push notifications, and Android storage APIs."
    ]
  },
  {
    title: "Web Development Intern",
    company: "Tatvasoft",
    period: "May 2023 – Jun 2023",
    skills: ["Web Development", "React", "HTML5", "CSS3", "REST APIs", "Axios", "Material UI", "Formik", "React-Toastify"],
    responsibilities: [
      "Built a React bookstore with account registration, catalog search, and a shopping cart.",
      "Connected the frontend to REST APIs with Axios and built forms with React Hooks, Material UI, and Formik."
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
      "Added spreadsheet uploads for bulk work entries, saving about six minutes per use.",
      "Cached Indian city names locally, cutting loading time by about two seconds."
    ]
  }
];
