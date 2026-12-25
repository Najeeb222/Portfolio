"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { near } from "./near";

// The sections below the first screen. Their code is started when the visitor begins to scroll.
const AboutCode = dynamic(() => near("about", 1).then(() => import("./About/About")));
const SkillsCode = dynamic(() => near("skills", 2).then(() => import("./Skills/Skills")));
const ProjectsCode = dynamic(() => near("projects", 3).then(() => import("./Projects/Projects")));
const ExperienceCode = dynamic(() => near("experience", 4).then(() => import("./Experience/Experience")));
const ContactCode = dynamic(() => near("contact", 5).then(() => import("./ContactWithMe/ContactWithMe")));

export const About = () => (
  <Suspense>
    <AboutCode />
  </Suspense>
);
export const Skills = () => (
  <Suspense>
    <SkillsCode />
  </Suspense>
);
export const Projects = () => (
  <Suspense>
    <ProjectsCode />
  </Suspense>
);
export const Experience = () => (
  <Suspense>
    <ExperienceCode />
  </Suspense>
);
export const ContactWithMe = () => (
  <Suspense>
    <ContactCode />
  </Suspense>
);
