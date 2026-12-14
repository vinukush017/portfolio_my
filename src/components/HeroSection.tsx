"use client";

import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { ArrowDownIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { motion, useReducedMotion } from "framer-motion";
import CtaButton from "./CtaButton";

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vinaykushwah017", Icon: FaLinkedin },
  { label: "GitHub", href: "https://github.com/vinukush017", Icon: FaGithub },
  { label: "Instagram", href: "https://www.instagram.com/azad__parinda__17", Icon: FaInstagram },
  { label: "X (Twitter)", href: "https://x.com/Vinay__17", Icon: XIcon },
] as const;

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  const startYear = 2021;
  const years = new Date().getFullYear() - startYear;

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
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
      id="home"
      aria-labelledby="hero-title"
      className="site-divider site-text-primary relative overflow-hidden border-b"
    >
      <div className="section-shell hero-layout relative grid items-center gap-12 pb-6 pt-28 sm:pt-32 lg:grid-cols-12 lg:gap-10 lg:pt-32">
        {/* Left content */}
        <div className="lg:col-span-7">
          {/* Role */}

          {/* Heading */}
          <motion.h1
            id="hero-title"
            {...reveal(0.12)}
            className="max-w-5xl font-heading type-hero text-theme-heading"
          >
            Backend engineer making
            <br />
            <span className="text-theme-accent">
              Node.js APIs fast.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            {...reveal(0.2)}
            className="hero-intro mt-7 max-w-[60ch] type-intro sm:mt-8"
          >
            I&apos;m{" "}
            <span className="hero-name font-semibold text-theme-accent">
              Vinay Kushwah
            </span>
            : {years}+ years building Node.js APIs, tuning MongoDB
            and PostgreSQL, and shipping the React front ends on top.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...reveal(0.3)}
            className="flex flex-wrap items-center gap-3 mt-7 sm:mt-8"
          >
            <CtaButton href="#projects" variant="primary" className="inline-flex">
              View Work
            </CtaButton>

            <a
              href="/Vinay_Kushwah_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-resume group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border site-divider px-6 text-sm font-semibold site-text-primary transition-colors duration-200 hover:border-accent/50 hover:bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-accent "
            >
              Download CV
              <ArrowDownIcon aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div {...reveal(0.38)} className="hero-socials mt-8 sm:mt-10">

            <div className="flex items-center gap-1.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-11 w-11 items-center justify-center rounded-full site-text-muted transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/10 hover:text-accent-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-accent "
                >
                  <Icon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right image */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                duration: 0.65,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }
          }
          className="hero-portrait relative mx-auto mt-4 w-full max-w-[400px] lg:col-span-5 lg:mx-0 lg:ml-auto lg:mt-0"
        >
          <div className="relative mx-auto aspect-square w-[calc(100%-3.5rem)] max-w-[320px] lg:w-[calc(100%-2rem)] lg:max-w-none">
          {/* Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-accent/30" />

          {/* Profile image */}
          <div className="absolute inset-3 overflow-hidden rounded-full border site-divider shadow-sm">
            <img
              src="/avatar-clay.webp"
              alt="3D clay-style avatar of Vinay Kushwah"
              width={640}
              height={640}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>

          </div>
        </motion.div>

        <motion.dl {...reveal(0.42)} className="hero-facts lg:col-span-12" aria-label="At a glance">
          <div className="hero-fact">
            <dt>Years experience</dt>
            <dd className="hero-fact-value">{years}<span>+</span></dd>
          </div>
          <div className="hero-fact">
            <dt>Currently at</dt>
            <dd className="hero-fact-text">SYMB Technologies</dd>
          </div>
          <div className="hero-fact hero-fact-location">
            <MapPinIcon aria-hidden="true" className="h-4 w-4 shrink-0 site-text-muted" />
            <div>
              <dt>Based in</dt>
              <dd>Pune, India</dd>
            </div>
          </div>
        </motion.dl>
      </div>
    </section>
  );
};

export default HeroSection;
