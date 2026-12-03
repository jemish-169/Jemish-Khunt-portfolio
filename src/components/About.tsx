
import { Code, Database, Smartphone, Rocket } from 'lucide-react';

const About = () => {
  const skills = [
    { 
      category: 'Mobile Development', 
      items: ['Android', 'Android SDK Development', 'Kotlin', 'Jetpack Compose', 'ExoPlayer', 'Java', 'XML', 'Coroutines', 'Kotlin Flow', 'Compose Multiplatform', 'On-device ML (ONNX Runtime)', 'MVVM & MVI', 'Data Binding & View Binding', 'Clean Architecture', 'Offline-first development', 'Material Design']
    },
    { 
      category: 'Backend & Data Systems', 
      items: ['SQLite', 'Room', 'RPCs', 'Firebase', 'Supabase', 'Networking', 'REST & GraphQL APIs' ] 
    },
    { 
      category: 'Tools & Deployment', 
      items: ['Git', 'CI/CD', 'Firebase Crashlytics', 'WorkManager', 'Postman', 'Google Play Console', 'Memory profiling', 'Benchmarks', 'Debugging tools'] 
    },
    { 
      category: 'Other', 
      items: ['C/C++', 'Data Structures & Algorithms', 'System Design', 'Go (Learning)', 'AWS', 'Microsoft Power Platform']
    },
  ];

  const WhatIDo = [
    {
      icon: <Smartphone className="w-10 h-10 text-android-green" />,
      title: 'Android Development',
      description: 'Building native Android applications using Kotlin, Jetpack Compose, and modern architectural patterns.'
    },
    {
      icon: <Code className="w-10 h-10 text-android-green" />,
      title: 'DSA Practice',
      description: 'Practicing data structures and algorithms to get better at breaking down problems.'
    },
    {
      icon: <Database className="w-10 h-10 text-android-green" />,
      title: 'Backend Exploration',
      description: 'Learning how to design and build the APIs that mobile apps use.'
    },
    {
      icon: <Rocket className="w-10 h-10 text-android-green" />,
      title: 'Building Solutions',
      description: 'Building and publishing independent apps with Kotlin Multiplatform.'
    }
  ];

  const codingProfiles = [
    {
      name: "Apps on Play Store",
      url: "https://play.google.com/store/apps/dev?id=7687986750641760892",
      icon: "/icons/googleplay.svg"
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/jemish_169/",
      icon: "/icons/leetcode.svg"
    },
    {
      name: "GeeksForGeeks",
      url: "https://www.geeksforgeeks.org/profile/jemish_169",
      icon: "/icons/geeksforgeeks.svg"
    },
    {
      name: "CodeChef",
      url: "https://www.codechef.com/users/jemish_1692",
      icon: "/icons/codechef.svg"
    },
    {
      name: "Codeforces",
      url: "https://codeforces.com/profile/jemish_169",
      icon: "/icons/codeforces.svg"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="section-padding">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            About <span className="text-android-green">Me</span>
          </h2>
          <div className="w-24 h-1 bg-android-green mx-auto mb-10 rounded-full"></div>
          
          <div className="animate-on-scroll mb-12 text-gray-700">
            <p className="text-lg">I started building Android apps in my second year of computer engineering. Working on my own projects taught me to break down problems, try different approaches, and learn from what didn&rsquo;t work. I still enjoy taking an idea from the first prototype to an app people can use.</p>
          </div>
          
          <h3 className="text-2xl font-bold mb-8 text-center">What I Work On</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {WhatIDo.map((item, index) => (
              <div 
                key={index} 
                className="animate-on-scroll p-6 border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 bg-white"
              >
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
          
          <h3 className="text-2xl font-bold mb-6 text-center">My Skills</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-16">
            {skills.map((skillGroup, index) => (
              <div 
                key={index} 
                className="animate-on-scroll border border-gray-100 rounded-lg p-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <h4 className="font-semibold text-xl mb-3 text-android-green">{skillGroup.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="bg-android-green/5 text-android-dark px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold mb-6 text-center">Coding Profiles</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {codingProfiles.map((profile, index) => (
              <a 
                key={index}
                href={profile.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center px-4 py-3 bg-android-green/5 hover:bg-android-green/15 rounded-lg transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-android-green/10 flex items-center justify-center mr-3 group-hover:bg-android-green/20 transition-colors">
                  <img src={profile.icon} alt="" className="w-5 h-5 object-contain" />
                </div>
                <span className="font-medium">{profile.name}</span>
              </a>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
};

export default About;
