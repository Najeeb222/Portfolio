import { Footer, Navbar } from "..";

const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <>
    <a className="skip" href="#main">
      Skip to content
    </a>
    <Navbar />
    <main id="main">{children}</main>
    <Footer />
  </>
);

export default AppLayout;
