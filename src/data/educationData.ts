interface Education {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  courses: string[];
}

export const educationHistory: Education[] = [
  {
    institution: "A. D. Patel Institute of Technology, New Vallabh Vidyanagar",
    degree: "Bachelor of Engineering – Computer Engineering",
    period: "Jul 2020 – May 2024",
    grade: "8.33 / 10 CGPA",
    courses: [
      "Data Structures and Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
      "Artificial Intelligence and Machine Learning",
      "Database Management Systems",
      "Python and Introduction to Data Analytics",
      "Android Development"
    ]
  },
  {
    institution: "Shree Vidhya Arambh School, Rajkot",
    degree: "Higher Secondary School",
    period: "Jul 2018 – May 2020",
    grade: "88.35 percentile rank",
    courses: ["Physics", "Chemistry", "Mathematics"]
  },
  {
    institution: "Shree Vidhya Arambh School, Rajkot",
    degree: "Secondary School",
    period: "Jul 2016 – May 2018",
    grade: "98.20 percentile rank",
    courses: []
  }
];
