import type { ReactNode } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  CodeXml,
  GraduationCap,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PrintButton } from "@/components/print-button";
import { cv } from "@/content/cv";

const sectionIcons = {
  profile: UserRound,
  education: GraduationCap,
  projects: CodeXml,
  skills: Braces,
  experience: BriefcaseBusiness,
  achievements: Award,
};

function CVSection({
  id,
  title,
  children,
}: {
  id: keyof typeof sectionIcons;
  title: string;
  children: ReactNode;
}) {
  const Icon = sectionIcons[id];
  return (
    <section id={id} className="cv-section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="cv-section-title">
        <Icon aria-hidden="true" className="section-icon" />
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
            <span className="brand-mark" aria-hidden="true">
              {cv.initials}
              <span>.</span>
            </span>
            {cv.domain}
            <span className="domain-divider">/</span>
            <span>Curriculum vitae</span>
          </a>
          <div className="flex items-center gap-1.5">
            <PrintButton />
            <Button
              asChild
              variant="default"
              size="sm"
              className="download-button"
            >
              <a href={cv.cvFile} download>
                <ArrowDownToLine aria-hidden="true" className="size-3.5" />
                Download PDF
              </a>
            </Button>
          </div>
        </nav>

        <main id="cv" className="cv-paper">
          <header className="cv-header">
            <div className="cv-heading-row">
              <div>
                <p className="cv-eyebrow no-print">{cv.role}</p>
                <h1>
                  {cv.name}
                  <span className="name-dot no-print" aria-hidden="true">
                    .
                  </span>
                </h1>
              </div>
              <div className="security-mark no-print" aria-hidden="true">
                <span className="security-orbit" />
                <span className="security-node" />
                <span className="security-shield">
                  <ShieldCheck strokeWidth={1.4} />
                </span>
              </div>
            </div>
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
                </a>
              </div>
            </address>
            <p className="availability no-print">
              <span aria-hidden="true" />
              {cv.availability}
            </p>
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
                <h3>{group.category}:</h3>{" "}
                <p>
                  {group.items.map((skill, index) => (
                    <span key={skill} className="skill-label">
                      {skill}
                      <span className="skill-separator">
                        {index < group.items.length - 1 ? ", " : "."}
                      </span>
                    </span>
                  ))}
                </p>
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
          <span>{cv.name}</span>
          <a href={cv.cvFile} download>
            Download original CV <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </div>
    </>
  );
}
