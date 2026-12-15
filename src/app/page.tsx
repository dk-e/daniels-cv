import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Mail,
  Phone,
  Globe,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrintButton } from "@/components/print-button";
import { InlineNote } from "@/components/inline-note";
import { ProjectDetails } from "@/components/project-details";
import { CopyEmail } from "@/components/copy-email";
import { cv } from "@/content/cv";

type SectionId =
  | "profile"
  | "education"
  | "projects"
  | "skills"
  | "experience"
  | "achievements";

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
      {children}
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

export default function Home() {
  return (
    <>
      <a href="#cv" className="skip-link">
        Skip to CV
      </a>
      <div className="document-wrap">
        <nav
          className="document-toolbar no-print"
          aria-label="Document actions"
        >
          <span className="availability">Seeking a placement</span>
          <div className="document-actions flex items-center gap-1.5">
            <PrintButton />
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="download-button"
            >
              <a href={cv.cvFile} download aria-label="Download PDF">
                <ArrowDownToLine aria-hidden="true" className="size-3.5" />
                <span>
                  <span className="download-word">Download </span>PDF
                </span>
              </a>
            </Button>
          </div>
        </nav>

        <main id="cv" className="cv-paper">
          <header className="cv-header">
            <h1>{cv.name}</h1>
            <p className="role no-print">
              {" "}
              {cv.role} at{" "}
              <InlineNote label={cv.education[0].institution}>
                <p>{cv.education[0].description}</p>
                <p>{cv.education[0].modules.join(" · ")}</p>
              </InlineNote>
            </p>
            <address className="cv-contact">
              <div className="contact-line">
                <a href={`mailto:${cv.email}`}>
                  <Mail className="no-print" />
                  {cv.email}
                </a>
                <CopyEmail email={cv.email} />
                {cv.phone && (
                  <>
                    <span aria-hidden="true" className="contact-divider">
                      |
                    </span>
                    <a href={`tel:${cv.phone.replace(/\s/g, "")}`}>
                      <Phone className="no-print" />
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
                  <Globe className="no-print" />
                  {cv.links.personal.label}
                  <ArrowUpRight className="contact-arrow" aria-hidden="true" />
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
                  <ArrowUpRight className="contact-arrow" aria-hidden="true" />
                </a>
              </div>
            </address>
          </header>
          <CVSection id="profile" title="Profile">
            <p className="print-only">{cv.profile}</p>
            <p className="intro no-print">
              My team built{" "}
              <InlineNote label={cv.projects[0].name}>
                <p>
                  LinkLens breaks a URL into parts and explains what looks
                  suspicious. It runs in your browser and never stores the links
                  you enter.
                </p>
                <a
                  href={cv.projects[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try {cv.projects[0].name} ↗
                </a>
              </InlineNote>{" "}
              to help people spot phishing links. I also reached the national
              final of{" "}
              <InlineNote label={cv.achievements[0].title}>
                <p>{cv.achievements[0].description}</p>
              </InlineNote>
              .
            </p>
          </CVSection>

          <CVSection id="education" title="Education">
            {cv.education.map((item) => (
              <LogoEntry
                key={item.institution}
                logo={"logo" in item ? item.logo : undefined}
              >
                <div className="entry-heading">
                  <h3>{item.institution}</h3>
                  <p className="entry-date">{item.period}</p>
                </div>
                <p>{item.description}</p>
                {item.modules.length > 0 && (
                  <>
                    <details className="no-print">
                      <summary>
                        Course modules <ChevronDown size={15} />
                      </summary>
                      <ul>
                        {item.modules.map((module) => (
                          <li key={module}>{module}</li>
                        ))}
                      </ul>
                    </details>
                    <p className="education-modules print-only">
                      Modules: {item.modules.join(", ")}.
                    </p>
                  </>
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
                  <span className="entry-context"> — {project.context}</span>
                </h3>
                <p className="no-print">{project.summary}</p>
                <p className="stack no-print">{project.stack.join(" · ")}</p>
                <ProjectDetails name={project.name}>
                  <BulletList items={project.bullets} />
                </ProjectDetails>
              </article>
            ))}
          </CVSection>

          <CVSection id="skills" title="Technical skills">
            {cv.skills.map((group) => (
              <div key={group.category} className="skill-group">
                <h3>{group.category}:</h3> <p>{group.items.join(", ")}.</p>
              </div>
            ))}
          </CVSection>

          <CVSection id="achievements" title="Achievements">
            <div className="achievement-list">
              {cv.achievements.map((achievement) => (
                <p key={achievement.title} className="achievement-item">
                  <strong>
                    {achievement.title}
                    <span className="print-colon">:</span>
                  </strong>{" "}
                  <span>{achievement.description}</span>
                </p>
              ))}
            </div>
          </CVSection>

          <CVSection id="experience" title="Work experience">
            {cv.experience.map((job) => (
              <LogoEntry
                key={job.company}
                logo={"logo" in job ? job.logo : undefined}
              >
                <div className="entry-heading">
                  <h3>
                    {job.role}
                    <span className="entry-context"> — {job.company}</span>
                  </h3>
                  <p className="entry-date">{job.period}</p>
                </div>
                <p className="entry-location">{job.location}</p>
                {job.description && <p>{job.description}</p>}
                {job.bullets.length > 0 && <BulletList items={job.bullets} />}
              </LogoEntry>
            ))}
          </CVSection>
        </main>
        <footer className="document-footer no-print">
          <span>
            © {new Date().getFullYear()} {cv.name}
          </span>
          <a href={cv.cvFile} download>
            Download original CV <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </div>
    </>
  );
}
