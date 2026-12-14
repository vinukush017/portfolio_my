import React, { useState } from "react";
import {
  ArrowRightIcon, ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import SectionHeader from "./SectionHeader";
import CtaButton from "./CtaButton";

type Project = {
  title: string;
  category: string;
  description: string;
  link: string;
  images: string[];
  stack: string[];
  highlights: string[];
  /** How the system fits together, built only from facts listed on the card. */
  flow?: string[];
};

const projects: Project[] = [
  {
    title: "Car Daddy CRM",
    category: "Customer management platform",
    description:
      "A vehicle and customer management platform combining JWT authentication, AWS S3 storage, and WhatsApp and email integrations.",
    link: "https://www.cardaddys.co.uk/",
    images: [],
    stack: ["React", "Node.js", "MongoDB", "AWS S3", "JWT"],
    flow: ["React app", "Node.js API (JWT)", "MongoDB", "AWS S3", "WhatsApp & email"],
    highlights: [
      "JWT authentication",
      "AWS S3 integration",
      "Customer management",
      "WhatsApp & email integrations",
    ],
  },
  {
    title: "DropChat AI",
    category: "AI chatbot platform",
    description:
      "A platform for turning documents into AI assistants, combining OpenAI integration with chatbot embedding for websites.",
    link: "https://app.dropchat.co/",
    images: [],
    stack: ["OpenAI", "React", "Node.js", "MongoDB"],
    flow: ["Documents", "Node.js API", "OpenAI", "Embeddable chatbot"],
    highlights: [
      "OpenAI integration",
      "Document training",
      "Embeddable chatbots",
      "AI-powered conversations",
    ],
  },
  {
    title: "My Task Board",
    category: "Full-stack productivity application",
    description:
      "A task workspace that brings priorities, board views, and list views together, built with React, a Node.js backend, and a PostgreSQL data layer.",
    link: "https://my-task-board-frontend.vercel.app/",
    images: [
      "/projects/my-task-board-frontend-main-white.webp",
      "/projects/my-task-board-app-login.webp",
      "/projects/my-task-board-frontend-main-table.webp",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    highlights: [
      "Authentication",
      "Board & list views",
      "Task prioritization",
      "PostgreSQL data layer",
    ],
  },
  {
    title: "FactGully",
    category: "Fact discovery platform",
    description:
      "A discovery platform for science, history, and everyday facts, with themed collections, content filtering, and a MongoDB-backed application.",
    link: "https://fact-gully.vercel.app",
    images: [
      "/projects/fact-gully.webp",
      "/projects/screencapture-fact-gully-vercel-app-filter.webp",
      "/projects/screencapture-fact-gully-vercel-app-contact.webp",
      "/projects/screencapture-fact-gully-vercel-app.webp",
      "/projects/screencapture-fact-gully-vercel-app-about.webp",
    ],
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Vercel"],
    highlights: [
      "Content filtering",
      "Responsive interface",
      "MongoDB integration",
      "Category-based discovery",
    ],
  },
  {
    title: "DharmaPath",
    category: "Content platform",
    description:
      "A Hindi devotional content platform organized around bhajans, shlokas, and chalisas, with a mobile-first React interface and reusable components.",
    link: "https://dharmapath.in",
    images: [
      "/projects/dharmapath-1.webp",
      "/projects/dharmapath-2.webp",
      "/projects/dharmapath-3.webp",
      "/projects/dharmapath-4.webp",
      "/projects/dharmapath-5.webp",
      "/projects/dharmapath-6.webp",
      "/projects/dharmapath-7.webp",
    ],
    stack: ["React", "Tailwind CSS"],
    highlights: [
      "Mobile-first design",
      "Responsive UI",
      "Hindi content experience",
      "Reusable React components",
    ],
  },
];

type SlideDotsProps = {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  labelPrefix: string;
};

const SlideDots = ({
  count,
  active,
  onSelect,
  labelPrefix,
}: SlideDotsProps) => {
  if (count <= 1) return null;

  return (
    <div className="absolute flex items-center gap-0 px-1 py-0 -translate-x-1/2 rounded-full bottom-3 left-1/2 bg-[var(--site-background)] ">
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`${labelPrefix} screenshot ${index + 1}`}
          aria-current={index === active ? "true" : undefined}
          onClick={() => onSelect(index)}
          className="flex items-center justify-center w-8 rounded-full h-11 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-300 ${
              index === active
                ? "w-4 bg-accent"
                : "w-1.5 bg-accent/30 hover:bg-accent/60"
            }`}
          />
        </button>
      ))}
    </div>
  );
};

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const reduceMotion = useReducedMotion();
  const [imageIndex, setImageIndex] = useState(0);

  const hasImages = project.images.length > 0;
  const hasMultipleImages = project.images.length > 1;

  const showPreviousImage = () => {
    if (!hasImages) return;

    setImageIndex((current) =>
      current === 0 ? project.images.length - 1 : current - 1,
    );
  };

  const showNextImage = () => {
    if (!hasImages) return;

    setImageIndex((current) =>
      current === project.images.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="project-entry">
      <motion.article
        initial={reduceMotion ? false : { y: 24 }}
        whileInView={{ y: 0 }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className={`project-card group overflow-hidden${hasImages ? "" : " project-card-compact"}`}
      >

      {/* Project media */}
      {hasImages && (
      <div className="project-media relative order-1 lg:order-2">
        <div className="relative overflow-hidden rounded-2xl border site-divider bg-surface">
          <div className="aspect-[16/11] overflow-hidden sm:aspect-[16/10]">
            <motion.img
                key={`${project.title}-${imageIndex}`}
                src={project.images[imageIndex]}
                alt={`${project.title} screenshot ${imageIndex + 1}`}
                loading="lazy"
                decoding="async"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="h-full w-full object-cover object-left-top"
              />
          </div>

          {hasMultipleImages && (
            <>
              <button
                type="button"
                aria-label={`Previous ${project.title} screenshot`}
                onClick={showPreviousImage}
                className="absolute inline-flex items-center justify-center w-11 h-11 text-theme-accent transition-all -translate-y-1/2 border rounded-full opacity-100 left-3 top-1/2 border-accent/30 bg-[var(--site-background)] hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label={`Next ${project.title} screenshot`}
                onClick={showNextImage}
                className="absolute inline-flex items-center justify-center w-11 h-11 text-theme-accent transition-all -translate-y-1/2 border rounded-full opacity-100 right-3 top-1/2 border-accent/30 bg-[var(--site-background)] hover:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>

              <SlideDots
                count={project.images.length}
                active={imageIndex}
                onSelect={setImageIndex}
                labelPrefix={project.title}
              />
            </>
          )}
        </div>
      </div>
      )}

      {/* Project information */}
      <div className="project-information relative z-10 order-2 lg:order-1">
        {/* Metadata */}
        <p className="font-sans text-xs font-medium site-text-muted sm:text-xs">
          {project.category}
        </p>

        {/* Title */}
        <h3 className="mt-3 font-heading type-card-title site-text-primary transition-colors ">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-4 type-body site-text-muted ">
          {project.description}
        </p>

        {project.flow && (
          <ol aria-label={`How ${project.title} fits together`} className="project-flow mt-5">
            {project.flow.map((step, i) => (
              <li key={step}>
                {i > 0 && <ArrowRightIcon aria-hidden="true" className="h-3.5 w-3.5 site-text-subtle" />}
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}

        {/* Highlights */}
        <ul className="grid grid-cols-1 gap-2 mt-5 min-[480px]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm site-text-muted"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-accent"
              />

              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.stack.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="rounded-full border site-divider bg-surface-elevated px-2.5 py-1 font-sans text-xs font-medium site-text-muted sm:text-xs"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-7">
          <CtaButton href={project.link} external variant="link" className="inline-flex">
            Visit live site
          </CtaButton>
        </div>
      </div>
      </motion.article>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="site-divider border-b py-20 sm:py-24 lg:py-32"
    >
      <div className="section-shell">
        <div>
          <SectionHeader
            id="projects-heading"
            title="Projects"
            description="Selected apps with authentication, cloud storage, and AI integrations."
          />
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
