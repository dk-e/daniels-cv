import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { LinkChecker } from "@/components/link-checker";
import { PrintButton } from "@/components/print-button";
import { Skyline } from "@/components/skyline";
import { cv } from "@/content/cv";

const demos: Record<string, ReactNode> = {
  LinkLens: <LinkChecker />,
  "Personal website": <Skyline />,
};

type SectionId =
  "education" | "projects" | "skills" | "experience" | "achievements";

function CVSection({
  id,
  title,
  children,
}: {
  id: SectionId;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="cv-section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="cv-section-title">
        {title}
      </h2>
      <div className="cv-section-body">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="cv-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function LogoEntry({ logo, children }: { logo?: string; children: ReactNode }) {
  return (
    <article className="cv-entry logo-entry">
      {logo && (
        <Image
          src={logo}
          alt=""
          width={36}
          height={36}
          className="entry-logo no-print"
        />
      )}
      <div className="entry-details">{children}</div>
    </article>
  );
}

function EntryHeading({
  children,
  period,
}: {
  children: ReactNode;
  period: string;
}) {
  return (
    <div className="entry-heading">
      <h3>{children}</h3>
      <span className="leader no-print" aria-hidden="true" />
      <p className="entry-date">{period}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#cv" className="skip-link">
        Skip to CV
      </a>
      <div className="document-wrap">
        <main id="cv" className="cv-paper">
          <header className="cv-header">
            <h1>{cv.name}</h1>
            <p className="intro no-print">{cv.intro}</p>
            <address className="cv-contact">
              <div className="contact-line">
                <span className="contact-email">
                  <a href={`mailto:${cv.email}`}>{cv.email}</a>
                  <CopyEmail email={cv.email} />
                </span>
                {cv.phone && (
                  <>
                    <span aria-hidden="true" className="contact-divider">
                      |
                    </span>
                    <a href={`tel:${cv.phone.replace(/\s/g, "")}`}>
                      {cv.phone}
                    </a>
                  </>
                )}
              </div>
              <div className="contact-line">
                <a
                  href={cv.links.personal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cv.links.personal.label}
                </a>
                <span aria-hidden="true" className="contact-divider">
                  |
                </span>
                <a
                  href={cv.links.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="no-print">LinkedIn</span>
                  <span className="print-only">{cv.links.linkedin.label}</span>
                </a>
              </div>
            </address>
            <div className="document-actions no-print">
              <a href={cv.cvFile} download className="download-button">
                Download PDF
              </a>
              <PrintButton />
            </div>
          </header>

          <section
            id="profile"
            className="cv-section print-only"
            aria-labelledby="profile-heading"
          >
            <h2 id="profile-heading" className="cv-section-title">
              Profile
            </h2>
            <p>{cv.profile}</p>
          </section>

          <CVSection id="education" title="Education">
            {cv.education.map((item) => (
              <LogoEntry key={item.institution} logo={item.logo}>
                <EntryHeading period={item.period}>
                  {item.institution}
                </EntryHeading>
                <p>{item.description}</p>
                {item.modules.length > 0 && (
                  <p className="education-modules">
                    Modules: {item.modules.join(", ")}.
                  </p>
                )}
              </LogoEntry>
            ))}
          </CVSection>

          <CVSection id="projects" title="Technical projects">
            {cv.projects.map((project) => (
              <article key={project.name} className="cv-entry cv-project">
                <h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="project-arrow"
                    />
                  </a>
                  <span className="entry-context print-only">
                    {" "}
                    — {project.context}
                  </span>
                </h3>
                <p className="no-print">{project.summary}</p>
                {demos[project.name]}
                <p className="stack no-print">
                  Built with {project.stack.join(", ")}
                </p>
                <div className="print-only">
                  <BulletList items={project.bullets} />
                </div>
              </article>
            ))}
          </CVSection>

          <CVSection id="skills" title="Technical skills">
            {cv.skills.map((group) => (
              <div key={group.category} className="skill-group">
                <h3>
                  {group.category}
                  <span className="print-colon">:</span>
                </h3>{" "}
                <p>{group.items.join(", ")}</p>
              </div>
            ))}
          </CVSection>

          <CVSection id="achievements" title="Achievements">
            {cv.achievements.map((achievement) => (
              <div key={achievement.title} className="achievement-item">
                <h3>
                  {achievement.title}
                  <span className="print-colon">:</span>
                </h3>{" "}
                <p>{achievement.description}</p>
              </div>
            ))}
          </CVSection>

          <CVSection id="experience" title="Work experience">
            {cv.experience.map((job) => (
              <LogoEntry key={job.company} logo={job.logo}>
                <EntryHeading period={job.period}>
                  {job.role}
                  <span className="entry-context">, {job.company}</span>
                </EntryHeading>
                <p className="entry-location">{job.location}</p>
                {job.description && <p>{job.description}</p>}
                {job.bullets.length > 0 && <BulletList items={job.bullets} />}
              </LogoEntry>
            ))}
          </CVSection>
        </main>
      </div>
    </>
  );
}
