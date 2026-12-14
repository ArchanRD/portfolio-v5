import type { ReactNode } from "react";
import { education, person, sideProjects, skills, socials, workLog } from "@/content/record";
import { ThemeToggle } from "@/components/theme-toggle";
import { RacingReplayDisclosure } from "@/components/racing-replay";
import { LocalTime } from "@/components/local-time";

function Out() {
  return (
    <svg className="icon out" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M2.5 7.5 7.5 2.5M3.5 2.5h4v4" />
    </svg>
  );
}

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Home() {
  const github = socials.find((social) => social.label === "GitHub");

  return (
    <div className="page" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top">archan.dev</a>
        <ThemeToggle />
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#side-projects">Lab</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="intro" aria-labelledby="name">
          <h1 id="name">{person.name}</h1>
          <div className="intro-copy">
            <p className="role">{person.discipline}</p>
            <p>{person.summary}</p>
            <p className="location">{person.place}</p>
            <div className="hero-links">
              {github && <a href={github.href} target="_blank" rel="noreferrer">GitHub <Out /></a>}
            </div>
          </div>
        </section>

        <Section id="experience" label="Experience">
          {workLog.map((w) => (
            <div className="entry" key={`${w.org}-${w.role}`}>
              <span className="mono muted">{w.period}</span>
              <div>
                <p>
                  {w.role}, {w.href ? <a href={w.href} target="_blank" rel="noreferrer">{w.org}</a> : w.org}
                </p>
                <ul>
                  {w.remarks.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Section>

        <Section id="side-projects" label="Lab">
          <div className="side-projects">
            {sideProjects.map(({ name, href, area, description, stack, replay }) => (
              <article className="side-project" key={name}>
                <h3>
                  {href ? <a href={href}>{name} <Out /></a> : name}
                </h3>
                <p className="muted">{area}</p>
                <p>{description}</p>
                <p className="mono muted">{stack}</p>
                {replay && <RacingReplayDisclosure />}
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" label="Education">
          {education.map((e) => (
            <div className="entry" key={e.course}>
              <span className="mono muted">{e.period}</span>
              <p>
                {e.course}
                <span className="muted">, {e.school}</span>
              </p>
            </div>
          ))}
        </Section>

        <Section id="stack" label="Stack">
          <div className="stack-grid">
            {skills.map(({ group, items }) => (
              <div className="stack-group" key={group}>
                <h3>{group}</h3>
                <ul>
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" label="Contact">
          <div className="contact-links">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            {socials.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </div>
        </Section>

      </main>

      <footer className="footer">
        <span>archan.dev</span>
        <span className="mono">
          Vadodara, <LocalTime />
        </span>
      </footer>
    </div>
  );
}
