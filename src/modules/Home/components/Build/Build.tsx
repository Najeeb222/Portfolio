"use client";

import { PublicRounded, WhatsApp } from "@components/icons";
import { useInView, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Phone } from "@components/index";
import s from "./Build.module.css";

const steps = [
  { title: "Plan", text: "We agree on the pages and what each one must do.", bar: "Sketch" },
  { title: "Design", text: "Colours, type and pictures that fit the business.", bar: "Design" },
  { title: "Build", text: "Fast code, a database and an admin area if you need one.", bar: "localhost:3000" },
  { title: "Launch", text: "Hosting, Google setup and care after it goes live.", bar: "Verde Dunes, garden design" },
];

// Where each step starts on the way through the section, from 0 to 1
const starts = [0, 0.29, 0.52, 0.76, 1];

// The pencil goes over the page in lines, the roller in columns. Both start and end outside the page.
const pencilWay =
  "M-60 40 L1010 -10 L-50 150 L1010 90 L-50 260 L1010 190 L-50 370 L1010 300 L-50 480 L1010 410 L-50 590 L1010 520 L200 660";
const rollerWay = "M96 -70 V670 H288 V-70 H480 V670 H672 V-70 H864 V690";

const part = (now: number, from: number, to: number) => Math.min(Math.max((now - from) / (to - from), 0), 1);
const soft = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** The visitor builds a website by scrolling: sketch, design, layers of code, live. */
const Build = () => {
  const box = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const pencilLine = useRef<SVGPathElement>(null);
  const rollerLine = useRef<SVGPathElement>(null);
  const pencil = useRef<SVGGElement>(null);
  const roller = useRef<SVGGElement>(null);
  const [step, setStep] = useState(0);
  const near = useInView(box, { once: true, margin: "900px" });

  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.6", "end end"] });
  const place = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });

  const draw = useCallback((now: number) => {
    if (!pin.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const drawn = part(now, 0.08, 0.26);
    const rolled = part(now, 0.31, 0.49);
    const open = soft(part(now, 0.52, 0.61)) * (1 - soft(part(now, 0.71, 0.79)));
    const live = part(now, 0.79, 0.95);
    const current = Math.max(starts.findIndex((start, index) => now >= start && now < starts[index + 1]), now >= 1 ? 3 : 0);

    const values = { drawn, rolled, open, live, fill: part(now, starts[current], Math.min(starts[current + 1], 0.96)) };
    for (const [name, value] of Object.entries(values)) pin.current.style.setProperty(`--${name}`, value.toFixed(4));

    for (const [line, tool, way] of [
      [pencilLine, pencil, drawn],
      [rollerLine, roller, rolled],
    ] as const) {
      if (!line.current || !tool.current) continue;
      const { x, y } = line.current.getPointAtLength(line.current.getTotalLength() * way);
      tool.current.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      tool.current.style.opacity = way > 0 && way < 1 ? "1" : "0";
    }
    setStep(current);
  }, []);

  useMotionValueEvent(place, "change", draw);
  useEffect(() => draw(place.get()), [draw, place]);

  const goTo = (index: number) => {
    if (!box.current) return;
    const { top, height } = box.current.getBoundingClientRect();
    const from = top + scrollY - innerHeight * 0.6;
    const aim = [0.27, 0.5, 0.66, 1][index];
    scrollTo({ top: from + (height - innerHeight * 0.4) * aim });
  };

  return (
    <div ref={box} className={s.build}>
      <div ref={pin} className={s.pin} data-step={step}>
        <div className={s.panel}>
          <div className={s.words}>
            <h3>How I build your website</h3>
            <ol>
              {steps.map(({ title, text }, index) => (
                <li key={title} data-now={index === step} data-done={index < step}>
                  <button type="button" onClick={() => goTo(index)}>
                    {title}
                  </button>
                  <div>
                    <p>{text}</p>
                  </div>
                  <i aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>

          <div className={s.stage} aria-hidden="true">
            <div className={s.float}>
              <div className={s.sheet}>
                <div className={`${s.plate} ${s.data}`}>
                  <div className={s.face}>
                    {Array.from({ length: 40 }, (_, index) => (
                      <i key={index} />
                    ))}
                  </div>
                  <span className={s.tag}>
                    <img src="/icons/mongodb.svg" alt="" /> Database
                  </span>
                </div>

                <div className={`${s.plate} ${s.code}`}>
                  <div className={s.face}>
                    {Array.from({ length: 13 }, (_, index) => (
                      <i key={index} />
                    ))}
                  </div>
                  <span className={s.tag}>
                    <img src="/icons/nextjs.svg" alt="" /> Code
                  </span>
                </div>

                <div className={`${s.plate} ${s.picture}`}>
                  <div className={s.face}>
                    <div className={s.bar}>
                      <i />
                      <i />
                      <i />
                      <span key={step}>{steps[step].bar}</span>
                    </div>
                    <div className={s.page}>
                      <svg viewBox="0 0 960 600">
                        <defs>
                          <mask id="pencil-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="600">
                            <path ref={pencilLine} className={s.pencilLine} pathLength={1} d={pencilWay} />
                          </mask>
                          <mask id="roller-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="600">
                            <path ref={rollerLine} className={s.rollerLine} pathLength={1} d={rollerWay} />
                          </mask>
                        </defs>
                        {near && (
                          <>
                            <image href="/build/sketch.webp" width="960" height="600" mask="url(#pencil-mask)" />
                            <image href="/build/garden-0.webp" width="960" height="600" mask="url(#roller-mask)" />
                          </>
                        )}
                      </svg>
                      {near &&
                        [1, 2, 3, 4, 5].map((index) => (
                          <img
                            key={index}
                            src={`/build/garden-${index}.webp`}
                            alt=""
                            style={{ "--n": index - 1 } as React.CSSProperties}
                          />
                        ))}
                    </div>
                  </div>
                  <span className={s.tag}>
                    <img src="/icons/threejs.svg" alt="" /> Pictures
                  </span>
                </div>

                <div className={`${s.plate} ${s.text}`}>
                  <div className={s.glass} />
                  <div className={s.wires}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className={s.real}>
                    <span className={s.menu}>
                      <b>Verde Dunes</b>
                      <span>Process</span>
                      <span>Services</span>
                      <span>Questions</span>
                    </span>
                    <strong>
                      <span>Every garden here starts as sand.</span>
                      <span>Your garden, fully grown.</span>
                    </strong>
                  </div>
                  <span className={s.tag}>
                    <img src="/icons/react.svg" alt="" /> Words
                  </span>
                </div>

                <div className={`${s.plate} ${s.top}`}>
                  <b className={s.button}>Free site visit</b>
                </div>

                <i className={s.rod} />
                <i className={s.rod} />
                <i className={s.rod} />

                <svg className={s.tools} viewBox="0 0 960 600">
                  <g ref={pencil} opacity="0">
                    <g transform="rotate(38)">
                      <path className={s.wood} d="M0 0 L-17 -44 H17 Z" />
                      <path className={s.lead} d="M0 0 L-6 -15 H6 Z" />
                      <path className={s.body} d="M-17 -44 V-210 H17 V-44 Z" />
                      <path className={s.edge} d="M-5 -44 V-210 M6 -44 V-210" />
                      <path className={s.metal} d="M-17 -210 V-228 H17 V-210 Z" />
                      <path className={s.rubber} d="M-17 -228 V-244 Q-17 -254 -7 -254 H7 Q17 -254 17 -244 V-228 Z" />
                    </g>
                  </g>
                  <g ref={roller} opacity="0">
                    <path className={s.wire} d="M104 0 H124 V82 H0 V128" />
                    <rect className={s.grip} x="-16" y="124" width="32" height="118" rx="15" />
                    <rect className={s.drum} x="-102" y="-32" width="204" height="64" rx="14" />
                  </g>
                </svg>
              </div>
            </div>

            <span className={s.note}>Who will visit?</span>
            <span className={s.note}>Three pages</span>
            <span className={s.note}>One clear button</span>

            <span className={s.fan}>
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className={s.type}>Aa</span>

            <Phone className={s.phone}>{near && <img src="/work/verde-dunes/phone.webp" alt="" />}</Phone>
            <span className={s.live}>
              <PublicRounded /> Live
            </span>
            <svg className={s.cursor} viewBox="0 0 24 24">
              <path d="M4 2.5 20 12.2l-7 1.6-3.4 6.4z" />
            </svg>
            <span className={s.message}>
              <WhatsApp />
              <span>
                <b>New customer</b>I would like a free site visit.
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Build;
