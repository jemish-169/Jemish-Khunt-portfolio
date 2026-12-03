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

const CodingProfiles = () => (
  <section id="coding-profiles" className="bg-white">
    <div className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Coding Profiles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {codingProfiles.map((profile) => (
            <a
              key={profile.url}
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

export default CodingProfiles;
