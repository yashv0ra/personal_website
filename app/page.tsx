import type { ReactNode } from "react";

const links = [
  { label: "Resume", href: "/resume.pdf" },
  { label: "GitHub", href: "https://github.com/yashv0ra" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yashvora06/" },
];

const sidequests: { lead: string; rest: ReactNode }[] = [
  {
    lead: "Knocked on the cofounder’s door",
    rest: (
      <>
        {
          " (literally) to land my first engineering internship. Learned how to "
        }
        <a
          className="inline-link"
          href="/embedded-systems-motor-test-rig.jpg"
          target="_blank"
          rel="noopener noreferrer"
        >
          build embedded systems
        </a>
        {" with no prior experience."}
      </>
    ),
  },
  {
    lead: "Ranked #710 in the world at Smash Bros,",
    rest: " and I’ve been organizing 300+ entrant tournaments since sophomore year of high school.",
  },
  {
    lead: "Automated coursework with agentic loops",
    rest: " in January 2026, then used those skills to build Hyphen’s company-wide AI GTM brain in my first month full-time.",
  },
  {
    lead: "Held 6 leadership roles in college,",
    rest: " including leading a consulting team for a food bank and co-founding a professional club",
  },
];

const work = [
  {
    company: "Hyphen",
    dates: "Jul 2026 – Oct 2026",
    role: "GTM Engineer",
    bullets: [
      "Generated 47 meetings with $10.5M in deal value, co-owned pipeline from discovery to close across 33 accounts",
      "Created an AI-native, company-wide GTM brain saving >30 hours/week across Attio, Clay, Granola, NetSuite",
      "Led development and presentation of 7 large-scale assets for key clients such as Meta, Amazon, Google",
      "Represented Hyphen at 2 conferences and 5 customer sites, including Angie’s, Aramark, and Travis Air Force Base",
    ],
  },
  {
    company: "Apple",
    dates: "May 2025 – Aug 2025",
    role: "Engineering Program Manager Intern",
    bullets: [
      "Built a solution to optimize Apple’s internal feature development cycle, minimizing conflicts across teams. Iterated through feedback and improvements with 20+ programs to improve throughput by 72% across SWE Programs",
      "Orchestrated project timelines and managed execution for 3 feature sets involving internal UX improvement initiatives",
      "Developed a RAG-based AI system to analyze developer inputs and recommend cross-impacted teams",
      "Tracked issues and blockers across 180+ personnel, analyzing data using SQL dashboards to optimize resources",
    ],
  },
  {
    company: "Hyphen",
    dates: "Jun 2024 – Aug 2024",
    role: "Hardware Engineering Intern",
    bullets: [
      "Designed and hand-built a proprietary motor testing protocol utilizing Arduino NFC, CAN protocol, Solidworks, and Python: estimated to save 1080+ engineer hours / year and >$120k / year in damages",
      "Optimized the sales funnel with an automated protocol through Excel and Salesforce generating ~15 new leads / month",
      "Wrote a customer case study to bolster the first-ever launch of a Chipotle production use case in Aug 2024",
    ],
  },
  {
    company: "Kwality Foods",
    dates: "May 2023 – July 2023",
    role: "Operations Intern",
    bullets: [
      "Personally closed a deal for a new franchise location in Carmel, IN - projected to make >$200k/yr in revenue",
      "Employed a variety of marketing techniques to garner a ~47% increase in website traffic. Main techniques included SEO, enhancing social media presence, redesigning the website, and specifically targeting a younger demographic",
    ],
  },
];

const projects: { name: string; tag: string; text: ReactNode }[] = [
  {
    name: "Boa",
    tag: "Advising",
    text: "GTM and fundraising advisor for a seed-stage startup building in procurement. Occasionally provide blankets, ramen, and other miscellaneous supplies.",
  },
  {
    name: "Varsity Smash Bros.",
    tag: "Community",
    text: (
      <>
        {
          "Founded and captained Purdue’s first-ever Smash Bros. varsity team. Bootstrapped our funding and worked directly with administrators. We were one of the best teams in the Midwest, and the "
        }
        <strong>
          best in the country without an official esports program.
        </strong>
      </>
    ),
  },
  {
    name: "Buildspace",
    tag: "Nights & Weekends S5",
    text: "Built a voice-to-voice agent before GPT-4o came out. The idea was an AI workout coach that would learn your routines and keep you motivated. Got a lot of experience building and talking directly to users, loved the experience",
  },
];

function Links({ className }: { className: string }) {
  return (
    <nav className={className}>
      {links.map((link) => (
        <a key={link.label} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default function Home() {
  return (
    <main className="wrap">
      <header className="hero">
        <h1>Hi, I’m Yash Vora.</h1>
        <p className="subtitle">I build and operate GTM systems.</p>
        <Links className="links" />
        <div className="intro">
          <p>
            I’m a technical GTM specialist from Palo Alto and a Purdue graduate.
            My interests are in all things startup and technology, especially
            how AI can be used tastefully to enable sales processes.
          </p>
          <p>
            My specialty is in building GTM systems and working directly with
            customers, as well as owning projects from discovery through
            delivery. Think{" "}
            <strong>
              forward-deployed GTM engineering, applied AI, or technical
              outbound.
            </strong>
          </p>
          <p>
            I&apos;m a generalist and a hustler at heart &amp; love
            sidequesting. Here&apos;s a couple examples:
          </p>
          <ul className="sidequests">
            {sidequests.map((item) => (
              <li key={item.lead}>
                <strong>{item.lead}</strong>
                {item.rest}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="section">
        <h2>Work</h2>
        {work.map((job) => (
          <article key={`${job.company}-${job.dates}`} className="card">
            <div className="card-head">
              <strong className="company">{job.company}</strong>
              <span className="meta">{job.dates}</span>
            </div>
            <p className="role">{job.role}</p>
            <ul className="bullets">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section">
        <h2>Projects</h2>
        {projects.map((project) => (
          <article key={project.name} className="card">
            <div className="card-head">
              <strong className="project">{project.name}</strong>
              <span className="meta">{project.tag}</span>
            </div>
            <p className="body">{project.text}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <Links className="links small" />
      </footer>
    </main>
  );
}
