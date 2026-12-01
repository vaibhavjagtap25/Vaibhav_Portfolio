export const profile = {
  name: "Vaibhav Jagtap",
  role: "Software Engineer",
  location: "Ahilyanagar, Maharashtra, India",
  experience: "2.6+ years",
  email: "vaibhavjagtap0925@gmail.com",
  phone: "+91 7414907485",
  linkedin: "https://linkedin.com/in/vaibhav-jagtapb91265227",
  github: "https://github.com/vaibhavjagtap25",
};

export const skills = [
  { group: "Frontend", items: ["React.js", "JavaScript (ES6+)", "TypeScript", "Redux Toolkit", "React Hooks", "React Router", "Tailwind CSS", "Material UI", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Node.js", "NestJS", "REST API Development", ".NET API Integration", "JWT Authentication", "Authorization", "RBAC"] },
  { group: "Database", items: ["PostgreSQL", "MySQL", "SQL"] },
  { group: "Tools & Practices", items: ["Git", "GitHub", "Axios", "TanStack Query", "Postman", "Swagger", "Responsive UI", "Agile"] },
];

export const projects = [
  {
    name: "SoulForge",
    type: "Manufacturing Management Platform",
    period: "Current project",
    description: "A manufacturing ERP platform that supports the business journey from raw-material purchasing and inventory through work orders, production, packing, sales and billing.",
    contributions: [
      "Build reusable React components and responsive interfaces with Tailwind CSS.",
      "Develop and integrate REST APIs using NestJS and PostgreSQL.",
      "Work across purchase, raw materials, inventory, production, work orders, packing and sales workflows.",
      "Implement form validation, loading and error states, and business-focused UI flows.",
      "Contribute to multi-tenant functionality with customer-wise data separation.",
    ],
    stack: ["React.js", "Tailwind CSS", "NestJS", "PostgreSQL", "REST APIs"],
    accent: "violet",
  },
  {
    name: "CeleriQ ERP",
    type: "Enterprise Resource Planning",
    period: "Helixware Solution Pvt. Ltd.",
    description: "An enterprise ERP application used by 50+ users across Sales, Purchase, Inventory, Production, Banking and Finance operations.",
    contributions: [
      "Developed and maintained frontend modules using React.js and Material UI.",
      "Integrated .NET REST APIs using Axios, including shared request configuration and token handling.",
      "Built data-heavy screens with server-side pagination and debounced search.",
      "Worked with reusable hooks, context, memoization and form validation patterns.",
      "Supported role-based access control and production issue resolution.",
    ],
    stack: ["React.js", "Material UI", "JavaScript", "Axios", ".NET REST APIs"],
    accent: "mint",
  },
  {
    name: "ORP Workshop",
    type: "Workshop Management System",
    period: "Internship project",
    description: "A workshop management application covering inventory, customer service, quotations and invoicing through responsive React.js interfaces and .NET REST APIs.",
    contributions: [
      "Built features for inventory, customer service, quotations and invoice workflows.",
      "Integrated frontend screens with .NET REST APIs.",
      "Implemented reusable forms and responsive layouts for operational users.",
    ],
    stack: ["React.js", ".NET REST APIs", "JavaScript", "Bootstrap"],
    accent: "violet",
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Soulsoft Infotech Pvt. Ltd.",
    // location: "Ahilyanagar, Maharashtra",
    period: "Jun 2026 – Present",
    summary: "Developing manufacturing ERP features across purchase, inventory, production, work orders, packing, sales and billing using React.js, Tailwind CSS, NestJS and PostgreSQL.",
  },
  {
    role: "Software Engineer",
    company: "Helixware Solution Pvt. Ltd.",
    // location: "Ahilyanagar, Maharashtra",
    period: "Jun 2024 – Jul 2026",
    summary: "Built and maintained enterprise ERP features for 50+ users across sales, purchase, inventory, finance and banking modules using React.js and .NET REST APIs.",
  },
  {
    role: "Software Engineer Intern",
    company: "AtoZ IT HUB",
    // location: "Ahmednagar, Maharashtra",
    period: "Nov 2023 – Apr 2024",
    summary: "Built React.js, Node.js and NestJS features, including 15+ REST APIs for authentication, data retrieval and business logic.",
  },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", institute: "IBMRD, SPPU University", period: "2022 – 2024", result: "First Class with Distinction" },
  { degree: "B.Sc. Computer Science", institute: "Pemraj Sarda College, SPPU University", period: "2019 – 2022", result: "First Class with Distinction" },
];
