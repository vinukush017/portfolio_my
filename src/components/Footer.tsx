import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { scrollToSection } from "../config/navigation";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="theme-footer site-divider border-t"
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="section-shell py-12 sm:py-16 lg:py-20">

        {/* Footer content */}
        <div className="grid gap-10 pb-10 md:grid-cols-12 lg:pb-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              aria-label="Vinay Kushwah — Back to top"
              className="group inline-flex items-center gap-1 rounded-md font-heading text-xl font-semibold tracking-[-0.04em] site-text-primary transition-colors group-hover:text-theme-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
            >
              VK

              <span className="text-theme-accent transition-colors">
                .
              </span>
            </button>

            <p className="max-w-sm mt-4 type-body site-text-muted">
              Backend engineer · Node.js · Pune, India
            </p>
          </div>

          {/* External links */}
          <div className="md:col-span-7 md:flex md:justify-end">

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="https://github.com/vinukush017"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Vinay Kushwah on GitHub"
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm site-text-primary transition-colors hover:text-theme-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
              >
                GitHub

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/vinaykushwah017"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Vinay Kushwah on LinkedIn"
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm site-text-primary transition-colors hover:text-theme-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
              >
                LinkedIn

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="mailto:vinay.kushwah89@gmail.com"
                aria-label="Email Vinay Kushwah"
                className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm site-text-primary transition-colors hover:text-theme-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
              >
                Email

                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t site-divider pt-6 font-sans text-xs tracking-[0.02em] site-text-subtle sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>
            © {currentYear}{" "}
            <span className="site-text-primary">Vinay Kushwah</span>
          </p>

          <p>Designed &amp; built with React + TypeScript</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
