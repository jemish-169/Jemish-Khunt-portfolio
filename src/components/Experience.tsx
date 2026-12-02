
import { Briefcase } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  skills: string[];
  responsibilities: string[];
}

const Experience = () => {
  const experiences: ExperienceItem[] = [
    {
      title: "Software Engineer I",
      company: "Genuin LLP",
      period: "Apr 2026 – Present",
      skills: ["Android SDK Development", "Kotlin", "Jetpack Compose", "ExoPlayer", "Coroutines", "Kotlin Flow", "MVI"],
      responsibilities: [
        "Developed video playback for the Genuin Android SDK. Coordinated which feed could play based on its visibility and reused ExoPlayer instances so users could move between feeds without hearing two videos at once.",
        "Improved the transition from a feed card to fullscreen and back. Preserved the playback position across both views and kept the last video frame visible while the destination player initialized.",
        "Built Community, Group, and Profile experiences in Jetpack Compose. Implemented member search and invitations, join requests, and admin moderation, with shared components for flows such as inviting members and reporting users.",
        "Built the image-cropping flow for community avatars and banners. Decoded large photos at a smaller size to limit memory use and ran cropping and file writes in the background to keep the interface responsive."
      ]
    },
    {
      title: "Software Engineer L2",
      company: "Crest Infosystems Pvt. Ltd.",
      period: "Jun 2024 – Apr 2026",
      skills: ["Android Development", "Kotlin", "Java", "XML", "Compose Multiplatform", "Room database", "WorkManager", "SOAP", "Retrofit", "GraphQL", "Pagination", "POS systems", "Barcode scanner"],
      responsibilities: [
        "Automated nightly Android builds across three repositories, saving QA and release teams 30 minutes a day.",
        "Improved POS checkout, increasing transaction completion speed by 20%.",
        "Built a cross-platform project management app with custom signature capture for task approvals.",
        "Used Firebase Crashlytics to identify and fix crash sources, reducing app crashes by about 60%."
      ]
    },
    {
      title: "Software Engineer L1",
      company: "Crest Infosystems Pvt. Ltd.",
      period: "Dec 2023 – Jun 2024",
      skills: ["Android Development", "Kotlin", "XML", "Jetpack Compose", "MVVM", "Clean architecture", "Advanced design patterns", "Dagger & Hilt", "Room database"],
      responsibilities: [
        "Added barcode-based search and pagination to a warehouse management app.",
        "Built Android features with Jetpack Compose and coroutines.",
        "Used WorkManager, AlarmManager, push notifications, and Android storage APIs."
      ]
    },
    {
      title: "Web Development Intern",
      company: "Tatvasoft",
      period: "May 2023 – Jun 2023",
      skills: ["Web Development", "React", "HTML5", "CSS3", "REST APIs"],
      responsibilities: [
        "Built a React bookstore with account registration, catalog search, and a shopping cart.",
        "Connected the frontend to REST APIs with Axios.",
        "Built forms and interfaces with React Hooks, Material UI, and Formik."
      ]
    },
    {
      title: "Android Development Intern",
      company: "Infinity Brains",
      period: "May 2022 – Aug 2022",
      skills: ["Android Development", "Kotlin", "XML", "Model-view-viewmodel (MVVM)", "Retrofit", "REST APIs"],
      responsibilities: [
        "Updated dashboard, navigation, and profile screens in a team management app.",
        "Added spreadsheet uploads for bulk work entries, saving about six minutes per use.",
        "Cached Indian city names locally, cutting loading time by about two seconds."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="section-padding">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Work <span className="text-android-green">Experience</span>
        </h2>
        <div className="w-24 h-1 bg-android-green mx-auto mb-12 rounded-full"></div>
        
        <div className="max-w-3xl mx-auto relative">
          <div className="timeline-line"></div>
          
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              className="slide-animate mb-12 pl-8 relative"
            >
              <div className="timeline-dot"></div>
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex flex-wrap justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-android-dark">{exp.title}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <Briefcase className="w-4 h-4 mr-1" />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <span className="bg-android-green/10 text-android-dark px-3 py-1 rounded-full text-sm">
                    {exp.period}
                  </span>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Selected work</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="text-gray-700 text-sm">{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
