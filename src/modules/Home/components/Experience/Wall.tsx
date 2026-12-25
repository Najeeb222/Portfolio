"use client";

import { useScroll, useSpring, useTransform, motion } from "motion/react";
import { useRef } from "react";
import { imageOf, openProject, projects } from "@constants/projects";
import s from "./Experience.module.css";

const sites = projects.filter((project) => project.group === "3d");
const columns = [0, 1, 2].map((column) => sites.filter((_, index) => index % 3 === column));

/** Every 3D website on a leaning wall. The columns glide by themselves and faster while the page scrolls. */
const Wall = () => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "end start"] });
  const way = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const up = useTransform(way, [0, 1], ["6%", "-16%"]);
  const down = useTransform(way, [0, 1], ["-16%", "6%"]);

  return (
    <div ref={box} className={s.wall}>
      <div className={s.lean}>
        {columns.map((column, index) => (
          <motion.div key={index} className={s.column} style={{ y: index === 1 ? down : up }}>
            <ul>
              {/* Twice, so that the end meets the start */}
              {[...column, ...column].map((project, place) => (
                <li key={place} aria-hidden={place >= column.length}>
                  <button
                    type="button"
                    tabIndex={place >= column.length ? -1 : 0}
                    onClick={() => openProject(project)}
                    aria-label={`See ${project.name}`}
                  >
                    <img src={imageOf(project, "card")} alt="" width={768} height={480} loading="lazy" />
                    <span>{project.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Wall;
