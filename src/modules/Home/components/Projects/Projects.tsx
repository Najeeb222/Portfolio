"use client";

import { calm } from "@components/Calm/Calm";
import { ArrowOutwardRounded } from "@components/icons";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Phone, Reveal, Title } from "@components/index";
import { groupNames, imageOf, OPEN_PROJECT, projects, type Project } from "@constants/projects";
import { best } from "./best";
import Details from "./Details";
import Showcase from "./Showcase";
import s from "./Projects.module.css";

const others = projects.filter((project) => !best.some((item) => item.project.slug === project.slug));
const tabs = [["all", "All"], ...Object.entries(groupNames)] as [Project["group"] | "all", string][];
const FIRST = 9;

const Projects = () => {
  const [tab, setTab] = useState<Project["group"] | "all">("all");
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    const show = (event: Event) => setOpen((event as CustomEvent<Project>).detail);
    window.addEventListener(OPEN_PROJECT, show);
    return () => window.removeEventListener(OPEN_PROJECT, show);
  }, []);

  const list = others.filter((project) => tab === "all" || project.group === tab);
  const shown = more ? list : list.slice(0, FIRST);

  return (
    <section id="projects" className={s.projects}>
      <div className="wrap">
        <div className={s.head}>
          <Title>What I have built</Title>
          <Reveal delay={0.35}>
            <p>{projects.length} projects. Almost all of them are live, so you can open them and try them yourself.</p>
          </Reveal>
        </div>
      </div>

      <Showcase onOpen={setOpen} />

      <div className="wrap">
        <div className={s.moreHead}>
          <h3>More projects</h3>
          <div className={s.tabs} role="group" aria-label="Show">
            {tabs.map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={tab === value}
                onClick={() => {
                  setTab(value);
                  setMore(false);
                }}
              >
                {tab === value && (
                  <motion.i layoutId="tab" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                )}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className={s.grid} data-short={shown.length < list.length}>
          <AnimatePresence mode="popLayout">
            {shown.map((project, index) => (
              <motion.li
                key={project.slug}
                layout="position"
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -50px 0px" }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.08 }}
              >
                <button type="button" className={s.small} onClick={() => setOpen(project)}>
                  <span className={s.label}>
                    <b>{project.name}</b>
                    <span>{project.kind}</span>
                    <i>
                      <ArrowOutwardRounded />
                    </i>
                  </span>
                  <span className={s.scene}>
                    <img
                      className={s.picture}
                      src={imageOf(project, "card")}
                      alt=""
                      width={768}
                      height={480}
                      loading="lazy"
                    />
                    {project.phone && (
                      <Phone className={s.hand}>
                        <img src={imageOf(project, "phone")} alt="" loading="lazy" />
                      </Phone>
                    )}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {list.length > shown.length && (
          <button type="button" className={`btn ${s.all}`} onClick={() => setMore(true)}>
            Show all {list.length}
          </button>
        )}
      </div>

      <Details project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default calm(Projects);
