import { ProjectItem, ServiceItem } from "../types/portfolio";

export const MARQUEE_IMAGES: string[] = [
  // Thay bằng ảnh chụp màn hình dashboard, API docs (Swagger), architecture diagram hoặc UI sản phẩm của bạn
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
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
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1Bottom:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2Tall:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
    liveUrl: "https://github.com/your-username/erp-system",
    summary:
      "Modular monolith ERP covering Purchase, Sales, Inventory, and Audit Logging built with Spring Boot 3, React, PostgreSQL, and Redis — cutting API latency from 800ms to 36ms.",
  },
  {
    number: "02",
    title: "Document Management",
    category: "Client",
    col1Top:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1Bottom:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2Tall:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
    liveUrl: "https://github.com/your-username/dms-platform",
    summary:
      "Enterprise document workflow and role-based permission platform engineered with RESTful APIs, optimized SQL indexing, and automated approval pipelines.",
  },
  {
    number: "03",
    title: "Cinema Booking App",
    category: "Personal",
    col1Top:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1Bottom:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2Tall:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
    liveUrl: "https://github.com/your-username/cinema-booking",
    summary:
      "Full-stack movie ticket reservation system with real-time seat selection, Redux Toolkit state management, Node.js backend, and MongoDB.",
  },
];
