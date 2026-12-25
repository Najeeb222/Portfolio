import s from "./Frames.module.css";

type Props = { children: React.ReactNode; className?: string };

/** A computer browser window around a picture or film of a website. */
export const Browser = ({ name, children, className = "" }: Props & { name: string }) => (
  <div className={`${s.browser} ${className}`}>
    <div className={s.bar}>
      <i />
      <i />
      <i />
      <span>{name}</span>
    </div>
    <div className={s.page}>{children}</div>
  </div>
);

/** A phone around a picture of a website. */
export const Phone = ({ children, className = "" }: Props) => (
  <div className={`${s.phone} ${className}`}>
    <div>{children}</div>
  </div>
);
