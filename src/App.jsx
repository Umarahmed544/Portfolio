import { useEffect } from 'react';

function Badge({ label }) {
  return <span className="badge">{label}</span>;
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-copy">{description}</p> : null}
    </div>
  );
}

function TimelineItem({ title, subtitle, dates, bullets }) {
  return (
    <article className="timeline-card">
      <div className="timeline-marker" />
      <div>
        <div className="timeline-header">
          <div>
            <h3>{title}</h3>
            <p className="subtitle">{subtitle}</p>
          </div>
          <p className="dates">{dates}</p>
        </div>
        <ul>
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ProjectCard({ index, title, role, teamSize, duration, bullets, link }) {
  return (
    <article className="project-card">
      <div className="project-index">0{index}</div>
      <div className="project-meta-row">
        <h3>{title}</h3>
        <span className="project-duration">{duration}</span>
      </div>
      <p className="subtitle">
        {role} | Team Size: {teamSize}
      </p>
      <ul>
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {link ? (
        <a className="text-link" href={link} target="_blank" rel="noreferrer">
          Visit Project
        </a>
      ) : null}
    </article>
  );
}

function CapabilityCard({ title, description }) {
  return (
    <article className="capability-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

function Icon({ name }) {
  const icons = {
    phone: (
      <path d="M7.5 4.5h2.7l1.35 3.38-1.7 1.46a14.3 14.3 0 0 0 4.81 4.81l1.46-1.7 3.38 1.35v2.7A1.5 1.5 0 0 1 18 18a13.5 13.5 0 0 1-12-12A1.5 1.5 0 0 1 7.5 4.5Z" />
    ),
    email: (
      <path d="M4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h10.5a2.25 2.25 0 0 1 2.25 2.25v10.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 17.25V6.75Zm2.08-.38L12 10.3l5.42-3.93" />
    ),
    location: (
      <path d="M12 20.25s5.25-4.74 5.25-9a5.25 5.25 0 1 0-10.5 0c0 4.26 5.25 9 5.25 9Zm0-7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
    ),
    linkedin: (
      <path d="M7.13 8.25a1.13 1.13 0 1 0 0-2.25 1.13 1.13 0 0 0 0 2.25ZM6 9.75h2.25V18H6V9.75Zm3.75 0H12v1.13h.03c.31-.58 1.08-1.2 2.22-1.2 2.38 0 2.82 1.57 2.82 3.62V18h-2.25v-3.98c0-.95-.02-2.18-1.33-2.18-1.33 0-1.53 1.04-1.53 2.1V18H9.75V9.75Z" />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

function ContactCard({ icon, title, value, href, external = false }) {
  return (
    <a className="contact-link-card" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      <span className="contact-card-icon">
        <Icon name={icon} />
      </span>
      <div className="contact-card-copy">
        <p className="mini-label">{title}</p>
        <strong>{value}</strong>
      </div>
    </a>
  );
}

function InfoList({ items }) {
  return (
    <div className="info-list">
      {items.map((item) => (
        <div key={item.label} className="info-row">
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  useEffect(() => {
    const revealItems = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const linkedInUrl = 'https://www.linkedin.com/in/umar-ahmed-qureshi';
  const email = 'umarahmed544@gmail.com';

  const proofStats = [
    { value: '3.6+', label: 'Years Experience' },
    { value: '2x', label: 'Shopify Certifications' },
    { value: '5+', label: 'Shopify Apps Built' },
    { value: '4+', label: 'Full-Stack Projects' },
  ];

  const roleSnapshot = [
    { label: 'Current Role', value: 'Shopify Developer' },
    { label: 'Company', value: 'Zehntech Technologies' },
    { label: 'Primary Focus', value: 'Shopify Apps, Liquid, React, APIs' },
    { label: 'Location', value: 'Indore, Madhya Pradesh' },
  ];

  const contactItems = [
    {
      icon: 'phone',
      title: 'Phone',
      value: '+91 9630452075',
      href: 'tel:+919630452075',
    },
    {
      icon: 'email',
      title: 'Email',
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: 'location',
      title: 'Location',
      value: 'Indore, Madhya Pradesh',
      href: 'https://maps.google.com/?q=Indore,Madhya+Pradesh',
      external: true,
    },
    {
      icon: 'linkedin',
      title: 'LinkedIn',
      value: 'umar-ahmed-qureshi',
      href: linkedInUrl,
      external: true,
    },
  ];

  const capabilityCards = [
    {
      title: 'Shopify App Development',
      description:
        'Builds production-grade Shopify apps using React, Remix, Node.js, Prisma, and PostgreSQL with OAuth, webhooks, and Shopify CLI.',
    },
    {
      title: 'Theme & Storefront Customization',
      description:
        'Designs performant Shopify storefronts using Liquid, custom sections, responsive components, and Storefront API integrations.',
    },
    {
      title: 'API & Integration Delivery',
      description:
        'Connects Shopify with third-party systems via GraphQL Admin API, REST API, webhooks, and background job pipelines.',
    },
  ];

  const skillGroups = [
    {
      title: 'Shopify Development',
      items: ['Shopify Apps', 'OAuth', 'Billing API', 'App Proxy', 'Webhooks', 'Polaris', 'GraphQL API', 'REST API', 'Theme Customization'],
    },
    {
      title: 'Front-End',
      items: ['React.js', 'Remix', 'JavaScript ES6+', 'TypeScript', 'HTML5', 'CSS3', 'TailwindCSS', 'Liquid'],
    },
    {
      title: 'Back-End & Databases',
      items: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'MySQL', 'Prisma ORM', 'OAuth 2.0'],
    },
    {
      title: 'Tools & Cloud',
      items: ['Git', 'GitHub', 'Shopify CLI', 'Jenkins', 'Postman', 'Vite', 'Render', 'Vercel', 'Firebase', 'Netlify'],
    },
  ];

  const experience = {
    title: 'Software Developer – Shopify',
    subtitle: 'Zehntech Technologies Pvt. Ltd., Indore',
    dates: 'June 2022 – Present',
    bullets: [
      'Built production-grade Shopify apps using React, Remix, Node.js, Prisma, and PostgreSQL.',
      'Developed OAuth-based secure merchant authentication, token refresh handling, and webhooks.',
      'Built automation tools: import/export engines, data-sync connectors, job queues, and notification systems.',
      'Worked with the full Shopify stack: REST, GraphQL Admin API, Storefront API, Events, and Metafields.',
      'Optimized API usage around rate limits, built retry logic and throttle-resistant job systems.',
      'Designed app UIs using React + Tailwind + Polaris-compatible components.',
      'Created background workers, custom app proxies, and marketplace sync flows.',
    ],
  };

  const projects = [
    {
      title: 'Mobile App Builder – Shopify App',
      role: 'Full-Stack Shopify Developer',
      teamSize: '2',
      duration: 'Ongoing',
      bullets: [
        'Built complete app backend with user modules, layout builder, events/logs tracking, and API services.',
        'Implemented automatic APK generation pipeline using Jenkins & build triggers.',
        'Built FCM push notification system and transactional email flow using Nodemailer.',
        'Added secure OAuth app installation and connection lifecycle management.',
      ],
    },
    {
      title: 'Bulk Import-Export – Shopify App',
      role: 'Shopify Developer',
      teamSize: '1',
      duration: '3 Months',
      bullets: [
        'Created robust CSV validation system with batching, error reporting & retry logic.',
        'Optimized import/export jobs to safely handle Shopify API rate limits.',
        'Synced products, orders, and customers using Admin APIs & background tasks.',
      ],
    },
    {
      title: 'MyLiveCart – Live Shopping App',
      role: 'Shopify Developer',
      teamSize: '3',
      duration: '6 Months',
      bullets: [
        'Built interactive live-shopping event features and backend service connector.',
        'Improved event streaming performance and shop-sync behavior using WebSockets.',
      ],
    },
    {
      title: 'Sign of the Times – E-commerce',
      role: 'Shopify Theme Developer',
      teamSize: '2',
      duration: 'Customization Support',
      bullets: [
        'Redesigned storefront UI with modern responsive Liquid components.',
        'Built custom product recommendation & search modules.',
        'Developed automation tools for import/export and marketplace sync.',
      ],
    },
  ];

  const components = [
    {
      name: 'APK Build Pipeline',
      detail:
        'Automated APK generation using Jenkins CI/CD with build triggers, deployment hooks, and real-time status notifications.',
    },
    {
      name: 'FCM Push Notification System',
      detail: 'Firebase Cloud Messaging integration for real-time push alerts with transactional email flows via Nodemailer.',
    },
    {
      name: 'CSV Import-Export Engine',
      detail: 'Robust bulk data processing with validation, batching, error reporting, and Shopify rate-limit safe retry logic.',
    },
    {
      name: 'OAuth App Installation Flow',
      detail: 'Secure Shopify OAuth lifecycle management with token refresh, session handling, and automatic webhook registration.',
    },
  ];

  return (
    <div className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />
      <div className="grid-overlay" />

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">UA</span>
          <span>Umar Ahmed</span>
        </a>

        <nav className="site-nav">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top" className="page">
        <section className="hero-panel is-visible" data-reveal>
          <div className="hero-copy">
            <p className="eyebrow">Shopify Developer in Indore | 3.6+ Years | Apps, Themes &amp; GraphQL API Expert</p>
            <h1>Shopify Developer building scalable apps, themes &amp; integrations that drive commerce.</h1>
            <p className="hero-text">
              I am Umar Ahmed Qureshi, a Shopify Developer based in Indore. I help merchants and teams
              build powerful Shopify apps, custom storefronts, and seamless third-party integrations that
              scale with their business every day.
            </p>

            <div className="hero-actions">
              <a className="primary-action" href={linkedInUrl} target="_blank" rel="noreferrer">
                Explore LinkedIn
              </a>
              <a className="secondary-action" href={`mailto:${email}`}>
                Hire Me
              </a>
            </div>

            <div className="inline-contact">
              <span>Indore, M.P</span>
              <span>+91 9630452075</span>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          </div>

          <aside className="hero-visual">
            <div className="visual-panel visual-panel-primary is-visible" data-reveal style={{ '--reveal-delay': '120ms' }}>
              <p className="mini-label">Delivery Pulse</p>
              <div className="visual-stat-stack">
                {proofStats.map((stat) => (
                  <div key={stat.label} className="visual-stat-card">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="visual-panel visual-panel-float is-visible" data-reveal style={{ '--reveal-delay': '220ms' }}>
              <p className="mini-label">Current Focus</p>
              <h3>Shopify app development, theme customization &amp; API integrations</h3>
              <div className="focus-strip">
                <span>Remix</span>
                <span>Liquid</span>
                <span>GraphQL</span>
                <span>Node.js</span>
              </div>
            </div>

            <div className="visual-panel visual-panel-wide is-visible" data-reveal style={{ '--reveal-delay': '320ms' }}>
              <p className="mini-label">Trusted Stack</p>
              <div className="visual-mini-grid">
                <span>Shopify CLI</span>
                <span>Polaris</span>
                <span>PostgreSQL</span>
                <span>Jenkins</span>
              </div>
            </div>
          </aside>
        </section>

        <section id="about" className="content-card split-layout advanced-split" data-reveal>
          <div>
            <SectionTitle
              eyebrow="Profile"
              title="Professional Summary"
              description="A high-trust introduction for recruiters, clients, and hiring managers reviewing technical fit."
            />
            <p className="body-copy">
              Shopify Developer with 3.6+ years of hands-on experience in building, customizing, and maintaining
              Shopify stores, themes, and custom apps. Strong expertise in Shopify theme development using Liquid,
              custom Shopify app development, and Shopify CLI-based workflows. Proven ability to deliver clean,
              scalable, performance-optimized solutions leveraging Shopify Admin, Storefront, and GraphQL APIs.
            </p>
          </div>

          <div className="achievement-list">
            {capabilityCards.map((card, index) => (
              <div key={card.title} data-reveal style={{ '--reveal-delay': `${index * 100}ms` }}>
                <CapabilityCard {...card} />
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="content-card" data-reveal>
          <SectionTitle
            eyebrow="Core Stack"
            title="Technical Skills"
            description="Grouped to show both platform depth and cross-functional delivery strength at a glance."
          />

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article
                key={group.title}
                className="skill-card"
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <h3>{group.title}</h3>
                <div className="badge-cluster">
                  {group.items.map((item) => (
                    <Badge key={item} label={item} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-card experience-layout" data-reveal>
          <div>
            <SectionTitle
              eyebrow="Experience"
              title="Professional Experience"
              description="Delivery across Shopify app development, storefront customization, API integrations, and automation pipelines."
            />
            <div className="timeline">
              <TimelineItem {...experience} />
            </div>
          </div>

          <aside className="experience-side-card" data-reveal style={{ '--reveal-delay': '140ms' }}>
            <p className="mini-label">Role Snapshot</p>
            <InfoList items={roleSnapshot} />
          </aside>
        </section>

        <section className="content-card compact-card" data-reveal>
          <SectionTitle
            eyebrow="Credentials"
            title="Certifications"
            description="Verified Shopify credentials demonstrating expertise in app development and platform delivery."
          />
          <div className="cert-grid">
            <article className="cert-card highlighted-card" data-reveal style={{ '--reveal-delay': '80ms' }}>
              <p className="mini-label">Certification</p>
              <h3>Shopify Developer Certification</h3>
            </article>
            <article className="cert-card highlighted-card" data-reveal style={{ '--reveal-delay': '160ms' }}>
              <p className="mini-label">Certification</p>
              <h3>Shopify App Development Certification</h3>
            </article>
          </div>
        </section>

        <section id="projects" className="content-card" data-reveal>
          <SectionTitle
            eyebrow="Selected Work"
            title="Key Projects"
            description="Project snapshots showcasing Shopify app development, theme customization, live commerce, and API-driven automation."
          />
          <div className="projects-grid projects-grid-advanced">
            {projects.map((project, index) => (
              <div key={project.title} data-reveal style={{ '--reveal-delay': `${index * 100}ms` }}>
                <ProjectCard index={index + 1} {...project} />
              </div>
            ))}
          </div>
        </section>

        <section className="content-card" data-reveal>
          <SectionTitle
            eyebrow="Engineering Highlights"
            title="Shopify Technical Highlights"
            description="Key technical modules and systems built across Shopify app projects, from CI/CD pipelines to OAuth flows."
          />
          <div className="component-grid">
            {components.map((component, index) => (
              <article
                key={component.name}
                className="component-card"
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` }}
              >
                <h3>{component.name}</h3>
                <p>{component.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-card contact-card contact-card-advanced" data-reveal>
          <div className="contact-copy">
            <SectionTitle
              eyebrow="Contact"
              title="Let's Build Something Great on Shopify"
              description="Available for Shopify app development, theme customization, API integrations, and full-stack e-commerce opportunities."
            />
          </div>

          <div className="contact-grid">
            {contactItems.map((item, index) => (
              <div key={item.title} data-reveal style={{ '--reveal-delay': `${80 + index * 80}ms` }}>
                <ContactCard {...item} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Umar Ahmed Qureshi. Shopify Developer Portfolio.</p>
      </footer>
    </div>
  );
}
