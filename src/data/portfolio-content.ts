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
  email: "trananhq2345@gmail.com",
  linkedin: "https://www.linkedin.com/in/satohjiro/",
  github: "https://github.com/SatohJiro",
  portfolio: "https://satohjiro.github.io/",
  location: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
};

export const summary: Localized = {
  en: "Software Engineer with nearly 4 years of experience building enterprise web products, from NTT Docomo's ahamo mobile service to CRM, HR and wealth management systems. Strongest in React, TypeScript and Vue.js, with hands-on backend work in Spring Boot and FastAPI. Used to delivering against written specifications for Japanese clients. Available to start immediately.",
  vi: "Kỹ sư phần mềm với gần 4 năm kinh nghiệm phát triển sản phẩm web cho doanh nghiệp, từ dịch vụ di động ahamo của NTT Docomo đến hệ thống CRM, nhân sự và quản lý tài sản. Mạnh nhất ở React, TypeScript và Vue.js, đồng thời trực tiếp làm backend với Spring Boot và FastAPI. Quen bàn giao theo tài liệu đặc tả cho khách hàng Nhật Bản. Có thể nhận việc ngay.",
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
    domain: { en: "Telecom for a Japanese client, internal HR", vi: "Viễn thông cho khách hàng Nhật, nhân sự nội bộ" },
    summary: {
      en: "Frontend delivery for a Japanese telecom client, and end-to-end ownership of an internal HR product.",
      vi: "Phát triển frontend cho khách hàng viễn thông Nhật Bản và phụ trách trọn vẹn một sản phẩm nhân sự nội bộ.",
    },
    projects: [
      {
        name: "ahamo (NTT Docomo)",
        caseStudy: "ahamo",
        points: {
          en: [
            "Built responsive, accessible interfaces for plan signup and account management within a micro-frontend architecture.",
            "Clarified requirements, scope and technical feasibility with the Japanese partner team.",
            "Wrote test specifications, technical design documents and user documentation to the client's delivery standards.",
          ],
          vi: [
            "Xây dựng giao diện responsive, dễ tiếp cận cho luồng đăng ký gói cước và quản lý tài khoản trong kiến trúc micro-frontend.",
            "Làm rõ yêu cầu, phạm vi và tính khả thi kỹ thuật cùng đội ngũ đối tác Nhật Bản.",
            "Viết đặc tả kiểm thử, tài liệu thiết kế kỹ thuật và tài liệu người dùng theo tiêu chuẩn bàn giao của khách hàng.",
          ],
        },
        technologies: ["Vue.js", "React", "TypeScript", "Micro-frontend", "CMS Webrelease"],
      },
      {
        name: "Heso HRM",
        caseStudy: "heso-hrm",
        points: {
          en: [
            "Designed and delivered a leave-management MVP in 2 weeks; about 20 internal staff use it.",
            "Built the React frontend and the Spring Boot REST APIs, with access control through Spring Security.",
            "Managed the PostgreSQL schema with Flyway migrations and tested the backend with JUnit 5.",
          ],
          vi: [
            "Thiết kế và triển khai MVP quản lý nghỉ phép trong 2 tuần, khoảng 20 nhân viên nội bộ sử dụng.",
            "Xây dựng frontend React và REST API bằng Spring Boot, phân quyền qua Spring Security.",
            "Quản lý schema PostgreSQL bằng Flyway và kiểm thử backend với JUnit 5.",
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
    summary: {
      en: "Frontend for an enterprise sales platform. Named Rookie of the Year 2024.",
      vi: "Phát triển frontend cho nền tảng bán hàng doanh nghiệp. Đạt danh hiệu Nhân viên mới xuất sắc 2024.",
    },
    projects: [
      {
        name: "Salesforce-CRM",
        caseStudy: "salesforce-crm",
        points: {
          en: [
            "Built reusable React and TypeScript components for enterprise sales workflows.",
            "Restructured state with Redux Toolkit, Zustand and Context API to cut unnecessary re-renders.",
            "Integrated REST APIs with input validation and clear error states.",
          ],
          vi: [
            "Xây dựng component React và TypeScript tái sử dụng cho quy trình bán hàng doanh nghiệp.",
            "Tổ chức lại state với Redux Toolkit, Zustand và Context API để giảm các lần render thừa.",
            "Tích hợp REST API, kiểm tra dữ liệu đầu vào và hiển thị trạng thái lỗi rõ ràng.",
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
    domain: { en: "AI tooling, wealth management, NFT", vi: "Công cụ AI, quản lý tài sản, NFT" },
    summary: {
      en: "Full-stack work across three products, from an award-winning AI tool to enterprise wealth management.",
      vi: "Làm full-stack trên ba sản phẩm, từ công cụ AI đạt giải đến hệ thống quản lý tài sản doanh nghiệp.",
    },
    projects: [
      {
        name: "GPT Code Generator",
        caseStudy: "gpt-code-generator",
        points: {
          en: ["Built a FastAPI and RabbitMQ service that turns prompts into web code with GPT-4. Third place, AI Got Talent 2023."],
          vi: ["Xây dựng dịch vụ FastAPI và RabbitMQ chuyển câu lệnh thành mã web bằng GPT-4. Giải Ba AI Got Talent 2023."],
        },
        technologies: ["Python", "FastAPI", "RabbitMQ", "OpenAI GPT-4 API", "Next.js", "Firebase"],
      },
      {
        name: "GBST Wealth Management",
        points: {
          en: ["Maintained financial modules and built reusable React components for an enterprise wealth platform."],
          vi: ["Bảo trì các module tài chính và xây dựng component React tái sử dụng cho nền tảng quản lý tài sản doanh nghiệp."],
        },
        technologies: ["React", "Java Spring Boot"],
      },
      {
        name: "NFT Marketplaces",
        points: {
          en: ["Built transaction APIs and server-side business logic with NestJS and PostgreSQL."],
          vi: ["Xây dựng API giao dịch và logic nghiệp vụ phía server với NestJS và PostgreSQL."],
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
    title: {
      en: "A leave-management product, designed and delivered in two weeks",
      vi: "Sản phẩm quản\u00a0lý nghỉ\u00a0phép, thiết\u00a0kế và hoàn\u00a0thành trong hai\u00a0tuần",
    },
    role: { en: "Design, frontend and backend", vi: "Thiết kế, frontend và backend" },
    period: "2024–2026",
    context: {
      en: "An internal product where staff manage their leave. I took it from system design to a working MVP.",
      vi: "Sản phẩm nội bộ để nhân viên quản lý nghỉ phép. Tôi phụ trách từ thiết kế hệ thống đến bản MVP hoạt động.",
    },
    points: {
      en: [
        "Structured the backend as a modular monolith: a single deployment, with clear boundaries between modules.",
        "Handled server state with TanStack Query, separate from interface state in React.",
        "Versioned the database schema with Flyway and tested the backend with JUnit 5.",
      ],
      vi: [
        "Tổ chức backend theo modular monolith: triển khai một khối duy nhất, ranh giới giữa các module rõ ràng.",
        "Quản lý server state bằng TanStack Query, tách khỏi state giao diện trong React.",
        "Quản lý phiên bản schema bằng Flyway và kiểm thử backend với JUnit 5.",
      ],
    },
    result: {
      en: "Delivered in 2 weeks and used by about 20 internal staff.",
      vi: "Hoàn thành trong 2 tuần, khoảng 20 nhân viên nội bộ sử dụng.",
    },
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
    title: {
      en: "Plan signup and account screens for a Japanese mobile carrier",
      vi: "Màn hình đăng\u00a0ký gói\u00a0cước và tài\u00a0khoản cho nhà\u00a0mạng Nhật\u00a0Bản",
    },
    role: { en: "Frontend", vi: "Frontend" },
    period: "2024–2026",
    context: {
      en: "ahamo is NTT Docomo's online mobile service. Customers choose a plan and manage their account on the web, on whatever device they have.",
      vi: "ahamo là dịch vụ di động trực tuyến của NTT Docomo. Khách hàng chọn gói cước và quản lý tài khoản trên web, bằng bất kỳ thiết bị nào.",
    },
    points: {
      en: [
        "Built responsive, accessible screens in Vue.js and React as modules of a micro-frontend.",
        "Worked through requirements and feasibility with the Japanese partner team before building.",
        "Wrote the test specifications and design documents that went with the code.",
      ],
      vi: [
        "Xây dựng màn hình responsive, dễ tiếp cận bằng Vue.js và React dưới dạng module của micro-frontend.",
        "Làm rõ yêu cầu và tính khả thi với đội ngũ đối tác Nhật Bản trước khi triển khai.",
        "Viết đặc tả kiểm thử và tài liệu thiết kế đi kèm mã nguồn.",
      ],
    },
    result: {
      en: "Delivered to the client's documentation standards on a public consumer service.",
      vi: "Bàn giao theo tiêu chuẩn tài liệu của khách hàng, trên một dịch vụ công khai cho người dùng cuối.",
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
    title: {
      en: "Reusable components and leaner state for an enterprise CRM",
      vi: "Component tái sử dụng và state gọn hơn cho CRM doanh nghiệp",
    },
    role: { en: "Frontend", vi: "Frontend" },
    period: "2024",
    context: {
      en: "A web CRM for enterprise sales, covering customer tracking, sales workflows and reporting screens.",
      vi: "CRM trên web cho bán hàng doanh nghiệp, gồm theo dõi khách hàng, quy trình bán hàng và màn hình báo cáo.",
    },
    points: {
      en: [
        "Built the shared React and TypeScript components behind the sales workflows.",
        "Restructured state across Redux Toolkit, Zustand and Context API, so fewer components re-render on each change.",
        "Connected the screens to REST APIs, with validation and clear error states.",
      ],
      vi: [
        "Xây dựng bộ component React và TypeScript dùng chung cho các quy trình bán hàng.",
        "Tổ chức lại state giữa Redux Toolkit, Zustand và Context API để mỗi thay đổi kéo theo ít component render lại hơn.",
        "Kết nối màn hình với REST API, có kiểm tra dữ liệu và trạng thái lỗi rõ ràng.",
      ],
    },
    result: {
      en: "Named Rookie of the Year 2024 at Nexus Zone.",
      vi: "Đạt danh hiệu Nhân viên mới xuất sắc 2024 tại Nexus Zone.",
    },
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
    title: {
      en: "From a written prompt to working web code",
      vi: "Từ câu mô tả đến mã web chạy được",
    },
    role: { en: "Full-stack", vi: "Full-stack" },
    period: "2023",
    context: {
      en: "An AI tool: describe a page in plain language, and get web code you can preview and edit.",
      vi: "Công cụ AI: mô tả trang web bằng ngôn ngữ thường ngày và nhận mã nguồn để xem thử, chỉnh sửa.",
    },
    points: {
      en: [
        "Put generation on a RabbitMQ queue, so a slow model call never holds an HTTP request open.",
        "Designed the prompt templates that turn a description into web code with GPT-4.",
        "Built the Next.js interface and stored results in Firebase.",
      ],
      vi: [
        "Đưa việc sinh mã vào hàng đợi RabbitMQ để lời gọi mô hình chậm không giữ HTTP request.",
        "Thiết kế mẫu prompt chuyển mô tả thành mã web với GPT-4.",
        "Xây dựng giao diện Next.js và lưu kết quả trên Firebase.",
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
    description: {
      en: "Role-based workspace for students, lecturers and administrators. Doc2Vec flags topics that mean the same thing in different words.",
      vi: "Phân quyền cho sinh viên, giảng viên và quản trị viên. Doc2Vec phát hiện các đề tài trùng ý dù viết khác câu chữ.",
    },
    technologies: ["React", "Spring Boot", "MySQL", "Doc2Vec"],
  },
  {
    id: "this-site",
    name: { en: "This portfolio", vi: "Trang portfolio này" },
    origin: { en: "Personal, AI-assisted development", vi: "Cá nhân, phát triển với AI hỗ trợ" },
    year: "2026",
    description: {
      en: "Bilingual static site with content rules checked by automated tests and a GitHub Actions release.",
      vi: "Trang tĩnh song ngữ, quy tắc nội dung được kiểm tra tự động và phát hành bằng GitHub Actions.",
    },
    technologies: ["Next.js", "TypeScript", "GitHub Actions"],
    href: "https://github.com/SatohJiro/satohjiro.github.io",
  },
  {
    id: "sudoku",
    name: { en: "Sudoku solver with a genetic algorithm", vi: "Giải Sudoku bằng giải thuật di truyền" },
    origin: { en: "Personal", vi: "Cá nhân" },
    year: "2022",
    description: {
      en: "Encodes a grid as a chromosome and evolves it towards a valid solution.",
      vi: "Mã hóa bảng Sudoku thành nhiễm sắc thể và tiến hóa dần đến lời giải hợp lệ.",
    },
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
    id: "write",
    title: { en: "Agree in writing first", vi: "Thống nhất bằng văn bản trước" },
    text: {
      en: "On ahamo, design documents and test specifications were part of the delivery. I still start there, because a gap costs less on paper than in review.",
      vi: "Ở ahamo, tài liệu thiết kế và đặc tả kiểm thử là một phần của bản bàn giao. Tôi vẫn bắt đầu từ đó, vì sửa lỗ hổng trên giấy rẻ hơn khi đã review code.",
    },
  },
  {
    id: "small",
    title: { en: "Ship the smallest useful version", vi: "Đưa ra bản nhỏ nhất dùng được" },
    text: {
      en: "Heso HRM went from design to an MVP in two weeks as one deployable, with module boundaries that leave room to grow.",
      vi: "Heso HRM đi từ thiết kế đến MVP trong hai tuần với một khối triển khai, còn ranh giới module để dành chỗ mở rộng.",
    },
  },
  {
    id: "automate",
    title: { en: "Automate the repeatable part", vi: "Tự động hóa phần lặp lại" },
    text: {
      en: "I use AI tools and automation for repetitive work, then check the result myself. This site's copy rules, for example, run as tests.",
      vi: "Tôi dùng công cụ AI và tự động hóa cho việc lặp lại, rồi tự kiểm tra kết quả. Ví dụ, quy tắc nội dung của trang này chạy dưới dạng test.",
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
      en: "For frontend work on the Salesforce-CRM project.",
      vi: "Cho phần việc frontend ở dự án Salesforce-CRM.",
    },
  },
  {
    id: "ai-got-talent",
    title: { en: "Third place, AI Got Talent", vi: "Giải Ba AI Got Talent" },
    organization: { en: "TMA Solutions", vi: "TMA Solutions" },
    year: "2023",
    description: { en: "For GPT Code Generator.", vi: "Với sản phẩm GPT Code Generator." },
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
