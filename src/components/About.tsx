import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const focusAreas = [
  "Backend systems & APIs",
  "Application structure & reusable components",
  "Cloud & third-party integrations",
  "Performance & maintainability",
];

const About = () => {
  const reduceMotion = useReducedMotion();

  const startYear = 2021;
  const years = new Date().getFullYear() - startYear;

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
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
    <section
      id="about"
      aria-labelledby="about-heading"
      className="site-divider border-b py-20 sm:py-24 lg:py-32"
    >
      <div className="section-shell">
        <div>
          <SectionHeader
            id="about-heading"
            title="About"
          />
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          {/* Main content */}
          <motion.div {...reveal()} className="md:col-span-12 lg:col-span-10">
            <p className="max-w-3xl font-heading text-2xl font-medium leading-[1.25] tracking-[-0.03em] text-theme-heading sm:text-3xl lg:text-[2rem]">
              I work across the stack, with backend engineering at the center
              of my practice.
            </p>

            <div className="mt-7 grid gap-5 type-body site-text-muted lg:mt-8 lg:grid-cols-2 lg:gap-8">
              <p>
                Since 2021, my work has included Node.js services, MongoDB and
                PostgreSQL data layers, React interfaces, and AWS S3 storage.
                Working across these layers helps me connect application
                behavior to the code and data behind it.
              </p>

              <p>
                My performance work has included MongoDB indexing, aggregation
                pipelines, and query optimization. I also value reusable
                components, code reviews, and tests that help a team keep
                changing a product with confidence.
              </p>
            </div>

            {/* Focus areas */}
            <div className="mt-10 lg:mt-12">
              <p className="font-sans text-xs font-medium site-text-subtle">
                What I focus on
              </p>

              <ul className="grid mt-4 gap-x-8 sm:grid-cols-2">
                {focusAreas.map((focus, index) => (
                  <li
                    key={focus}
                    className="group flex items-center gap-3 border-t site-divider py-4 text-sm font-medium site-text-primary transition-colors hover:text-accent-dark "
                  >
                    <span className="font-sans text-xs text-theme-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
