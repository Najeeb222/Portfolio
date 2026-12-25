import ToTop from "@components/ToTop/ToTop";
import { site } from "@constants/site";
import s from "./Footer.module.css";

const Footer = () => (
  <footer className={`wrap ${s.footer}`}>
    <p>
      © {new Date().getFullYear()} {site.name}. Designed and built by me.
    </p>
    <ToTop />
  </footer>
);

export default Footer;
