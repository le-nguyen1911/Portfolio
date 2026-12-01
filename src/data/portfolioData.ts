import { ProjectItem, ServiceItem } from "../types/portfolio";

export const MARQUEE_IMAGES: string[] = [
  // Thay bằng ảnh chụp màn hình dashboard, API docs (Swagger), architecture diagram hoặc UI sản phẩm của bạn
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796118917/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_164956.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796118917/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165025.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796118919/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165139.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796118918/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165036.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796118918/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165030.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796118921/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165058.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171538.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171745.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120547/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_172154.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120062/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171246.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120547/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_172154.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120547/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_172154.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120065/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171316.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171623.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120066/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171308.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120065/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171316.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120345/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171757.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120062/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171252.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171730.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171553.png",
  "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171730.png",
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: "01",
    name: "Backend Architecture",
    description:
      "Designing modular, fault-tolerant server systems and RESTful APIs using Java, Spring Boot, and clean domain-driven patterns.",
  },
  {
    number: "02",
    name: "Fullstack Web Apps",
    description:
      "Building responsive, type-safe web applications from end to end with React, TypeScript, Tailwind CSS, and modern state management.",
  },
  {
    number: "03",
    name: "Database & Caching",
    description:
      "Structuring relational schemas in PostgreSQL/MySQL, writing Flyway migrations, and optimizing query latency with Redis caching.",
  },
  {
    number: "04",
    name: "API Security & Auth",
    description:
      "Implementing JWT authentication, Role-Based Access Control (RBAC), rate limiting, and audit logging for enterprise-grade protection.",
  },
  {
    number: "05",
    name: "Docker & Deployment",
    description:
      "Containerizing multi-service environments with Docker Compose and automating CI/CD workflows for reliable cloud deployments.",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    number: "01",
    title: "Enterprise ERP System",
    category: "Personal",
    col1Top:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796118919/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165139.png",
    col1Bottom:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796124553/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_182854.png",
    col2Tall:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796124554/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_182833.png",
    liveUrl: "https://erp-system-zeta-lime.vercel.app",
    githubUrl: "https://github.com/le-nguyen1911/ERP_SYSTEM",
    githubFeUrl: "https://github.com/le-nguyen1911/ERP_SYSTEM_FRONTEND",
    techStack: [
      "Java",
      "Spring Boot 3",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    summary:
      "A modular monolith ERP platform designed to centralize core business operations—including Purchasing, Sales, Inventory, and Audit Logging—with strict transactional integrity and high-throughput caching.",
    highlights: [
      "Reduced P95 API response latency from 800ms to 36ms using Redis read-through caching and query optimization.",
      "Implemented domain-isolated modules for Purchase Orders, Sales Invoices, and real-time Stock Movements.",
      "Built comprehensive Audit Logging and Role-Based Access Control (RBAC) for enterprise compliance.",
    ],
  },
  {
    number: "02",
    title: "Coffee Shop",
    category: "Client",
    col1Top:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171538.png",
    col1Bottom:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796120547/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_172154.png",
    col2Tall:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171553.png",
    liveUrl: "https://github.com/your-username/dms-platform",
    githubUrl: "https://github.com/le-nguyen1911/FullStack_green_academy",
    techStack: ["JavaScript", "React", "RESTful API", "Mysql", "JWT", "RBAC"],
    summary:
      "An enterprise document workflow and collaboration platform enabling teams to upload, version, search, and route sensitive files through multi-stage approval pipelines.",
    highlights: [
      "Engineered fine-grained Role-Based Access Control (RBAC) and JWT authentication for secure document sharing.",
      "Optimized SQL indexing and full-text search to retrieve large document archives quickly.",
      "Automated multi-step approval workflows with status tracking and activity history.",
    ],
  },
  {
    number: "03",
    title: "Cinema Booking App",
    category: "Personal",
    col1Top:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796118917/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165025.png",
    col1Bottom:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796118918/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165030.png",
    col2Tall:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796118918/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_165036.png",
    liveUrl: "https://touch-cinema.vercel.app/",
    githubUrl: "https://github.com/le-nguyen1911/TouchCinema",
    techStack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    summary:
      "A full-stack movie ticket reservation web application allowing users to browse showtimes, pick seats interactively, and complete bookings seamlessly.",
    highlights: [
      "Built an interactive real-time seat map with instant availability updates and reservation locking.",
      "Managed complex booking flow, cart state, and user sessions cleanly with Redux Toolkit.",
      "Designed RESTful backend endpoints in Node.js & MongoDB for showtimes, theaters, and booking history.",
    ],
  },
];
