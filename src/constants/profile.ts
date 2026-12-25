// The two jobs, newest first

export const medilife = {
  role: "Full stack developer",
  company: "MediLife Global",
  place: "Dubai, remote",
  period: "Aug 2026 to now",
  threeD: 17,
  facts: [
    {
      title: "WordPress to Next.js",
      text: "I moved the main site to Next.js and MongoDB, with its own CMS, roles, OTP login and AWS S3.",
    },
    { title: "Speed and search", text: "Less layout shift, WebP images and structured data for Google." },
  ],
  live: ["medilife-global", "medilife-wellness", "bloodtest"], // Health websites, by slug
};

export const xivia = {
  role: "Web developer",
  company: "Xivia Soft",
  place: "Software company",
  period: "Dec 2024 to Jul 2026",
  facts: [
    { title: "Web apps in React", text: "Responsive apps with React, TypeScript, Bootstrap and Material UI." },
    {
      title: "Part of a team",
      text: "I worked with designers and backend developers through Git, and made pages load faster.",
    },
  ],
  tech: ["React", "TypeScript", "JavaScript", "Bootstrap", "Material UI", "Git"],
};

// Months from December 2024 to December 2026, for the time bar
export const months = { total: 25, xivia: 20 };
