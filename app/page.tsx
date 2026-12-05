const links = [
  { label: "Resume", href: "/resume.pdf" },
  { label: "GitHub", href: "https://github.com/yashv0ra" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yashvora06/" },
];

const sidequests = [
  {
    lead: "Knocked on the cofounder’s door",
    rest: " (literally) to land my first engineering internship.",
  },
  {
    lead: "Ranked #710 in the world at Smash Bros,",
    rest: " and I’ve been organizing 70+ entrant tournaments since sophomore year of high school.",
  },
  {
    lead: "Automated coursework with agentic loops",
    rest: " in January 2026, then used those skills to build Hyphen’s company-wide AI GTM brain in my first month full-time.",
  },
  {
    lead: "Held 6 leadership roles in college,",
    rest: " from consulting to orientation leadership to finance.",
  },
];

const work = [
  {
    company: "Hyphen",
    dates: "Jul – Oct 2026",
    role: "GTM Engineer",
    bullets: [
      "Generated 47 meetings worth $2.6M in deal value, and co-owned the pipeline from discovery to close across 33 accounts.",
      "Built an AI-native, company-wide GTM brain across Attio, Clay, Granola, NetSuite, Smartlead and HeyReach.",
      "Led 7 large-scale assets for key clients such as Meta, Amazon and Google, and presented them.",
      "Represented Hyphen at 2 conferences and 5 customer sites, including Angie’s, Aramark and Travis Air Force Base.",
    ],
  },
  {
    company: "Apple",
    dates: "May – Aug 2025",
    role: "Engineering Program Manager Intern",
    bullets: [
      "Built a system to cut conflicts in Apple’s internal feature development cycle, iterating with 20+ programs to raise SWE throughput 72%.",
      "Ran timelines and execution for 3 feature sets in internal UX improvement initiatives.",
      "Developed a RAG-based AI system that reads developer inputs and recommends cross-impacted teams.",
      "Tracked issues and blockers across 180+ people, using SQL dashboards to optimize resources.",
    ],
  },
  {
    company: "Hyphen",
    dates: "Jun – Aug 2024",
    role: "Hardware Engineering Intern",
    bullets: [
      "Designed and hand-built a motor testing protocol (Arduino NFC, CAN, SolidWorks, Python), estimated to save 1,080+ engineer hours and $120k+ in damages a year.",
      "Automated part of the sales funnel with Excel and Salesforce, generating ~15 new leads a month.",
      "Wrote the customer case study behind Hyphen’s first Chipotle production launch (Aug 2024).",
    ],
  },
];

const projects = [
  {
    name: "Boa",
    tag: "Advising",
    text: "GTM and fundraising advisor for a seed-stage startup building in procurement. Occasionally provide blankets, ramen, and other miscellaneous supplies.",
  },
  {
    name: "Varsity Smash Bros.",
    tag: "Community",
    text: "Founded and captained Purdue’s first-ever Smash Bros. varsity team. Bootstrapped our funding and worked directly with administrators. We were one of the best teams in the Midwest, and the best in the country without an official esports program.",
  },
  {
    name: "Buildspace",
    tag: "Nights & Weekends S5",
    text: "Built a voice-to-voice agent before GPT-4o came out: An AI workout coach that would learn your routines and keep you motivated. Got a lot of experience building and talking directly to users, loved the experience",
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
        <p className="subtitle">I build and operate self-evolving GTM systems.</p>
        <Links className="links" />
        <div className="intro">
          <p>
            I’m a 22-year-old technical GTM specialist from Palo Alto and a Purdue graduate. My
            interests are in all things startup and technology, including AI,
            robotics, and more.
          </p>
          <p>
            I thrive in roles where I can build GTM systems and work directly
            with customers, as well as own projects from discovery through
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
