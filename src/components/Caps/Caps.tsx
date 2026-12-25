import { techLogos } from "@constants/tech";
import Stagger from "../Stagger/Stagger";
import s from "./Caps.module.css";

/** Technologies as keys of a keyboard, like the ones in the hero. They come up one after the other. */
const Caps = ({ names, className = "" }: { names: string[]; className?: string }) => (
  <Stagger look="pop" className={`${s.caps} ${className}`}>
    {names.map((name) => (
      <li key={name}>
        <span>
          <img src={`/icons/${techLogos[name].file}.svg`} alt="" width={30} height={30} loading="lazy" />
          {name}
        </span>
      </li>
    ))}
  </Stagger>
);

export default Caps;
