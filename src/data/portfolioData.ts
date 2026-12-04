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
      "Java 21",
      "Spring Boot 3",
      "Spring Security",
      "Spring Data JPA",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Flyway",
    ],

    summary:
      "A full-stack Enterprise Resource Planning (ERP) system built with a Modular Monolith architecture to centralize business operations. The platform integrates authentication, customer and supplier management, inventory control, purchasing, sales, and order processing into a unified system with transactional data consistency, role-based authorization, and optimized database performance.",

    highlights: [
      "Designed a Modular Monolith architecture with domain-oriented modules including Authentication, Customer, Supplier, Inventory, Order, and Notification, following Controller-Service-Repository separation.",
      "Implemented secure authentication and Role-Based Access Control (RBAC) with USER, MANAGER, and ADMIN roles, supporting permission-based access to business operations.",
      "Developed inventory management and stock transfer workflows with transactional consistency, warehouse-level stock tracking, and real-time stock movement records.",
      "Integrated Redis read-through caching and database query optimization, reducing API response latency from 677ms to 32ms in the measured benchmark.",
      "Implemented PostgreSQL database versioning and schema management using Flyway migrations, with Hibernate schema validation.",
      "Containerized application infrastructure using Docker and deployed the backend and frontend to cloud hosting platforms.",
    ],
  },

  {
    number: "02",
    title: "Coffee Shop Management System",
    category: "Client",

    col1Top:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171538.png",
    col1Bottom:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796120547/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_172154.png",
    col2Tall:
      "https://res.cloudinary.com/cazfzek5/image/upload/v1796120344/%E1%BA%A2nh_ch%E1%BB%A5p_m%C3%A0n_h%C3%ACnh_2026-12-01_171553.png",

    liveUrl: "https://full-stack-green-academy.vercel.app",
    githubUrl: "https://github.com/le-nguyen1911/FullStack_green_academy",

    techStack: [
      "JavaScript",
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MySQL",
      "RESTful API",
      "JWT",
      "RBAC",
      "Cloudinary",
      "Tailwind CSS",
    ],

    summary:
      "A full-stack Coffee Shop Management and E-commerce platform designed to manage coffee products, customer accounts, orders, and business operations. The system provides separate interfaces for customers, managers, and administrators, with secure authentication, role-based permissions, product management, order processing, and review moderation.",

    highlights: [
      "Developed RESTful APIs using Node.js and Express.js, with MySQL and mysql2/promise for relational database operations without an ORM.",
      "Implemented JWT authentication with access tokens, HttpOnly refresh token cookies, password reset via email OTP, and account status management.",
      "Built Role-Based Access Control (RBAC) for SUPER_ADMIN, ADMIN, MANAGER, STAFF_SALE, and CUSTOMER, with protected routes and permission-based management.",
      "Developed management features for products, categories, brands, users, orders, reviews, and dashboard statistics.",
      "Integrated Cloudinary for product image uploads and implemented review moderation with approval and hiding workflows.",
      "Managed frontend authentication, product, review, and cart states using Redux Toolkit, with Axios for API communication.",
    ],
  },

  {
    number: "03",
    title: "TouchCinema - Cinema Booking System",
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
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "RESTful API",
    ],

    summary:
      "A full-stack online cinema ticket booking application that allows users to discover movies, explore cinema schedules, select seats through an interactive seating interface, and manage their reservations. The platform provides a complete booking experience supported by a RESTful backend and centralized frontend state management.",

    highlights: [
      "Developed an interactive cinema seat selection interface with seat availability visualization and reservation locking to support the booking process.",
      "Designed RESTful APIs using Node.js and Express.js to manage movies, cinemas, theaters, showtimes, bookings, and user-related operations.",
      "Integrated MongoDB for managing application data and supporting booking history and reservation workflows.",
      "Implemented JWT-based authentication and managed application state, user sessions, booking flows, and cart-related data using Redux Toolkit.",
      "Built responsive user interfaces with React and Tailwind CSS to provide a consistent booking experience across devices.",
      "Integrated payment workflow support and tested the VNPAY payment flow.",
    ],
  },
];
