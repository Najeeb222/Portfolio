import Intro from "@components/Intro/Intro";
import { AppLayout } from "@layouts/index";
import { About, ContactWithMe, Experience, Header, Projects, Skills } from "@modules/Home/components";

const HomeContainer = () => (
  <AppLayout>
    <Intro />
    <Header />
    <About />
    <Skills />
    <Projects />
    <Experience />
    <ContactWithMe />
  </AppLayout>
);

export default HomeContainer;
