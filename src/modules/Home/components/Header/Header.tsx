"use client";

import { ArrowDownwardRounded, FileDownloadOutlined } from "@components/icons";
import { site } from "@constants/site";
import Badge from "./Badge";
import Keys from "./Keys";
import s from "./Header.module.css";

const Header = () => (
  <section id="home" className={s.hero}>
    <div className={s.panel}>
      <div className={s.text}>
        <p className={s.tapHint} aria-hidden="true">
          Drag the card
        </p>
        <h1>
          <span>Hi, I’m</span> Najeeb Ullah
        </h1>
        <p className={s.role}>Full stack and 3D web developer</p>
        <p className={s.line}>
          I design and build websites and web apps for businesses, from the first sketch to the live address.
        </p>
        <div className={s.buttons}>
          <a className="btn" href="#projects">
            See my projects <ArrowDownwardRounded />
          </a>
          <a className="btn line" href={site.resume} download>
            Resume <FileDownloadOutlined />
          </a>
        </div>
        <Keys />
      </div>

      <Badge />
      <p className={s.hint} aria-hidden="true">
        Drag me, or click to flip
      </p>
    </div>
  </section>
);

export default Header;
