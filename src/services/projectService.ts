export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  demo: string;
}

const staticProjects: Project[] = [
  {
    id: "1",
    title: "Nepse uncle",
    description: "A robust digital assistant crafted to empower investors on the Nepal Stock Exchange (NEPSE) with live market data tracking and actionable trend analysis.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Dart", "REST API"],
    github: "",
    demo: ""
  },
  {
    id: "2",
    title: "NEPSE TMS",
    description: "A high-performance trading platform that streamlines user interaction with NEPSE, enabling real-time stock monitoring and secure, frictionless order management.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Dart"],
    github: "",
    demo: ""
  },
  {
    id: "3",
    title: "CellPay Mobile App",
    description: "A highly secure and scalable fintech application delivering seamless utility payments and digital services for thousands of daily active users.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "API Integration"],
    github: "",
    demo: ""
  },
  {
    id: "4",
    title: "Paykio Wallet",
    description: "An intuitive digital wallet solution designed to accelerate secure utility payments through seamless third-party API integrations.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Dart"],
    github: "",
    demo: ""
  },
  {
    id: "5",
    title: "AmejPay Wallet",
    description: "A developing fintech app aimed at providing digital transactions for various payments.",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Dart"],
    github: "",
    demo: ""
  },
  {
    id: "6",
    title: "StayOrFly",
    description: "A hotel and flight booking app.",
    image: "https://images.unsplash.com/photo-1436491865332-7a615061c443?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Dart", "API Integration"],
    github: "",
    demo: ""
  },
  {
    id: "7",
    title: "Pos Restro",
    description: "An end-to-end restaurant management ecosystem featuring a seamless mobile ordering app for waiters and a robust Laravel backend for accounting and operations.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Laravel", "PHP"],
    github: "",
    demo: ""
  },
  {
    id: "8",
    title: "KoshiKart",
    description: "An e-commerce app and website.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=600&auto=format&fit=crop",
    technologies: ["Flutter", "Dart"],
    github: "",
    demo: ""
  },
  {
    id: "9",
    title: "Text Sentiment Analysis",
    description: "An ML Project to predict sentiment of the Reviews on Books.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&auto=format&fit=crop",
    technologies: ["Python", "Machine Learning"],
    github: "",
    demo: ""
  }
];

export const getProjects = async (): Promise<Project[]> => {
  return new Promise((resolve) => {
    resolve(staticProjects);
  });
};
