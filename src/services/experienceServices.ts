export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
}

const staticExperiences: Experience[] = [
  {
    id: "1",
    company: "YCO Solutions Pvt. Ltd.",
    position: "Flutter Developer",
    period: "11/2025 – Present",
    description: "Spearheaded the development of core Flutter features, reducing app binary size by 15% and boosting startup speed by 20%. Integrated high-availability WebSocket and REST APIs to achieve 99.9% uptime for live trading streams. Enhanced API performance to reduce response times by 50% and implemented robust validation protocols, decreasing system failures by 90%."
  },
  {
    id: "2",
    company: "Cellcom pvt. ltd.",
    position: "Flutter Developer",
    period: "07/2022 – 07/2024",
    description: "Enforced stringent coding standards and architected scalable system designs, accelerating feature delivery and achieving significant growth in project completion rates. Debugged legacy codebases to eliminate performance bottlenecks, substantially improving overall frame rates."
  },
  {
    id: "3",
    company: "Amejman Pvt. Ltd.",
    position: "Midlevel Flutter developer",
    period: "08/2021 – 07/2022",
    description: "Engineered highly responsive cross-platform applications with robust state management (Provider/Bloc), achieving an impressive 95% code reuse rate. Seamlessly integrated Firebase for secure authentication and real-time data synchronization."
  },
  {
    id: "4",
    company: "Codebundles Pvt. Ld.",
    position: "Software Developer",
    period: "04/2020 – 06/2021",
    description: "Collaborated seamlessly with stakeholders across the SDLC to deliver technical requirements with 100% accuracy. Proactively debugged complex code defects, reducing bug reports by 30%, and contributed to a 20% improvement in system performance through optimized database queries."
  },
  {
    id: "5",
    company: "Suktas pvt. ltd.",
    position: "Jr. developer and Inter",
    period: "08/2019 – 03/2020",
    description: "Supported SDLC processes and cross-functional project coordination. Consistently identified and resolved complex code errors, significantly enhancing application stability and laying the groundwork for highly scalable solutions."
  },
  {
    id: "6",
    company: "Nic College/ Scheme College",
    position: "Teacher",
    period: "Semester Contract",
    description: "Taught Mobile Programming for the BCA 6-Semester program, building student competencies in Flutter and Dart, and supervised multiple student mobile application projects to ensure high academic standards."
  },
  {
    id: "7",
    company: "Hibiscus Seconday School",
    position: "Lower Secondary Teacher",
    period: "04/2017 – 03/2018",
    description: "Instructed students in Compulsory and Optional Math, meticulously developing lesson plans and comprehensive assessments to dramatically improve learning outcomes."
  }
];

export const getExperiences = async (): Promise<Experience[]> => {
  return new Promise((resolve) => {
    resolve(staticExperiences);
  });
};
