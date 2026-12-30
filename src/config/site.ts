export const siteConfig = {
  name: "Nguyen Tran Anh (SatohJiro)",
  vietnameseName: "Nguyễn Trần Anh",
  title: "Nguyen Tran Anh | Software Engineer",
  vietnameseTitle: "Nguyễn Trần Anh | Kỹ sư phần mềm",
  description: "Software engineer in Ho Chi Minh City with nearly 4 years of enterprise web development. React, Vue.js, TypeScript, Spring Boot and FastAPI. Projects include ahamo for NTT Docomo.",
  vietnameseDescription: "Kỹ sư phần mềm tại TP. Hồ Chí Minh, gần 4 năm kinh nghiệm phát triển web cho doanh nghiệp với React, Vue.js, TypeScript, Spring Boot và FastAPI. Đã tham gia dự án ahamo của NTT Docomo.",
  url: "https://satohjiro.github.io",
  ogImage: "https://satohjiro.github.io/og-image.png",
  links: {
    github: "https://github.com/SatohJiro",
    linkedin: "https://www.linkedin.com/in/satohjiro/",
    portfolio: "https://satohjiro.github.io/",
    email: "mailto:anhnguyen01.dev@gmail.com",
    phone: "tel:+84989702459",
  },
  contact: {
    email: "anhnguyen01.dev@gmail.com",
    phone: "(+84) 98 970 2459",
    displayPhone: "0989 702 459",
    locationVi: "TP. Hồ Chí Minh, Việt Nam",
    locationEn: "Ho Chi Minh City, Vietnam",
  },
  navItems: [
    { id: "projects", href: "#projects", label: { en: "Projects", vi: "Dự án" }, icon: "Layers" },
    { id: "experience", href: "#experience", label: { en: "Experience", vi: "Kinh nghiệm" }, icon: "Briefcase" },
    { id: "skills", href: "#skills", label: { en: "Skills", vi: "Kỹ năng" }, icon: "Cpu" },
    { id: "about", href: "#about", label: { en: "How I work", vi: "Cách làm việc" }, icon: "User" },
    { id: "contact", href: "#contact", label: { en: "Contact", vi: "Liên hệ" }, icon: "Mail" },
  ],
};

export const resumePath = { en: "/resume/", vi: "/resume/vi/" } as const;
