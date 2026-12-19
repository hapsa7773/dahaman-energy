import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { clientProjects, projects, type ClientProject } from "@/lib/data/projects";
import Container from "../components/ui/Container";
import { ButtonLink } from "../components/ui/Button";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore the solar solutions delivered by Dahaman Energy across residential and commercial applications.",
};


export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-surface-paper text-neutral-950">
      {/* HERO */}
      <section className="page-top relative overflow-hidden bg-ink pb-24 text-white md:pb-32">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-[8%] top-[20%] h-[420px] w-[420px] rounded-full bg-orange-400/15 blur-[100px]" />
          <div className="absolute -right-32 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full border border-orange-400/10" />
          <div className="absolute -right-10 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-orange-400/[0.06]" />
        </div>

        <Container className="relative z-10">
          {/* Back */}
          <Link
            href="/"
            className="group mb-14 inline-flex items-center gap-2 text-sm text-white/45 transition-colors duration-300 hover:text-orange-400"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            Back to Home
          </Link>

          {/* Label */}
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-orange-400">
            <span className="h-px w-8 bg-orange-400" />
            Our Projects
          </p>

          {/* Heading */}
          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.94] tracking-[-0.055em] md:text-7xl lg:text-[88px]">
            Solar in action.
            <br />
            <span className="text-white/30">Impact you can see.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-white/45 md:text-lg">
            Explore the solar solutions delivered by Dahaman Energy across
            residential and commercial applications.
          </p>
        </Container>
      </section>

      {/* PROJECTS */}
      <section className="py-20 md:py-28">
        <Container>
          {/* Section intro */}
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-orange-500">
                Project Portfolio
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-neutral-950 md:text-5xl">
                Built for real energy needs.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-base">
              From rooftop installations to commercial solar solutions, every
              project is designed around the energy requirements of the client.
            </p>
          </div>

          {/* PROJECT GRID */}
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className={`group relative overflow-hidden rounded-[28px] bg-neutral-900 ${
                  project.featured
                    ? "min-h-[500px] md:col-span-2 md:min-h-[560px]"
                    : "min-h-[400px]"
                }`}
              >
                {/* IMAGE */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority={project.featured}
                  sizes={
                    project.featured
                      ? "(max-width: 768px) 100vw, 1200px"
                      : "(max-width: 768px) 100vw, 600px"
                  }
                  quality={82}
                  className="object-cover transition-transform duration-500 md:group-hover:scale-[1.025]"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                {/* Number */}
                <div className="absolute right-7 top-7 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-xs text-white/45 backdrop-blur-sm">
                  {project.number}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
                  <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-orange-400">
                        {project.category}
                      </p>

                      <h2
                        className={`mt-3 font-medium tracking-tight text-white ${
                          project.featured
                            ? "text-4xl md:text-5xl"
                            : "text-3xl md:text-4xl"
                        }`}
                      >
                        {project.title}
                      </h2>

                      <p className="mt-4 max-w-xl text-sm leading-6 text-white/45 md:text-base">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs text-white/45 backdrop-blur-sm">
                        {project.tag}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg text-black transition-all duration-300 md:group-hover:bg-orange-400">
                        ↗
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CLIENT PROJECTS */}
          <div className="mt-20 md:mt-28">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.3em] text-orange-500">
                  Client Projects
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-neutral-950 md:text-5xl">
                  Trusted by institutions and industry.
                </h2>
              </div>

              <p className="max-w-md text-sm leading-6 text-neutral-500 md:text-base">
                Selected clients and partners we have worked with, with the
                installed capacity of each project.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {clientProjects.map((project, index) => (
                <ClientProjectCard
                  key={project.name}
                  project={project}
                  number={String(index + 1).padStart(2, "0")}
                />
              ))}
            </div>
          </div>

          {/* BOTTOM CTA */}
          <div className="mt-16 border-t border-black/10 pt-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
                  Go Solar
                </p>

                <p className="mt-2 text-lg font-medium text-neutral-950">
                  Ready to build your solar future?
                </p>
              </div>

              <ButtonLink href="/contact" variant="dark" className="w-fit gap-3">
                Get a Free Quote
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

/**
 * Card for one client project. Shows the photo when `project.image` is set,
 * otherwise a branded placeholder in the same 4:3 frame, so real photos can
 * be dropped in later (see lib/data/projects.ts) without layout changes.
 */
function ClientProjectCard({
  project,
  number,
}: {
  project: ClientProject;
  number: string;
}) {
  const label = project.capacity ? "Capacity" : "Association";
  const value = project.capacity ?? project.note;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[28px] bg-neutral-900">
      {/* IMAGE / PLACEHOLDER */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={
              project.imageCredit
                ? `Representative solar installation photo for ${project.name}`
                : project.name
            }
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            quality={82}
            className="object-cover transition-transform duration-500 md:group-hover:scale-[1.025]"
          />
        ) : (
          <div
            role="img"
            aria-label={`${project.name}: project photo coming soon`}
            className="absolute inset-0 bg-ink"
          >
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange-400/15 blur-[60px]" />
            <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full border border-orange-400/10" />
            <div className="absolute -bottom-12 left-6 h-40 w-40 rounded-full border border-orange-400/[0.06]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-orange-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              </div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                Photo coming soon
              </p>
            </div>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-neutral-900 to-transparent" />

        {/* Representative-photo label + licence credit (stock photos only) */}
        {project.image && project.imageCredit && (
          <>
            <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white/60 backdrop-blur-sm">
              Representative photo
            </span>
            <a
              href={project.imageCredit.source}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-2 right-4 max-w-[85%] truncate text-[10px] text-white/35 transition-colors duration-300 hover:text-white/70"
            >
              Photo: {project.imageCredit.author} · {project.imageCredit.license}
            </a>
          </>
        )}

        {/* Number */}
        <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/20 text-xs text-white/45 backdrop-blur-sm">
          {number}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between gap-6 p-7">
        <h3 className="text-xl font-medium leading-snug tracking-tight text-white">
          {project.name}
        </h3>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/35">
              {label}
            </p>
            <p
              className={`mt-1 font-semibold tracking-tight text-orange-400 ${
                project.capacity ? "text-2xl" : "text-base"
              }`}
            >
              {value}
            </p>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-base text-black transition-all duration-300 md:group-hover:bg-orange-400">
            ↗
          </div>
        </div>
      </div>
    </article>
  );
}
