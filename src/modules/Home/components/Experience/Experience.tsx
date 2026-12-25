"use client";

import { calm } from "@components/Calm/Calm";
import { ArrowOutwardRounded } from "@components/icons";
import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Caps, Count, Stagger, Title } from "@components/index";
import { medilife, months, xivia } from "@constants/profile";
import { getProject, imageOf } from "@constants/projects";
import Wall from "./Wall";
import s from "./Experience.module.css";

const live = medilife.live.map((slug) => getProject(slug)!);

/** Two years of work, month by month. The bar fills while the page scrolls. */
const Time = () => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.92", "start 0.38"] });
  const way = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  useMotionValueEvent(way, "change", (now) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.current?.style.setProperty("--way", now.toFixed(3));
  });

  return (
    <div ref={box} className={s.time}>
      <div className={s.ticks} aria-hidden="true">
        {Array.from({ length: months.total }, (_, index) => (
          <i
            key={index}
            data-new={index >= months.xivia}
            style={{ "--n": index / months.total } as React.CSSProperties}
          />
        ))}
      </div>
      <p>
        <b>{xivia.company}</b>
        <span>{xivia.period}</span>
      </p>
      <p>
        <b>{medilife.company}</b>
        <span>{medilife.period}</span>
      </p>
    </div>
  );
};

const Experience = () => (
  <section id="experience" className={s.experience}>
    <div className="wrap">
      <Title>Where I have worked</Title>
      <Time />
    </div>

    <article className={`${s.job} ${s.medilife} opens`}>
      <div className={s.words}>
        <p className={s.when}>
          {medilife.period}, {medilife.place}
        </p>
        <h3>{medilife.company}</h3>
        <p className={s.role}>{medilife.role}</p>

        <p className={s.big}>
          <strong>
            <Count to={medilife.threeD} />
          </strong>
          <span>3D websites, all of them built by me</span>
        </p>

        <Stagger className={s.facts}>
          {medilife.facts.map((fact) => (
            <li key={fact.title}>
              <b>{fact.title}</b>
              {fact.text}
            </li>
          ))}
        </Stagger>
      </div>

      <Wall />

      <div className={s.live}>
        <h4>Health websites I look after every day</h4>
        <Stagger>
          {live.map((project) => (
            <li key={project.slug}>
              <a href={project.url} target="_blank" rel="noreferrer">
                <img src={imageOf(project, "card")} alt="" width={768} height={480} loading="lazy" />
                <span>
                  <b>{project.name}</b>
                  {new URL(project.url!).hostname}
                </span>
                <ArrowOutwardRounded />
              </a>
            </li>
          ))}
        </Stagger>
      </div>
    </article>

    <article className={`${s.job} ${s.xivia} opens`}>
      <div className={s.words}>
        <p className={s.when}>{xivia.period}</p>
        <h3>{xivia.company}</h3>
        <p className={s.role}>
          {xivia.role}, {xivia.place.toLowerCase()}
        </p>
      </div>
      <div>
        <Caps names={xivia.tech} className={s.caps} />
        <Stagger className={s.facts}>
          {xivia.facts.map((fact) => (
            <li key={fact.title}>
              <b>{fact.title}</b>
              {fact.text}
            </li>
          ))}
        </Stagger>
      </div>
    </article>
  </section>
);

export default calm(Experience);
