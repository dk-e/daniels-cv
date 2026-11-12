import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  Check,
  GraduationCap,
  Link2,
  MapPin,
  Plus,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CopyEmail } from "@/components/copy-email";
import { ProjectVisual, SecurityVisual } from "@/components/project-visual";
import { SiteHeader } from "@/components/site-header";
import { cv } from "@/content/cv";

function SectionTitle({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="section-label mb-3 flex items-center gap-3 text-muted-foreground">
          <span className="text-primary">{number}</span>
          <span className="h-px w-5 bg-border" />
          {label}
        </p>
        <h2 className="text-[29px] font-medium leading-tight tracking-[-.04em] sm:text-[34px]">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-3 text-sm text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1168px] px-6 sm:px-10">
        <section
          aria-labelledby="hero-heading"
          className="enter grid gap-12 pb-12 pt-14 sm:pb-16 sm:pt-20 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-20 lg:pt-24"
        >
          <div>
            <p className="section-label mb-6 flex items-center gap-2.5 text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              {cv.role}
            </p>
            <h1
              id="hero-heading"
              className="hero-name text-[clamp(3.9rem,8.5vw,6.7rem)] font-medium"
            >
              {cv.firstName}
              <br />
              {cv.lastName}
              <span className="text-primary">.</span>
              <span className="sr-only"> — {cv.role}</span>
            </h1>
            <p className="mt-7 max-w-[490px] text-[16px] leading-[1.8] text-muted-foreground sm:text-[17px]">
              {cv.introduction}
            </p>
            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="h-11 rounded-lg px-5 text-[13px] shadow-none"
              >
                <a href={cv.cvFile} download>
                  Download CV <ArrowDownToLine className="ml-1 size-4" />
                </a>
              </Button>
              <Button asChild variant="ghost" className="h-11 px-4 text-[13px]">
                <a href="#projects">
                  See my work <ArrowDown className="ml-1 size-4" />
                </a>
              </Button>
            </div>
            <p className="mt-7 flex items-center gap-2.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5" />
              {cv.location}
            </p>
          </div>
          <div className="enter enter-delay relative hidden overflow-hidden rounded-2xl border border-[#dfe4ef] bg-[#f0f3fa] px-6 pb-7 pt-6 sm:block">
            <div className="dot-grid absolute inset-0 opacity-30" />
            <div className="relative flex items-center justify-between">
              <span className="section-label text-[9px] text-[#687697]">
                A curious mind. A clear focus.
              </span>
              <span className="size-1.5 rounded-full bg-[#8297d4]" />
            </div>
            <SecurityVisual />
            <div className="relative border-t border-[#dce2ef] pt-5">
              <p className="text-[21px] font-medium leading-snug tracking-[-.025em]">
                {cv.headline[0]}
                <br />
                <span className="text-primary">{cv.headline[1]}</span>
              </p>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[.16em] text-[#687697]">
                Learn <span className="mx-2 text-[#9aa9ca]">↗</span> Build{" "}
                <span className="mx-2 text-[#9aa9ca]">↗</span> Secure
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col justify-between gap-4 border-y py-5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2.5 text-xs font-medium">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-[#4f8c69]/20 ring-4 ring-[#4f8c69]/10" />
              <span className="relative inline-flex size-2 rounded-full bg-[#4f8c69]" />
            </span>
            {cv.availability}
          </p>
          <a
            href={cv.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <Link2 className="size-3.5" />
            Find me on LinkedIn <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="section-anchor grid gap-6 py-16 sm:py-20 md:grid-cols-[180px_1fr] md:gap-12"
        >
          <p className="section-label flex items-center gap-3 self-start pt-1.5 text-muted-foreground">
            <span className="text-primary">01</span>
            <span className="h-px w-5 bg-border" />A little about me
          </p>
          <div>
            <h2
              id="about-heading"
              className="max-w-[650px] text-[26px] font-medium leading-[1.4] tracking-[-.035em] sm:text-[31px]"
            >
              {cv.about}
            </h2>
            <div className="mt-7 flex flex-wrap gap-2">
              {cv.focus.map((focus) => (
                <Badge
                  key={focus}
                  variant="outline"
                  className="rounded-md border-border bg-card px-3 py-1.5 text-[11px] font-normal text-muted-foreground"
                >
                  <Check className="mr-1 size-3 text-primary" />
                  {focus}
                </Badge>
              ))}
            </div>
          </div>
        </section>
        <Separator />

        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="section-anchor py-16 sm:py-20"
        >
          <SectionTitle
            number="02"
            label="Selected projects"
            title="Learning by building."
          >
            <p className="max-w-56 text-[13px] leading-relaxed text-muted-foreground">
              From understanding a suspicious link to making a space of my own.
            </p>
          </SectionTitle>
          <div className="grid gap-6 md:grid-cols-2">
            {cv.projects.map((project) => (
              <article
                key={project.name}
                className="project-card group overflow-hidden rounded-xl border bg-card"
              >
                <ProjectVisual kind={project.visual} />
                <div className="p-6 sm:p-7">
                  <p className="section-label text-[9px] text-muted-foreground">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-[25px] font-medium tracking-[-.04em]">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 transition-colors hover:text-primary"
                    >
                      {project.name}
                      <span className="flex size-8 items-center justify-center rounded-full border transition-colors group-hover:border-primary/20 group-hover:bg-accent">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </a>
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <p className="mt-3 min-h-[72px] text-[13px] leading-[1.8] text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-md px-2 py-1 font-mono text-[9px] font-normal text-muted-foreground"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <details className="no-print mt-6 border-t pt-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-medium [&::-webkit-details-marker]:hidden">
                      A little more detail <Plus className="size-3.5" />
                    </summary>
                    <ul className="mt-4 space-y-3 pl-3.5 text-xs leading-relaxed text-muted-foreground">
                      {project.details.map((detail) => (
                        <li
                          key={detail}
                          className="list-disc marker:text-primary/50"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </details>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print mt-5 inline-flex items-center gap-2 text-xs font-medium text-primary hover:underline"
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Separator />

        <section
          id="education"
          aria-label="Education"
          className="section-anchor py-16 sm:py-20"
        >
          <SectionTitle
            number="03"
            label="Education"
            title="A solid foundation."
          />
          <div className="space-y-0">
            {cv.education.map((education, index) => (
              <article
                key={education.institution}
                className={`grid gap-4 py-7 first:pt-0 last:pb-0 md:grid-cols-[210px_1fr] md:gap-6 ${index ? "border-t" : ""}`}
              >
                <p className="font-mono text-[11px] text-muted-foreground md:pt-1">
                  {education.period}
                </p>
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[17px] font-medium tracking-[-.02em]">
                        {education.institution}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-muted-foreground">
                        {education.qualification}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`rounded-md px-2.5 py-1 text-[10px] font-medium ${index === 0 ? "border-primary/15 bg-accent text-primary" : "border-border bg-transparent text-muted-foreground"}`}
                    >
                      {index === 0 && <GraduationCap className="mr-1 size-3" />}
                      {education.highlight}
                    </Badge>
                  </div>
                  <p className="mt-3 text-[13px] text-muted-foreground">
                    {education.description}
                  </p>
                  {education.modules.length > 0 && (
                    <p className="mt-4 max-w-[610px] text-xs leading-[1.9] text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Modules:{" "}
                      </span>
                      {education.modules.join(" · ")}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <Separator />

        <section
          id="experience"
          aria-label="Work experience"
          className="section-anchor py-16 sm:py-20"
        >
          <SectionTitle
            number="04"
            label="Experience"
            title="People skills. Practical experience."
          />
          <div className="relative space-y-10 border-l pl-7 sm:pl-9 md:ml-[234px]">
            {cv.experience.map((experience) => (
              <article key={experience.company} className="relative">
                <span className="absolute -left-[32.5px] top-1.5 size-2.5 rounded-full border-2 border-background bg-[#a3b1d8] sm:-left-[40.5px]" />
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-medium tracking-[-.025em]">
                    {experience.role}
                    <span className="mx-2 font-normal text-muted-foreground">
                      /
                    </span>
                    {experience.company}
                  </h3>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {experience.period}
                  </p>
                </div>
                <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <MapPin className="size-3" />
                  {experience.location}
                </p>
                <p className="mt-4 max-w-[610px] text-[13px] leading-[1.8] text-muted-foreground">
                  {experience.description}
                </p>
                <ul className="mt-3 max-w-[610px] space-y-2 text-[13px] leading-[1.8] text-muted-foreground">
                  {experience.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-primary/50" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <Separator />

        <section
          id="skills"
          aria-label="Technical skills"
          className="section-anchor grid gap-8 py-16 sm:py-20 md:grid-cols-[210px_1fr] md:gap-6"
        >
          <div>
            <p className="section-label mb-3 flex items-center gap-3 text-muted-foreground">
              <span className="text-primary">05</span>
              <span className="h-px w-5 bg-border" />
              My toolkit
            </p>
            <h2 className="text-[29px] font-medium tracking-[-.04em]">
              Tools I work with.
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {cv.skills.map((group) => (
              <div key={group.category}>
                <h3 className="mb-4 text-xs font-medium text-muted-foreground">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="rounded-lg border-border bg-card px-3.5 py-2 text-xs font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <Separator />

        <section
          id="achievements"
          aria-label="Achievements"
          className="section-anchor py-16 sm:py-20"
        >
          <SectionTitle
            number="06"
            label="Along the way"
            title="A few proud moments."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {cv.achievements.map((achievement) => {
              const Icon =
                achievement.icon === "award"
                  ? Award
                  : achievement.icon === "trophy"
                    ? Trophy
                    : Braces;
              return (
                <article
                  key={achievement.title}
                  className="rounded-xl border bg-card p-6"
                >
                  <span className="mb-6 flex size-9 items-center justify-center rounded-lg bg-secondary">
                    <Icon
                      strokeWidth={1.5}
                      className="size-[18px] text-[#65746c]"
                    />
                  </span>
                  <p className="section-label text-[9px] text-muted-foreground">
                    {achievement.title}
                  </p>
                  <h3 className="mt-2 text-[16px] font-medium tracking-[-.02em]">
                    {achievement.result}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {achievement.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="section-anchor relative mb-12 overflow-hidden rounded-2xl bg-[#263fa6] px-7 py-10 text-white sm:mb-16 sm:px-10 sm:py-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-36 size-[500px] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-20 size-[370px] rounded-full border border-white/10"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-14">
            <div>
              <p className="section-label mb-5 text-[#c7d1ff]">
                The next chapter
              </p>
              <h2
                id="contact-heading"
                className="max-w-[430px] text-[32px] font-medium leading-[1.15] tracking-[-.045em] sm:text-[38px]"
              >
                {cv.contact.heading}
              </h2>
              <p className="mt-5 max-w-[395px] text-[13px] leading-[1.8] text-[#d6ddff]">
                {cv.contact.description}
              </p>
            </div>
            <div>
              <a
                href={`mailto:${cv.email}`}
                className="group mb-5 flex w-fit items-center gap-3 break-all text-[clamp(1rem,2.6vw,1.4rem)] font-medium tracking-[-.03em] underline decoration-white/30 underline-offset-8 hover:decoration-white"
              >
                {cv.email}
                <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <div className="no-print flex flex-wrap items-center gap-4">
                <CopyEmail email={cv.email} />
                <a
                  href={cv.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#d6ddff] hover:text-white"
                >
                  LinkedIn <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              {cv.phone && (
                <a
                  href={`tel:${cv.phone.replace(/\s/g, "")}`}
                  className="mt-5 inline-block text-xs text-[#d6ddff] hover:text-white"
                >
                  {cv.phone}
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-[1168px] flex-col justify-between gap-4 px-6 pb-8 sm:flex-row sm:items-center sm:px-10 sm:pb-10">
        <p className="text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} {cv.name}
          <span className="mx-2.5 text-border">/</span>Built with curiosity.
        </p>
        <div className="no-print flex flex-wrap items-center gap-5 text-[11px] text-muted-foreground">
          <a
            href={cv.links.personal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-primary"
          >
            Personal website
            <ArrowUpRight className="size-3" />
          </a>
          <a
            href={cv.cvFile}
            download
            className="inline-flex items-center gap-1 transition-colors hover:text-primary"
          >
            Download CV
            <ArrowDownToLine className="size-3" />
          </a>
          <a
            href="#"
            aria-label="Back to top"
            className="flex size-7 items-center justify-center rounded-full border transition-colors hover:bg-card"
          >
            <ArrowRight className="size-3 -rotate-90" />
          </a>
        </div>
      </footer>
    </>
  );
}
