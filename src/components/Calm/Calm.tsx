"use client";

import { MotionConfig } from "motion/react";

/** People who switched animations off on their device get a section without movement. */
export const calm = (Section: React.ComponentType) => {
  const Calm = () => (
    <MotionConfig reducedMotion="user">
      <Section />
    </MotionConfig>
  );
  return Calm;
};
