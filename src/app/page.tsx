import type { ReactNode } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { PrintButton } from "@/components/print-button";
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
          <a href={cv.url} className="document-domain">
            <strong>{cv.firstName.toUpperCase()}</strong> {cv.lastName}
            <span aria-hidden="true" className="brand-copyright">
              ©
            </span>
          </a>
          <div className="document-actions flex items-center gap-1.5">
            <ThemeToggle />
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
            <div className="cv-heading-row">
              <h1>{cv.name}</h1>
            </div>
            <div className="cv-sidebar">
              <p className="sidebar-bio no-print">
                <strong>{cv.name}</strong>, {cv.role} at{" "}
                {cv.education[0].institution}.
              </p>
              <address className="cv-contact">
                <div className="contact-line">
                  <a href={`mailto:${cv.email}`}>{cv.email}</a>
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
                    <ArrowUpRight
                      className="contact-arrow"
                      aria-hidden="true"
                    />
                  </a>
                  <span aria-hidden="true" className="contact-divider">
                    |
                  </span>
                  <a
                    href={cv.links.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cv.links.linkedin.label}
                    <ArrowUpRight
                      className="contact-arrow"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </address>
              <p className="availability no-print">
                <span aria-hidden="true" />
                {cv.availability}
              </p>
              <p className="sidebar-note no-print">
                Curriculum vitae
                <br />
                <span>{cv.domain}</span>
              </p>
            </div>
          </header>

          <CVSection id="profile" title="Profile">
            <p>{cv.profile}</p>
          </CVSection>

          <CVSection id="education" title="Education">
            {cv.education.map((item) => (
              <article key={item.institution} className="cv-entry">
                <div className="entry-heading">
                  <h3>{item.institution}</h3>
                  <p className="entry-date">{item.period}</p>
                </div>
                <p>{item.description}</p>
                {item.modules.length > 0 && (
                  <p className="education-modules">
                    Modules: {item.modules.join(", ")}.
                  </p>
                )}
              </article>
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
                <BulletList items={project.bullets} />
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

          <CVSection id="experience" title="Work experience">
            {cv.experience.map((job) => (
              <article key={job.company} className="cv-entry">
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
              </article>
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
