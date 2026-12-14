import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionHeaderProps {
  title: React.ReactNode;
  /** Kept for compatibility; eyebrows are no longer rendered. */
  subtitle?: string;
  id?: string;
  description?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  id,
  description,
}) => {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : {
          opacity: 0,
          y: 16,
        },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.2,
    },

    transition: reduceMotion
      ? { duration: 0 }
      : {
          duration: 0.5,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        },
  });

  return (
    <div className="section-heading site-divider mb-10 grid gap-4 border-b pb-10 sm:mb-14 sm:pb-14">

      <motion.h2
        id={id}
        {...reveal(0.06)}
        className="font-heading type-section text-theme-heading text-balance"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          {...reveal(0.12)}
          className="max-w-[48ch] type-body site-text-muted text-pretty"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
