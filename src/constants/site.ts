export const site = {
  name: "Najeeb Ullah",
  role: "Full Stack and 3D Web Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-seven-tau-28.vercel.app",
  description:
    "Najeeb Ullah designs and builds 3D websites and full stack web apps with Next.js, React, Three.js, Node.js and MongoDB. See 27 projects, from a Dubai healthcare group to jewellery, property and point-of-sale software.",
  email: "najeeb13750@gmail.com",
  phone: "+92 349 0302906",
  whatsapp: "https://wa.me/923490302906",
  resume: "/assets/files/NajeebResume.pdf",
  // Public key: Web3Forms uses it to know where to deliver the message
  formKey: "59dbb9fc-fbaa-40a5-b317-8431da2f6463",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/najeeb-ullah-0b771b35a" },
    { label: "GitHub", href: "https://github.com/Najeeb222" },
    { label: "Facebook", href: "https://www.facebook.com/mian.syed.najeeb.ullah" },
  ],
  nav: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
