export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  number: string;
  title: string;
  category: "Client" | "Personal" | "Fullstack" | "Backend";
  col1Top: string;
  col1Bottom: string;
  col2Tall: string;
  liveUrl: string;
  githubUrl?: string;
  githubFeUrl?: string;
  techStack?: string[];
  summary: string;
  highlights?: string[];
}
