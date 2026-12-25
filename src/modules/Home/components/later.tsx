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

/** Until the visitor looks around, the browser does not have to lay these sections out (see .later in index.css). */
const Later = ({ children }: { children: React.ReactNode }) => (
  <div className="later">
    <Suspense>{children}</Suspense>
  </div>
);

export const About = () => (
  <Later>
    <AboutCode />
  </Later>
);
export const Skills = () => (
  <Later>
    <SkillsCode />
  </Later>
);
export const Projects = () => (
  <Later>
    <ProjectsCode />
  </Later>
);
export const Experience = () => (
  <Later>
    <ExperienceCode />
  </Later>
);
export const ContactWithMe = () => (
  <Later>
    <ContactCode />
  </Later>
);
