export interface Skill {
  id: string;
  name: string;
  image: string;
  description: string;
}

const staticSkills: Skill[] = [
  { id: "1", name: "Flutter", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg", description: "Mobile Development" },
  { id: "2", name: "Dart", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg", description: "Mobile Development" },
  { id: "3", name: "Laravel", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg", description: "Backend Development" },
  { id: "4", name: "Spring Boot", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg", description: "Backend Development" },
  { id: "5", name: "Java", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", description: "Programming Language" },
  { id: "6", name: "PHP", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", description: "Programming Language" },
  { id: "7", name: "SQLite", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg", description: "Database Management" },
  { id: "8", name: "MySQL", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", description: "Database Management" },
  { id: "9", name: "Git", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", description: "Version Control" },
  { id: "10", name: "Figma", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", description: "UI/UX Design" },
  { id: "11", name: "Adobe XD", image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-original.svg", description: "UI/UX Design" },
  { id: "12", name: "REST API", image: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Api_icon.png", description: "API Integration" }
];

export const getSkills = async (): Promise<Skill[]> => {
  return new Promise((resolve) => {
    resolve(staticSkills);
  });
};
