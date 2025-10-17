import { useEffect, useMemo, useState } from 'react';
import { Trefoil } from 'ldrs/react';
import 'ldrs/react/Trefoil.css';
import Title from './title';
import './App.css';

const featuredApps = [
  {
    name: 'PrintAway – Smart Printing Service',
    description: 'Smart campus printing service letting students queue, pay, and track print jobs remotely.',
    stack: ['Flask', 'MongoDB', 'HTML/CSS', 'JavaScript'],
    highlight: 'Engineered full workflow with secure job handling, scheduling, and status dashboards.',
  },
  {
    name: 'CEASER – Cipher Using Steganography',
    description: 'Data security toolkit pairing classic ciphers with image-based steganography for layered protection.',
    stack: ['Python', 'Flask', 'Computer Vision'],
    highlight: 'Implemented dual-layer encryption ensuring tamper-proof communication for sensitive use-cases.',
  },
  {
    name: 'Telegram Bot for Municipal Corporation',
    description: 'Real-time grievance logging and notification bot serving municipal staff and residents.',
    stack: ['Node.js', 'Express.js', 'Telegram API', 'MongoDB'],
    highlight: 'Automated ticket creation, updates, and analytics for faster civic response cycles.',
  },
  {
    name: 'ShareCircle – Optimal Neighbourhood Sharing',
    description: 'Hyperlocal borrowing platform that recommends the nearest available resources and tracks usage.',
    stack: ['React.js', 'Node.js', 'Express.js', 'SQL'],
    highlight: 'Designed matchmaking logic that prioritises proximity, trust, and availability metrics.',
  },
];

const compactProjects = [
  'More Projects Coming Soon…',
  'Hackathon builds in progress',
  'Always shipping something new',
];

const skillBuckets = [
  { title: 'frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap', 'jQuery'] },
  { title: 'backend', items: ['Node.js', 'Express.js', 'SQL'] },
  { title: 'programming', items: ['Python', 'C'] },
  { title: 'tools', items: ['Git', 'GitHub', 'Postman'] },
];

const whatIDo = [
  'Full Stack Developer blending polished front-end design with solid back-end logic.',
  'Builds responsive, user-friendly applications targeting real-world problems.',
  'Regularly works with React.js, Node.js, Express.js, and SQL.',
];

const areasOfInterest = [
  'Modern web development, especially real-time applications and full-stack architectures.',
  'UI/UX optimization and exploring new tools/frameworks for high-impact solutions.',
];

const learningNow = [
  'Advanced React patterns and Next.js for server-side rendering.',
  'Cloud deployment with AWS for scalable delivery.',
  'Database optimization (SQL) and TypeScript for stronger reliability.',
];

const education = [
  {
    title: 'B.Tech in Information Technology',
    timeline: '2024–2028',
    school: 'M. Kumarasamy College of Engineering',
  },
  {
    title: 'HSC – Maths & Computer Science',
    timeline: 'Completed',
    school: 'Shri Maruthi Matric School',
  },
];

const achievements = 'Scored 93% overall (school second in SSLC; top mark in HSC).';

const contactLinks = [
  { label: 'Discord', display: 'discord.gg/vd53vtqb', href: 'https://discord.gg/vd53vtqb' },
  { label: 'Instagram', display: '@sanjayr.20', href: 'https://instagram.com/sanjayr.20' },
  { label: 'LinkedIn', display: 'linkedin.com/in/sanjay-r-2b3840328', href: 'https://www.linkedin.com/in/sanjay-r-2b3840328' },
  { label: 'Pinterest', display: 'pinterest.com/LesserLiving', href: 'https://pinterest.com/LesserLiving' },
  { label: 'Email', display: 'sanjayr20606@gmail.com', href: 'mailto:sanjayr20606@gmail.com' },
];

const techStackLinks = [
  { label: 'C', href: 'https://devdocs.io/c/' },
  { label: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { label: 'HTML5', href: 'https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5' },
  { label: 'Bootstrap', href: 'https://getbootstrap.com/' },
  { label: 'EJS', href: 'https://ejs.co/' },
  { label: 'Express.js', href: 'https://expressjs.com/' },
  { label: 'jQuery', href: 'https://api.jquery.com/' },
  { label: 'Node.js', href: 'https://nodejs.org/' },
];

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const groupedCompactProjects = useMemo(() => {
    const columns = [[], [], []];
    compactProjects.forEach((project, index) => {
      columns[index % 3].push(project);
    });
    return columns;
  }, []);

  if (isLoading) {
    return (
      <div className="app-loader">
        <div className="app-loader__inner">
          <Trefoil
            size="64"
            stroke="4"
            strokeLength="0.28"
            bgOpacity="0.12"
            speed="1.4"
            color="#7f5af0"
          />
          <p className="app-loader__label">Loading magic&hellip;</p>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio">
      <Title />
      <main className="portfolio__main">
        <section className="hero" id="home">
          <header className="hero__header">
            <p className="hero__eyebrow">Sanjay R &bull; Dynamic Full Stack Developer</p>
            <h1>Building sleek, responsive web applications end-to-end.</h1>
            <p className="hero__lead">
              Full stack developer blending polished front-end experiences with dependable back-end logic. I design,
              build, and ship modern web products powered by React.js, Node.js, Express.js, and SQL &mdash; always with a
              curiosity for solving real-world problems.
            </p>
            <div className="hero__actions">
              <a className="pill primary" href="#projects">View projects</a>
              <a className="pill" href="mailto:sanjayr20606@gmail.com">Let&apos;s collaborate</a>
            </div>
          </header>
          <blockquote className="hero__quote">
            <p>&ldquo;Ready to build your next big idea!&rdquo;</p>
            <footer>&mdash; Sanjay R</footer>
          </blockquote>
        </section>

        <section className="section" id="projects">
          <div className="section__head">
            <h2>#projects</h2>
            <span>Solution-driven builds &amp; experiments</span>
          </div>
          <article className="projects__group">
            <header>
              <h3>#highlighted-builds</h3>
              <a href="#contact" className="inline-link">Collaborate →</a>
            </header>
            <div className="projects__grid">
              {featuredApps.map((app) => (
                <div className="project-card" key={app.name}>
                  <div className="project-card__meta">
                    {app.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <h4>{app.name}</h4>
                  <p>{app.description}</p>
                  <p className="project-card__note">{app.highlight}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="projects__group compact">
            <header>
              <h3>#ongoing</h3>
              <span>Always iterating &amp; exploring</span>
            </header>
            <div className="projects__columns">
              {groupedCompactProjects.map((column, columnIndex) => (
                <div className="projects__column" key={`column-${columnIndex}`}>
                  {column.map((project) => (
                    <div className="mini-card" key={project}>
                      <p>{project}</p>
                      <span className="mini-card__status">stay tuned</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="section" id="skills">
          <div className="section__head">
            <h2>#skills</h2>
            <span>Stack &amp; playground</span>
          </div>
          <div className="skills-grid">
            {skillBuckets.map((bucket) => (
              <div className="skills-grid__card" key={bucket.title}>
                <h3>{bucket.title}</h3>
                <div className="chip-list">
                  {bucket.items.map((item) => (
                    <span className="chip" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="section__head">
            <h2>#about-me</h2>
            <span>Purpose-driven maker from India</span>
          </div>
          <div className="about">
            <div className="about__bio">
              <div className="about__block">
                <h3>#what-i-do</h3>
                <ul className="about__list">
                  {whatIDo.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="about__block">
                <h3>#areas-of-interest</h3>
                <ul className="about__list">
                  {areasOfInterest.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="about__block">
                <h3>#learning-now</h3>
                <ul className="about__list">
                  {learningNow.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
            <aside className="about__facts" id="extras">
              <h3>#education</h3>
              <div className="education">
                {education.map((item) => (
                  <div className="education-card" key={item.title}>
                    <p className="education-card__title">{item.title}</p>
                    <p className="education-card__school">{item.school}</p>
                    <p className="education-card__timeline">{item.timeline}</p>
                  </div>
                ))}
              </div>
              <div className="about__achievement">
                <h4>#achievements</h4>
                <p>{achievements}</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="resume">
          <div className="section__head">
            <h2>#resume</h2>
            <span>Snapshot &amp; downloadable copy</span>
          </div>
          <div className="resume-card">
            <div className="resume-card__frame">
              <img src="/resume.jpg" alt="Resume of Sanjay R" />
            </div>
            <a className="pill primary" href="/resume.jpg" target="_blank" rel="noopener noreferrer">Open resume</a>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section__head">
            <h2>#contacts</h2>
            <span>Let&apos;s get something in motion</span>
          </div>
          <div className="contact">
            <div className="contact__card">
              <h3>Availability</h3>
              <p>
                I&apos;m open for freelance collaborations, product engineering roles, and mentorship opportunities. If you
                have a bold idea or a complex workflow to untangle, let&apos;s turn it into a fast, reliable web
                experience.
              </p>
            </div>
            <div className="contact__links">
              {contactLinks.map((link) => (
                <a className="mini-card" key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                  <span>{link.label}</span>
                  <strong>{link.display}</strong>
                </a>
              ))}
            </div>
            <div className="contact__tech">
              <h3>Tech stack quick links</h3>
              <div className="chip-list">
                {techStackLinks.map((item) => (
                  <a
                    key={item.label}
                    className="chip chip--link"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
