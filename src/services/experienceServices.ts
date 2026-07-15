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
    description: "Developed and optimized core Flutter features for Android and iOS, integrated WebSocket and REST APIs, implemented secure user authentication, and optimized API performance."
  },
  {
    id: "2",
    company: "Cellcom pvt. ltd.",
    position: "Flutter Developer",
    period: "07/2022 – 07/2024",
    description: "Established coding standards, collaborated with cross-functional teams, documented system architecture, debugged applications, and refactored legacy codebases."
  },
  {
    id: "3",
    company: "Amejman Pvt. Ltd.",
    position: "Midlevel Flutter developer",
    period: "08/2021 – 07/2022",
    description: "Developed cross-platform applications, integrated RESTful APIs, implemented state management (Provider/Bloc), and utilized Firebase for real-time data and auth."
  },
  {
    id: "4",
    company: "Codebundles Pvt. Ld.",
    position: "Software Developer",
    period: "04/2020 – 06/2021",
    description: "Collaborated with stakeholders across SDLC, debugged defects, participated in UI/backend/database design, and optimized database queries."
  },
  {
    id: "5",
    company: "Suktas pvt. ltd.",
    position: "Jr. developer and Inter",
    period: "08/2019 – 03/2020",
    description: "Supported SDLC processes, fixed code errors, and contributed to UI, backend, and database design for scalable solutions."
  },
  {
    id: "6",
    company: "Nic College/ Scheme College",
    position: "Teacher",
    period: "Semester Contract",
    description: "Taught Mobile Programming for BCA 6-Semester (Flutter & Dart) and supervised student mobile application projects."
  },
  {
    id: "7",
    company: "Hibiscus Seconday School",
    position: "Lower Secondary Teacher",
    period: "04/2017 – 03/2018",
    description: "Instructed students in Compulsory Math and Optional Math, developing lesson plans and assessments."
  }
];

export const getExperiences = async (): Promise<Experience[]> => {
  return new Promise((resolve) => {
    resolve(staticExperiences);
  });
};
