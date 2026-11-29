// ============================================================
// ALL SITE CONTENT LIVES HERE — edit text without touching components.
// ============================================================

export const profile = {
  name: "Rohanul Islam",
  role: "Finance Graduate | Frontend Developer | AI Automation Enthusiast",
  intro: "I blend finance know-how with code and automation to make work faster and more accurate.",
  location: "Mirpur, Dhaka - 1206, Bangladesh",
  email: "rohanulislamfahem@gmail.com",
  phone: "+880 1869376390",
  linkedin: "https://linkedin.com/in/rohanul-islam/",
  bio: "Finance graduate with a strong foundation in financial operations, accounting, and data analysis. Skilled in Excel, AI tools, automation, and front-end development — focused on improving accuracy and efficiency through technology.",
  // REPLACE PHOTO: put an image URL here (e.g. "/me.jpg" placed in /public). Leave "" to show the placeholder.
  photo: "/profile.jpeg",
};

export const quickFacts = [
  { label: "Location", value: "Dhaka, Bangladesh" },
  { label: "Education", value: "Bachelor's in Financial Management" },
  { label: "Focus", value: "Finance + Automation + Frontend" },
];

export const experience = [
  {
    company: "Digital Growth Venture (DGV)",
    role: "AI Development",
    location: "Remote, UK",
    period: "May 2025 – Aug 2025",
    points: [
      "Built n8n automation workflows to streamline business processes",
      "Developed AI-powered workflow solutions integrating APIs and business tools",
      "Created a growth analytics dashboard to monitor key business and marketing metrics",
      "Automated data collection, processing, and reporting",
    ],
  },
  {
    company: "Sundarban Courier Service",
    role: "Finance Staff (Intern)",
    location: "Dhaka, Bangladesh",
    period: "Oct 2026 – Mar 2027",
    points: [
      "Maintained and updated financial and transaction records",
      "Collected, organized, and verified financial and operational data",
      "Prepared Excel-based reports and records",
      "Assisted with daily accounting, documentation, and financial administration",
    ],
  },
];

export const education = [
  { degree: "Bachelor's Degree in Financial Management", grade: "CGPA 3.40/4.00", school: "Bangladesh Navy College, Dhaka", year: "2026" },
  { degree: "Higher Secondary Certificate (HSC), Business Studies", grade: "GPA 4.00/5.00", school: "Bhashantek School & College, Dhaka", year: "2020" },
  { degree: "Secondary School Certificate (SSC), Business Studies", grade: "GPA 3.78/5.00", school: "", year: "2018" },
];

// icon names map to lucide icons in Skills.tsx
export const skills = [
  { group: "Finance", icon: "landmark", items: ["Financial Administration", "Tax Documentation", "Data Reconciliation", "Financial Reporting", "Accounting", "Invoice Processing", "Document Management"] },
  { group: "Financial Software", icon: "sheet", items: ["QuickBooks", "MS Excel (PivotTables, VLOOKUP, Macros)", "MS PowerPoint"] },
  { group: "Frontend", icon: "code", items: ["JavaScript (ES6+)", "React.js", "Redux", "Context API", "Tailwind CSS", "Responsive Design"] },
  { group: "Automation & Integration", icon: "workflow", items: ["n8n", "REST APIs", "JSON", "Webhooks", "AJAX"] },
  { group: "Tools", icon: "wrench", items: ["Git (GitHub/GitLab)", "Figma", "npm", "Webpack", "Chrome DevTools", "Agile"] },
] as const;

// ADD PROJECTS: copy one object below and edit it. image can be a URL or "" for a placeholder.
export const projects = [
  { title: "Project One", description: "Short description of what this project does and the problem it solves.", tags: ["React", "Tailwind"], image: "", link: "#" },
  { title: "Project Two", description: "An automation workflow that saves hours of manual work every week.", tags: ["n8n", "REST APIs"], image: "", link: "#" },
  { title: "Project Three", description: "A finance dashboard turning raw data into clear, actionable reports.", tags: ["Excel", "JavaScript"], image: "", link: "#" },
];
