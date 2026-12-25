"use client";

import { calm } from "@components/Calm/Calm";
import Build from "../Build/Build";
import World from "./World";

const About = () => (
  <section id="about">
    <World />
    <Build />
  </section>
);

export default calm(About);
