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
    title: "Nepse Uncle",
    description: "A robust digital assistant crafted to empower investors on the Nepal Stock Exchange (NEPSE) with live market data tracking, real-time alerts, and actionable trend analysis.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop", // Stock market chart
    technologies: ["Flutter", "Dart", "REST API", "Provider"],
    github: "https://github.com/iampankaj07/nepse-uncle",
    demo: "https://play.google.com/store/search?q=nepse%20uncle&c=apps"
  },
  {
    id: "2",
    title: "NEPSE TMS",
    description: "A high-performance trading platform that streamlines user interaction with NEPSE, enabling real-time stock monitoring, portfolio management, and secure, frictionless order execution.",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=800&auto=format&fit=crop", // Trading app screen
    technologies: ["Flutter", "Dart", "WebSockets", "Bloc"],
    github: "https://github.com/iampankaj07/nepse-tms",
    demo: "https://play.google.com/store/apps/details?id=com.nepse.tms"
  },
  {
    id: "3",
    title: "CellPay Mobile App",
    description: "A highly secure and scalable fintech application delivering seamless utility payments, fund transfers, and digital services for thousands of daily active users.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop", // Fintech / POS
    technologies: ["Flutter", "API Integration", "Secure Storage"],
    github: "",
    demo: "https://play.google.com/store/search?q=cellpay&c=apps"
  },
  {
    id: "4",
    title: "Paykio Wallet",
    description: "An intuitive digital wallet solution designed to accelerate secure utility payments through seamless third-party API integrations and strict KYC compliance.",
    image: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=800&auto=format&fit=crop", // Wallet / crypto
    technologies: ["Flutter", "Dart", "Firebase", "Node.js"],
    github: "https://github.com/iampankaj07/paykio",
    demo: "https://paykio.com"
  },
  {
    id: "5",
    title: "AmejPay Wallet",
    description: "A secure and scalable fintech application aimed at providing frictionless peer-to-peer digital transactions and merchant payments across various platforms.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop", // Contactless payment
    technologies: ["Flutter", "Dart", "REST API", "Clean Architecture"],
    github: "https://github.com/iampankaj07/amejpay",
    demo: ""
  },
  {
    id: "6",
    title: "StayOrFly",
    description: "A comprehensive travel application combining real-time flight booking APIs and hotel reservations into a single, beautifully designed user interface.",
    image: "https://images.unsplash.com/photo-1436491865332-7a615061c443?q=80&w=800&auto=format&fit=crop", // Plane wing / Travel
    technologies: ["Flutter", "Dart", "Google Maps API", "Stripe"],
    github: "https://github.com/iampankaj07/stayorfly",
    demo: "https://stayorfly.com"
  },
  {
    id: "7",
    title: "Pos Restro",
    description: "An end-to-end restaurant management ecosystem featuring a seamless mobile ordering app for waiters and a robust Laravel backend for real-time accounting and kitchen operations.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop", // Restaurant POS
    technologies: ["Flutter", "Laravel", "PHP", "MySQL"],
    github: "https://github.com/iampankaj07/pos-restro",
    demo: ""
  },
  {
    id: "8",
    title: "KoshiKart",
    description: "A full-featured e-commerce mobile application and web portal offering product catalogs, dynamic cart management, and seamless checkout integrations.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=800&auto=format&fit=crop", // Ecommerce / shopping
    technologies: ["Flutter", "Dart", "Provider", "Firebase"],
    github: "https://github.com/iampankaj07/koshikart",
    demo: "https://koshikart.com"
  },
  {
    id: "9",
    title: "Text Sentiment Analysis",
    description: "A Machine Learning academic project utilizing natural language processing (NLP) to predict and classify the sentiment of book and product reviews with high accuracy.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop", // Code / NLP
    technologies: ["Python", "Machine Learning", "Scikit-Learn", "Pandas"],
    github: "https://github.com/iampankaj07/sentiment-analysis",
    demo: ""
  }
];

export const getProjects = async (): Promise<Project[]> => {
  return new Promise((resolve) => {
    resolve(staticProjects);
  });
};
