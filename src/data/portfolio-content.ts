/**
 * Single source of truth for career facts, used by the homepage and /resume.
 * Rules (checked by tests): no metric or technology without evidence, no
 * current-role wording for finished roles, English and Vietnamese together.
 */
import type {
  Award,
  CaseStudy,
  Experience,
  Localized,
  OtherProject,
  StackGroup,
} from "@/types";

export const contact = {
  phone: "(+84) 98 970 2459",
  email: "anhnguyen01.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/satohjiro/",
  github: "https://github.com/SatohJiro",
  portfolio: "https://satohjiro.github.io/",
  location: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
};

export const summary: Localized = {
  en: "Software Engineer with nearly 4 years of experience in enterprise web development. Strong in frontend with React, TypeScript and Vue.js, with backend experience in Spring Boot and FastAPI. Projects include ahamo for NTT Docomo and CRM, HR and wealth management systems. Available to start immediately.",
  vi: "Kỹ sư phần mềm với gần 4 năm kinh nghiệm phát triển web cho doanh nghiệp. Thế mạnh là frontend với React, TypeScript và Vue.js, có kinh nghiệm backend với Spring Boot và FastAPI. Đã tham gia dự án ahamo của NTT Docomo, các hệ thống CRM, nhân sự và quản lý tài sản. Có thể đi làm ngay.",
};

export const experience: Experience[] = [
  {
    id: "hero-solutions",
    company: "Hero Solutions",
    location: { en: "Phu Nhuan, Ho Chi Minh City", vi: "Phú Nhuận, TP. Hồ Chí Minh" },
    title: { en: "Software Engineer", vi: "Kỹ sư phần mềm" },
    start: "2024-09",
    end: "2026-11",
    dates: { en: "Sep 2024 – Nov 2026", vi: "09/2024 – 11/2026" },
    domain: { en: "Telecom project for a Japanese client, internal HR software", vi: "Dự án viễn thông cho khách hàng Nhật, phần mềm nhân sự nội bộ" },
    summary: { en: "Frontend development for NTT Docomo's ahamo, plus an internal HR application I designed and built.", vi: "Phát triển frontend cho dự án ahamo của NTT Docomo, đồng thời thiết kế và xây dựng phần mềm nhân sự nội bộ." },
    projects: [
      {
        name: "ahamo (NTT Docomo)",
        caseStudy: "ahamo",
        points: {
          en: [
            "Developed responsive, accessible interfaces for plan signup and account management in a micro-frontend architecture.",
            "Worked with the Japanese team to clarify requirements and assess technical feasibility.",
            "Wrote test specifications, technical design documents and user documentation to the client's standards.",
          ],
          vi: [
            "Phát triển giao diện đăng ký gói cước và quản lý tài khoản, responsive và hỗ trợ accessibility, trong kiến trúc micro-frontend.",
            "Trao đổi với phía Nhật để làm rõ yêu cầu và đánh giá tính khả thi về kỹ thuật.",
            "Viết test specification, tài liệu thiết kế kỹ thuật và tài liệu người dùng theo tiêu chuẩn của khách hàng.",
          ],
        },
        technologies: ["Vue.js", "React", "TypeScript", "Micro-frontend", "CMS Webrelease"],
      },
      {
        name: "Heso HRM",
        caseStudy: "heso-hrm",
        points: {
          en: [
            "Designed and built a leave-management MVP in 2 weeks, used by about 20 internal staff.",
            "Developed the React frontend and Spring Boot REST APIs, with authorization in Spring Security.",
            "Managed the PostgreSQL schema with Flyway and tested the backend with JUnit 5.",
          ],
          vi: [
            "Thiết kế và xây dựng MVP quản lý nghỉ phép trong 2 tuần, khoảng 20 nhân viên nội bộ sử dụng.",
            "Phát triển frontend bằng React và REST API bằng Spring Boot, phân quyền với Spring Security.",
            "Quản lý schema PostgreSQL bằng Flyway, viết test backend với JUnit 5.",
          ],
        },
        technologies: ["Java 21", "Spring Boot 3", "PostgreSQL 16", "React 18", "TypeScript", "TanStack Query", "Docker", "AWS S3"],
      },
    ],
  },
  {
    id: "nexus-zone",
    company: "Nexus Zone",
    location: { en: "District 7, Ho Chi Minh City", vi: "Quận 7, TP. Hồ Chí Minh" },
    title: { en: "Frontend Developer", vi: "Lập trình viên Frontend" },
    start: "2024-01",
    end: "2024-09",
    dates: { en: "Jan 2024 – Sep 2024", vi: "01/2024 – 09/2024" },
    domain: { en: "Enterprise CRM", vi: "CRM doanh nghiệp" },
    summary: { en: "Frontend development for a CRM system. Rookie of the Year 2024.", vi: "Phát triển frontend cho hệ thống CRM. Nhân viên mới xuất sắc năm 2024." },
    projects: [
      {
        name: "Salesforce-CRM",
        caseStudy: "salesforce-crm",
        points: {
          en: [
            "Built reusable React and TypeScript components for sales workflows.",
            "Reorganized state with Redux Toolkit, Zustand and Context API to reduce unnecessary re-renders.",
            "Integrated REST APIs, including data validation and error handling.",
          ],
          vi: [
            "Xây dựng các component React, TypeScript dùng lại được cho quy trình bán hàng.",
            "Tổ chức lại state với Redux Toolkit, Zustand và Context API để giảm re-render không cần thiết.",
            "Tích hợp REST API, kiểm tra dữ liệu và xử lý lỗi trên giao diện.",
          ],
        },
        technologies: ["React", "TypeScript", "Redux Toolkit", "Zustand", "Context API"],
      },
    ],
  },
  {
    id: "tma-solutions",
    company: "TMA Solutions",
    location: { en: "District 12, Ho Chi Minh City", vi: "Quận 12, TP. Hồ Chí Minh" },
    title: { en: "Full-Stack Developer", vi: "Lập trình viên Full-Stack" },
    start: "2023-01",
    end: "2023-12",
    dates: { en: "Jan 2023 – Dec 2023", vi: "01/2023 – 12/2023" },
    domain: { en: "AI tool, wealth management, NFT", vi: "Công cụ AI, quản lý tài sản, NFT" },
    summary: { en: "Frontend and backend work on three projects: an AI tool, a wealth management system and NFT marketplaces.", vi: "Tham gia cả frontend và backend trong ba dự án: công cụ AI, hệ thống quản lý tài sản và sàn NFT." },
    projects: [
      {
        name: "GPT Code Generator",
        caseStudy: "gpt-code-generator",
        points: {
          en: [
            "Developed a tool that generates web code from prompts with GPT-4, using FastAPI and RabbitMQ. Third place, AI Got Talent 2023.",
          ],
          vi: [
            "Phát triển công cụ sinh mã web từ prompt với GPT-4, dùng FastAPI và RabbitMQ. Giải Ba AI Got Talent 2023.",
          ],
        },
        technologies: ["Python", "FastAPI", "RabbitMQ", "OpenAI GPT-4 API", "Next.js", "Firebase"],
      },
      {
        name: "GBST Wealth Management",
        points: {
          en: [
            "Maintained financial modules and built reusable React components.",
          ],
          vi: [
            "Bảo trì các module tài chính và xây dựng component React dùng lại được.",
          ],
        },
        technologies: ["React", "Java Spring Boot"],
      },
      {
        name: "NFT Marketplaces",
        points: {
          en: [
            "Developed transaction APIs and server-side business logic with NestJS and PostgreSQL.",
          ],
          vi: [
            "Phát triển API giao dịch và xử lý nghiệp vụ phía server với NestJS, PostgreSQL.",
          ],
        },
        technologies: ["NestJS", "PostgreSQL", "Next.js", "Solidity"],
      },
    ],
  },
];

const interfaceLayer: Localized = { en: "Interface", vi: "Giao diện" };
const serviceLayer: Localized = { en: "Services", vi: "Dịch vụ" };
const dataLayer: Localized = { en: "Data", vi: "Dữ liệu" };
const deliveryLayer: Localized = { en: "Delivery", vi: "Bàn giao" };

export const caseStudies: CaseStudy[] = [
  {
    id: "heso-hrm",
    name: "Heso HRM",
    company: "Hero Solutions",
    title: { en: "Internal leave-management application", vi: "Phần mềm quản lý nghỉ phép nội bộ" },
    role: { en: "Design, frontend and backend", vi: "Thiết kế, frontend và backend" },
    period: "2024–2026",
    context: { en: "I designed the system and built both the frontend and the backend. The MVP took 2 weeks.", vi: "Tôi thiết kế hệ thống và làm cả frontend lẫn backend. Bản MVP hoàn thành trong 2 tuần." },
    points: {
      en: [
        "The backend is a modular monolith in Java 21 and Spring Boot 3, with authorization in Spring Security.",
        "The frontend uses React and TypeScript, with TanStack Query for data from the API.",
        "The PostgreSQL schema is managed with Flyway, and the backend is tested with JUnit 5.",
      ],
      vi: [
        "Backend theo kiến trúc modular monolith với Java 21 và Spring Boot 3, phân quyền bằng Spring Security.",
        "Frontend dùng React, TypeScript và quản lý dữ liệu từ API với TanStack Query.",
        "Schema PostgreSQL được quản lý bằng Flyway, backend có test với JUnit 5.",
      ],
    },
    result: { en: "Used by about 20 internal staff.", vi: "Khoảng 20 nhân viên nội bộ sử dụng." },
    layers: [
      {
        label: interfaceLayer,
        nodes: [
          { name: "React 18, TypeScript", mine: true },
          { name: "TanStack Query", mine: true },
        ],
        link: { en: "REST, guarded by Spring Security", vi: "REST, bảo vệ bởi Spring Security" },
      },
      {
        label: serviceLayer,
        nodes: [
          { name: { en: "Spring Boot 3 modular monolith", vi: "Modular monolith Spring Boot 3" }, mine: true },
          { name: "Java 21", mine: true },
        ],
        link: { en: "Spring Data JPA", vi: "Spring Data JPA" },
      },
      {
        label: dataLayer,
        nodes: [
          { name: { en: "PostgreSQL 16, Flyway migrations", vi: "PostgreSQL 16, migration bằng Flyway" }, mine: true },
          { name: "AWS S3", mine: true },
        ],
      },
      {
        label: deliveryLayer,
        nodes: [
          { name: "Docker", mine: true },
          { name: "JUnit 5", mine: true },
        ],
      },
    ],
  },
  {
    id: "ahamo",
    name: "ahamo, NTT Docomo",
    company: "Hero Solutions",
    title: { en: "Plan signup and account management for ahamo", vi: "Đăng ký gói cước và quản lý tài khoản trên ahamo" },
    role: { en: "Frontend", vi: "Frontend" },
    period: "2024–2026",
    context: { en: "ahamo is NTT Docomo's online mobile service in Japan. I worked on the frontend for plan signup and account management.", vi: "ahamo là dịch vụ di động trực tuyến của NTT Docomo tại Nhật Bản. Tôi tham gia phát triển frontend cho phần đăng ký gói cước và quản lý tài khoản." },
    points: {
      en: [
        "Developed responsive, accessible interfaces with Vue.js and React in a micro-frontend architecture.",
        "Discussed requirements and technical feasibility with the Japanese team.",
        "Wrote test specifications, design documents and user documentation to the client's standards.",
      ],
      vi: [
        "Phát triển giao diện responsive, hỗ trợ accessibility bằng Vue.js và React trong kiến trúc micro-frontend.",
        "Trao đổi với phía Nhật về yêu cầu và tính khả thi kỹ thuật.",
        "Viết test specification, tài liệu thiết kế và tài liệu người dùng theo tiêu chuẩn của khách hàng.",
      ],
    },
    layers: [
      {
        label: interfaceLayer,
        nodes: [
          { name: { en: "Plan signup", vi: "Đăng ký gói cước" }, mine: true },
          { name: { en: "Account management", vi: "Quản lý tài khoản" }, mine: true },
          { name: { en: "Other feature modules", vi: "Các module tính năng khác" }, mine: false },
        ],
        link: { en: "Micro-frontend integration", vi: "Tích hợp micro-frontend" },
      },
      {
        label: { en: "Publishing", vi: "Phát hành" },
        nodes: [{ name: "CMS Webrelease", mine: false }],
      },
      {
        label: deliveryLayer,
        nodes: [
          { name: { en: "Test specifications", vi: "Đặc tả kiểm thử" }, mine: true },
          { name: { en: "Design documents", vi: "Tài liệu thiết kế" }, mine: true },
        ],
      },
    ],
    href: "https://ahamo.com",
  },
  {
    id: "salesforce-crm",
    name: "Salesforce-CRM",
    company: "Nexus Zone",
    title: { en: "Frontend for an enterprise CRM", vi: "Frontend cho hệ thống CRM doanh nghiệp" },
    role: { en: "Frontend", vi: "Frontend" },
    period: "2024",
    context: { en: "A web CRM covering customer tracking, sales workflows and reports.", vi: "Hệ thống CRM trên web, gồm theo dõi khách hàng, quy trình bán hàng và báo cáo." },
    points: {
      en: [
        "Built React and TypeScript components that are reused across sales workflows.",
        "Reorganized state with Redux Toolkit, Zustand and Context API to reduce unnecessary re-renders.",
        "Integrated REST APIs, including data validation and error handling.",
      ],
      vi: [
        "Xây dựng các component React, TypeScript dùng chung cho quy trình bán hàng.",
        "Tổ chức lại state với Redux Toolkit, Zustand và Context API để giảm re-render không cần thiết.",
        "Tích hợp REST API, kiểm tra dữ liệu và xử lý lỗi trên giao diện.",
      ],
    },
    result: { en: "Rookie of the Year 2024, Nexus Zone.", vi: "Nhân viên mới xuất sắc năm 2024 tại Nexus Zone." },
    layers: [
      {
        label: interfaceLayer,
        nodes: [
          { name: { en: "Shared React components", vi: "Component React dùng chung" }, mine: true },
          { name: { en: "Sales workflow screens", vi: "Màn hình quy trình bán hàng" }, mine: true },
        ],
        link: { en: "Shared state", vi: "State dùng chung" },
      },
      {
        label: { en: "State", vi: "State" },
        nodes: [
          { name: "Redux Toolkit", mine: true },
          { name: "Zustand", mine: true },
          { name: "Context API", mine: true },
        ],
        link: { en: "REST", vi: "REST" },
      },
      { label: serviceLayer, nodes: [{ name: { en: "CRM APIs", vi: "API của CRM" }, mine: false }] },
    ],
  },
  {
    id: "gpt-code-generator",
    name: "GPT Code Generator",
    company: "TMA Solutions",
    title: { en: "Generating web code from prompts", vi: "Công cụ sinh mã web từ prompt" },
    role: { en: "Full-stack", vi: "Full-stack" },
    period: "2023",
    context: { en: "Users describe a web page, the system generates the code with GPT-4, and they can preview and edit it.", vi: "Người dùng mô tả trang web, hệ thống sinh mã bằng GPT-4 rồi cho xem thử và chỉnh sửa." },
    points: {
      en: [
        "Developed the FastAPI backend, with RabbitMQ handling generation requests asynchronously.",
        "Wrote the prompt templates and integrated the GPT-4 API.",
        "Built the interface with Next.js and stored data in Firebase.",
      ],
      vi: [
        "Phát triển backend với FastAPI, dùng RabbitMQ để xử lý bất đồng bộ các yêu cầu sinh mã.",
        "Viết prompt mẫu và tích hợp GPT-4 API.",
        "Xây dựng giao diện bằng Next.js, lưu dữ liệu trên Firebase.",
      ],
    },
    result: { en: "Third place, AI Got Talent 2023.", vi: "Giải Ba AI Got Talent 2023." },
    layers: [
      {
        label: interfaceLayer,
        nodes: [{ name: { en: "Next.js prompt and preview", vi: "Next.js: nhập mô tả, xem thử" }, mine: true }],
        link: { en: "REST", vi: "REST" },
      },
      {
        label: serviceLayer,
        nodes: [
          { name: "Python FastAPI", mine: true },
          { name: { en: "RabbitMQ job queue", vi: "Hàng đợi RabbitMQ" }, mine: true },
        ],
        link: { en: "Asynchronous jobs", vi: "Tác vụ bất đồng bộ" },
      },
      {
        label: { en: "Model and data", vi: "Mô hình và dữ liệu" },
        nodes: [
          { name: "OpenAI GPT-4 API", mine: false },
          { name: "Firebase", mine: true },
        ],
      },
    ],
  },
];

export const otherProjects: OtherProject[] = [
  {
    id: "thesis",
    name: { en: "Thesis management system", vi: "Hệ thống quản lý luận văn tốt nghiệp" },
    origin: { en: "Graduation project, Nong Lam University", vi: "Đồ án tốt nghiệp, ĐH Nông Lâm TP.HCM" },
    year: "2023",
    description: { en: "Thesis management with separate roles for students, lecturers and administrators. Uses Doc2Vec to detect overlapping topics.", vi: "Quản lý luận văn với phân quyền cho sinh viên, giảng viên và quản trị viên. Dùng Doc2Vec để phát hiện đề tài trùng lặp về nội dung." },
    technologies: ["React", "Spring Boot", "MySQL", "Doc2Vec"],
  },
  {
    id: "this-site",
    name: { en: "This portfolio", vi: "Trang portfolio này" },
    origin: { en: "Personal project, built with AI assistance", vi: "Dự án cá nhân, có sử dụng AI hỗ trợ" },
    year: "2026",
    description: { en: "Static site in English and Vietnamese, built and deployed with GitHub Actions.", vi: "Trang tĩnh song ngữ Việt - Anh, build và deploy bằng GitHub Actions." },
    technologies: ["Next.js", "TypeScript", "GitHub Actions"],
    href: "https://github.com/SatohJiro/satohjiro.github.io",
  },
  {
    id: "sudoku",
    name: { en: "Sudoku solver with a genetic algorithm", vi: "Giải Sudoku bằng giải thuật di truyền" },
    origin: { en: "Personal project", vi: "Dự án cá nhân" },
    year: "2022",
    description: { en: "Solves Sudoku puzzles with a genetic algorithm written in Java.", vi: "Chương trình Java giải Sudoku bằng giải thuật di truyền." },
    technologies: ["Java"],
    href: "https://github.com/SatohJiro/Genetic_algorithm_SudokuGame",
  },
];

/** Columns of the skills matrix, newest first. */
export const matrixProjects: { id: string; name: Localized | string }[] = [
  { id: "heso", name: "Heso HRM" },
  { id: "ahamo", name: "ahamo" },
  { id: "crm", name: "CRM" },
  { id: "gpt", name: "GPT Code Gen" },
  { id: "gbst", name: "GBST Wealth" },
  { id: "nft", name: "NFT Market" },
  { id: "thesis", name: { en: "Thesis", vi: "Luận văn" } },
];

export const stackMatrix: StackGroup[] = [
  {
    id: "interface",
    label: interfaceLayer,
    rows: [
      { name: "React", projects: ["heso", "ahamo", "crm", "gbst", "thesis"] },
      { name: "TypeScript", projects: ["heso", "ahamo", "crm"] },
      { name: "Next.js", projects: ["gpt", "nft"] },
      { name: "Vue.js", projects: ["ahamo"] },
      { name: "Micro-frontend", projects: ["ahamo"] },
    ],
  },
  {
    id: "state",
    label: { en: "State", vi: "State" },
    rows: [
      { name: "TanStack Query", projects: ["heso"] },
      { name: "Redux Toolkit", projects: ["crm"] },
      { name: "Zustand", projects: ["crm"] },
      { name: "Context API", projects: ["crm"] },
    ],
  },
  {
    id: "services",
    label: serviceLayer,
    rows: [
      { name: "Java Spring Boot", projects: ["heso", "gbst", "thesis"] },
      { name: "Python FastAPI", projects: ["gpt"] },
      { name: "NestJS", projects: ["nft"] },
      { name: "RabbitMQ", projects: ["gpt"] },
      { name: "OpenAI GPT-4 API", projects: ["gpt"] },
    ],
  },
  {
    id: "data",
    label: dataLayer,
    rows: [
      { name: "PostgreSQL", projects: ["heso", "nft"] },
      { name: "MySQL", projects: ["thesis"] },
      { name: "Firebase", projects: ["gpt"] },
      { name: "AWS S3", projects: ["heso"] },
    ],
  },
  {
    id: "delivery",
    label: deliveryLayer,
    rows: [
      { name: "Docker", projects: ["heso"] },
      { name: "JUnit 5", projects: ["heso"] },
      { name: "CMS Webrelease", projects: ["ahamo"] },
    ],
  },
];

export const alsoUsed = ["SCSS", "Tailwind CSS", "Ant Design", "Material UI", "Express", "Supabase", "MongoDB", "Vite", "Git", "Postman", "Figma"];

export const resumeSkills: { label: Localized; items: string[] }[] = [
  {
    label: { en: "Frontend", vi: "Frontend" },
    items: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "Vue.js", "Micro-frontend", "Redux Toolkit", "Zustand", "TanStack Query", "HTML5", "CSS3/SCSS"],
  },
  {
    label: { en: "Backend", vi: "Backend" },
    items: ["Java Spring Boot", "Spring Security", "Python FastAPI", "NestJS", "RabbitMQ", "REST APIs", "OpenAI API"],
  },
  {
    label: { en: "Data and tools", vi: "Dữ liệu và công cụ" },
    items: ["PostgreSQL", "MySQL", "Flyway", "Firebase", "AWS S3", "Docker", "Git", "JUnit 5", "Figma"],
  },
];

export const practices: { id: string; title: Localized; text: Localized }[] = [
  {
    id: "requirements",
    title: { en: "Clarify requirements early", vi: "Làm rõ yêu cầu từ đầu" },
    text: {
      en: "ahamo required test specifications and design documents, so I am used to writing things down and agreeing on them before I code.",
      vi: "Dự án ahamo yêu cầu đầy đủ test specification và tài liệu thiết kế, nên tôi quen viết ra và thống nhất trước khi code.",
    },
  },
  {
    id: "simple",
    title: { en: "Keep the architecture simple", vi: "Giữ kiến trúc đơn giản" },
    text: {
      en: "Heso HRM is a modular monolith. That was enough for an internal application, and the MVP was ready in 2 weeks.",
      vi: "Heso HRM là một modular monolith. Với một ứng dụng nội bộ, như vậy là đủ, và bản MVP hoàn thành trong 2 tuần.",
    },
  },
  {
    id: "ai",
    title: { en: "Use AI, and check its output", vi: "Dùng AI và tự kiểm tra kết quả" },
    text: {
      en: "I use AI tools to speed up repetitive work. I still review the code and take responsibility for it.",
      vi: "Tôi dùng công cụ AI để làm nhanh những việc lặp lại. Code vẫn do tôi review và chịu trách nhiệm.",
    },
  },
];

export const education = {
  school: { en: "Nong Lam University, Ho Chi Minh City", vi: "Trường Đại học Nông Lâm TP. Hồ Chí Minh" },
  degree: {
    en: "Engineer's degree in Information Technology, Software Engineering",
    vi: "Kỹ sư Công nghệ thông tin, chuyên ngành Kỹ thuật phần mềm",
  },
  years: "2019 – 2023",
  gpa: "3.6/4.0",
};

export const awards: Award[] = [
  {
    id: "rookie",
    title: { en: "Rookie of the Year", vi: "Nhân viên mới xuất sắc" },
    organization: { en: "Nexus Zone", vi: "Nexus Zone" },
    year: "2024",
    description: {
      en: "For work on the Salesforce-CRM project.",
      vi: "Ghi nhận đóng góp trong dự án Salesforce-CRM.",
    },
  },
  {
    id: "ai-got-talent",
    title: { en: "Third place, AI Got Talent", vi: "Giải Ba AI Got Talent" },
    organization: { en: "TMA Solutions", vi: "TMA Solutions" },
    year: "2023",
    description: { en: "Project: GPT Code Generator.", vi: "Dự án GPT Code Generator." },
  },
  {
    id: "valedictorian",
    title: { en: "Valedictorian, Information Technology", vi: "Thủ khoa ngành Công nghệ thông tin" },
    organization: { en: "Nong Lam University", vi: "Trường Đại học Nông Lâm TP.HCM" },
    year: "2023",
    description: {
      en: "First in the 2019–2023 cohort. Certificate of Merit from the University President, Decision No. 4478/QĐ-ĐHNL-CTSV.",
      vi: "Đứng đầu khóa 2019–2023. Giấy khen của Hiệu trưởng, Quyết định số 4478/QĐ-ĐHNL-CTSV.",
    },
  },
];
