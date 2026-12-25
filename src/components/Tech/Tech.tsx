import { techLogos } from "@constants/tech";
import Stagger from "../Stagger/Stagger";
import s from "./Tech.module.css";

type Props = { names: string[]; className?: string; onDark?: boolean };

/** A row of technologies, each with its real logo. */
const Tech = ({ names, className = "", onDark }: Props) => (
  <Stagger look="pop" className={`${s.list} ${onDark ? s.dark : ""} ${className}`}>
    {names.map((name) => {
      const logo = techLogos[name];
      return (
        <li key={name}>
          {logo && (
            <img src={`/icons/${logo.file}.svg`} alt="" width={22} height={22} loading="lazy" className={logo.mono ? s.mono : ""} />
          )}
          {name}
        </li>
      );
    })}
  </Stagger>
);

export default Tech;
