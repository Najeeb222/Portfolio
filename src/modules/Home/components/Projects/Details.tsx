"use client";

import { ArrowOutwardRounded, CheckRounded, CloseRounded } from "@components/icons";
import { useEffect, useRef, useState } from "react";
import { Browser, Phone, Tech } from "@components/index";
import { imageOf, isFromMediLife, type Project } from "@constants/projects";
import s from "./Details.module.css";

type Props = { project: Project | null; onClose: () => void };

/** Everything about one project, in a window over the page. */
const Details = ({ project, onClose }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  // Keeps the last project on show while the window slides away
  const [last, setLast] = useState(project);
  if (project && project !== last) setLast(project);

  useEffect(() => {
    const box = dialog.current;
    if (!box) return;
    if (project && !box.open) {
      box.showModal();
      box.scrollTop = 0;
      document.body.style.overflow = "hidden";
    }
    if (!project && box.open) box.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-labelledby="project-name"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <div className={s.top}>
        <button type="button" className={s.close} onClick={onClose} aria-label="Close">
          <CloseRounded />
        </button>
      </div>
      {last && (
        <div className={s.inner}>
          <div className={s.info}>
            <p className={s.kind}>{last.kind}</p>
            <h2 id="project-name">{last.name}</h2>
            <p className={s.about}>{last.about}</p>
            {isFromMediLife(last) && last.slug !== "medilife-global" && (
              <p className={s.made}>I built this at MediLife Global.</p>
            )}
            {last.url ? (
              <a className="btn" href={last.url} target="_blank" rel="noreferrer">
                Visit website <ArrowOutwardRounded />
              </a>
            ) : (
              <p className={s.note}>This website is not online yet.</p>
            )}
            <h3>What it has</h3>
            <ul className={s.parts}>
              {last.parts.map((part) => (
                <li key={part}>
                  <CheckRounded /> {part}
                </li>
              ))}
            </ul>
            <h3>Made with</h3>
            <Tech names={last.tech} />
            {last.note && <p className={s.note}>{last.note}</p>}
          </div>

          <div className={s.pictures}>
            <div className={s.first}>
              <Browser name={last.name}>
                <img src={imageOf(last, 1)} alt={`The ${last.name} website`} />
              </Browser>
              {last.phone && (
                <Phone>
                  <img src={imageOf(last, "phone")} alt={`${last.name} on a phone`} />
                </Phone>
              )}
            </div>
            {last.gallery.map((shot) => (
              <figure key={shot.image}>
                <img src={imageOf(last, shot.image)} alt={shot.alt} width={1440} height={900} loading="lazy" />
                <figcaption>
                  <b>{shot.title}</b> {shot.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
};

export default Details;
