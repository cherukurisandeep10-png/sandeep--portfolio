"use client";

import { useEffect, useRef, useState } from "react";

/* ---------------- DATA ---------------- */

const CONTACT = {
  email: "sandeepchowdary613@gmail.com",
  phone: "(614) 953-2513",
  phoneHref: "tel:+16149532513",
  location: "Cincinnati, OH",
  linkedin: "https://www.linkedin.com/in/sandeep-chowdary-455176229",
  github: "https://github.com/cherukurisandeep10-png",
  youtube: "https://www.youtube.com/@pipelinepictures-007",
};

const EXPERTISE = [
  {
    icon: "☁️",
    title: "Warehouse Modernization",
    text: "Migrating on-premises Oracle & SQL Server platforms to cloud-native Snowflake architectures — phased from POC through production with improved reporting performance and scalability.",
    tags: ["Snowflake on AWS", "Oracle → Snowflake", "SQL Server → Snowflake", "Migration Strategy"],
  },
  {
    icon: "🔄",
    title: "ELT / CDC Pipelines",
    text: "Reliable, incremental pipelines using Snowpipe, Streams, Tasks, Dynamic Tables, DMS and CDC frameworks for structured & semi-structured data — near real-time and consistent.",
    tags: ["Snowpipe", "Streams & Tasks", "Dynamic Tables", "CDC", "AWS Glue"],
  },
  {
    icon: "🤖",
    title: "Snowflake Cortex AI",
    text: "AI-enabled analytics with Cortex Analyst, Cortex Search & Cortex Complete — natural-language querying, document summarization, and governed, responsible AI adoption.",
    tags: ["Cortex Analyst", "Cortex Search", "Snowpark", "NL → SQL"],
  },
  {
    icon: "📐",
    title: "Data Modeling",
    text: "Enterprise dimensional models — Star & Snowflake schemas, Fact/Dimension design and SCD Type 1 & 2 — built for reporting, clinical analytics and regulatory compliance.",
    tags: ["Star Schema", "Snowflake Schema", "SCD Type 1 & 2", "Kimball"],
  },
  {
    icon: "⚙️",
    title: "Performance & Quality",
    text: "Query and pipeline tuning with clustering keys, micro-partitioning, materialized views and warehouse sizing — plus automated validation, reconciliation and exception handling.",
    tags: ["Query Profiling", "Clustering Keys", "Data Reconciliation", "Snowpark"],
  },
  {
    icon: "🔒",
    title: "Governance & DevOps",
    text: "HIPAA-aware security with RBAC, Dynamic Data Masking and Row Access Policies — delivered through Terraform, CI/CD pipelines and controlled multi-environment releases.",
    tags: ["RBAC", "HIPAA", "Terraform", "CI/CD", "CodePipeline"],
  },
];

const PROJECTS = [
  {
    num: "01",
    domain: "Healthcare · MedPace",
    title: "Enterprise Migration: Oracle & SQL Server → Snowflake",
    text: "Led the migration of mission-critical healthcare applications from on-premises Oracle and SQL Server to Snowflake on AWS — designing cloud-native architectures and executing a phased rollout from proof of concept through production.",
    impact: "Modernized legacy platforms with materially faster reporting, better scalability, and lower operational overhead.",
    tags: ["Snowflake", "AWS S3", "DMS", "Snowpark", "Python"],
  },
  {
    num: "02",
    domain: "Healthcare · CareFirst",
    title: "Claims, Member & Provider Analytics Platform",
    text: "Built the enterprise healthcare data model for Claims, Members, Providers, Eligibility, Benefits, Authorizations and Enrollment — powering claims processing, provider analytics and member reporting.",
    impact: "Near real-time sync from legacy systems with validated, governed data across every healthcare domain.",
    tags: ["Star Schema", "CDC", "Streams", "Tasks", "Power BI"],
  },
  {
    num: "03",
    domain: "AI Analytics · Cortex AI",
    title: "Natural-Language Analytics with Cortex AI",
    text: "Introduced Snowflake Cortex AI on top of the stabilized migration platform — Cortex Analyst for NL-to-SQL generation, Cortex Search for semantic document retrieval, and automated reporting and summarization.",
    impact: "Business users explore data and generate insights in plain English — sharply reducing manual reporting effort.",
    tags: ["Cortex Analyst", "Cortex Search", "Cortex Complete", "Governance"],
  },
  {
    num: "04",
    domain: "Banking · TCS",
    title: "Regulatory ETL at Enterprise Scale",
    text: "Designed and tuned Informatica PowerCenter ETL across Oracle, SQL Server and DB2 for financial reporting — complex PL/SQL transformations, dimensional models, and Control-M scheduling with SLA-driven production support.",
    impact: "Reliable daily production loads with robust error handling, restartability and reconciliation.",
    tags: ["Informatica", "PL/SQL", "DB2", "Control-M", "Shell Scripting"],
  },
];

const EXPERIENCE = [
  {
    id: "medpace",
    client: "MedPace",
    place: "Cincinnati, OH · Hybrid",
    role: "Sr. Data Engineer",
    date: "Jul 2025 — Present",
    domain: "Healthcare",
    env: "Snowflake · Snowpark · Cortex AI (Analyst, Search, Complete) · AWS (S3, Glue, Lambda, IAM, DMS) · Snowpipe · Streams · Tasks · Dynamic Tables · Terraform · CI/CD · Power BI · Tableau · HIPAA",
    bullets: [
      "<b>Led enterprise migration</b> of mission-critical healthcare applications from on-prem Oracle and SQL Server to Snowflake on AWS — improving reporting performance, scalability and operational efficiency.",
      "<b>Built robust ELT pipelines</b> with Snowpipe, Snowpark, AWS S3/Glue and CDC frameworks for structured and semi-structured healthcare datasets.",
      "<b>Designed scalable warehouse models</b> — Star/Snowflake schemas with SCD Type 1 & 2 — supporting enterprise reporting, clinical analytics, dashboards and regulatory compliance.",
      "<b>Optimized performance</b> via micro-partitioning, clustering keys, materialized views, query profiling and warehouse sizing — cutting query times and compute cost.",
      "<b>Automated data quality</b> with Python, SQL and Snowpark validation, reconciliation and exception-handling frameworks.",
      "<b>Introduced Cortex AI</b> — Analyst, Search and Complete — automating reporting, document summarization and natural-language analytics under enterprise governance.",
      "<b>Shipped through CI/CD</b> with Git, AWS CodePipeline and Terraform; documented runbooks, architecture diagrams and Cortex AI implementation guides.",
    ],
  },
  {
    id: "carefirst",
    client: "CareFirst",
    place: "Reston, VA · Hybrid",
    role: "Data Engineer",
    date: "Aug 2024 — Jun 2025",
    domain: "Healthcare",
    env: "Snowflake · Snowpark · Snowpipe · AWS (S3, Glue, Lambda, IAM, DMS, Secrets Manager) · Streams · Tasks · Dynamic Tables · Terraform · CodePipeline · RBAC · Dynamic Data Masking · Power BI · Tableau · HIPAA",
    bullets: [
      "<b>Led migration</b> of enterprise healthcare platforms from on-prem Oracle/SQL Server to Snowflake on AWS, modernizing claims, provider and member reporting.",
      "<b>Built enterprise data models</b> for Claims, Members, Providers, Eligibility, Benefits, Authorizations and Enrollment using Star/Snowflake schemas and SCD Type 1 & 2.",
      "<b>Developed incremental loading</b> with Streams, Tasks, Dynamic Tables and CDC — near real-time synchronization from legacy Oracle systems.",
      "<b>Optimized Snowflake cost & speed</b> through clustering keys, micro-partitioning, warehouse sizing, result caching and materialized views.",
      "<b>Implemented security & governance</b> — RBAC, Dynamic Data Masking, Row Access Policies, encryption, audit logging and HIPAA compliance.",
      "<b>Created reusable Snowpark modules</b> and metadata-driven ELT frameworks that accelerated migration delivery and improved maintainability.",
      "<b>Sustained SLA-driven production support</b> — monitoring workloads, root-cause analysis and incident resolution for enterprise healthcare analytics.",
    ],
  },
  {
    id: "tcs",
    client: "TCS",
    place: "Hyderabad, India · On-Site",
    role: "ETL Developer",
    date: "Feb 2021 — Dec 2023",
    domain: "Banking & Financial Services",
    env: "Informatica PowerCenter · SQL / PL-SQL · Oracle · SQL Server · IBM DB2 · Unix Shell · Control-M · Star/Snowflake Schema · SSRS · JIRA · Agile",
    bullets: [
      "<b>Developed enterprise ETL</b> with Informatica PowerCenter extracting from Oracle, SQL Server, DB2 and flat files into the enterprise data warehouse for financial reporting.",
      "<b>Built complex SQL & PL/SQL</b> — stored procedures, views, functions and packages — for transformation, aggregation, validation and reconciliation.",
      "<b>Designed dimensional models</b> (Star & Snowflake schemas) that improved reporting performance for BI and analytical workloads.",
      "<b>Tuned ETL performance</b> across mappings, queries, indexes and partitioning — significantly reducing batch execution time.",
      "<b>Ran production operations</b> via Control-M and Unix shell scripting with robust error handling, restartability, logging and SLA compliance.",
      "<b>Partnered cross-functionally</b> with BAs, DBAs and QA on technical designs, UAT, defect resolution and release activities in Agile and Waterfall delivery.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    cat: "data",
    icon: "🗄️",
    title: "Data Platforms",
    desc: "Warehouses, databases & modeling",
    tags: ["Snowflake", "Oracle", "SQL Server", "IBM DB2", "Star Schema", "Snowflake Schema", "SCD Type 1 & 2", "Dimensional Modeling"],
  },
  {
    cat: "cloud",
    icon: "☁️",
    title: "Cloud · AWS",
    desc: "Ingestion, orchestration & security",
    tags: ["AWS S3", "Glue", "Lambda", "IAM", "CloudWatch", "Secrets Manager", "DMS", "CodePipeline"],
  },
  {
    cat: "data",
    icon: "🔄",
    title: "Engineering",
    desc: "Languages & pipeline patterns",
    tags: ["Python", "SQL", "PL/SQL", "Unix Shell", "Snowpark", "ELT / ETL", "CDC", "Snowpipe", "Streams & Tasks", "Dynamic Tables"],
  },
  {
    cat: "ai",
    icon: "🤖",
    title: "AI / ML",
    desc: "Generative AI on Snowflake",
    tags: ["Cortex Analyst", "Cortex Search", "Cortex Complete", "NL-to-SQL", "Document Summarization", "LLM Fundamentals"],
  },
  {
    cat: "tools",
    icon: "🛠️",
    title: "DevOps & Tools",
    desc: "Delivery, scheduling & tracking",
    tags: ["Git / GitHub", "Terraform", "CI/CD", "Control-M", "JIRA", "Agile / Scrum", "Informatica PowerCenter"],
  },
  {
    cat: "tools",
    icon: "📊",
    title: "Reporting & Governance",
    desc: "BI, security & compliance",
    tags: ["Power BI", "Tableau", "SSRS", "Streamlit", "RBAC", "Dynamic Data Masking", "Row Access Policies", "HIPAA"],
  },
];

const CERTS = [
  {
    icon: "❄️",
    title: "SnowPro® Core Certification",
    issuer: "Snowflake",
    meta: "Valid through Sep 2027",
    text: "Architecture, data modeling, security, performance and cost optimization on the Snowflake Data Cloud.",
  },
  {
    icon: "🧠",
    title: "The LLM Course: Fundamentals of LLMs",
    issuer: "Hugging Face",
    meta: "2025",
    text: "Large language model fundamentals — tokenization, attention, fine-tuning and practical LLM applications.",
  },
  {
    icon: "✨",
    title: "Generative AI for Everyone",
    issuer: "DeepLearning.AI",
    meta: "2026",
    text: "GenAI workflows, capabilities, limitations and responsible adoption across business functions.",
  },
  {
    icon: "💻",
    title: "Claude 101: Foundations of AI-Assisted Development",
    issuer: "Anthropic",
    meta: "2026",
    text: "AI-assisted software development practices for faster, higher-quality engineering delivery.",
  },
];

const MARQUEE = [
  "Snowflake", "Snowpark", "Cortex AI", "AWS", "Python", "SQL", "ELT / CDC", "Snowpipe",
  "Dynamic Tables", "Terraform", "CI/CD", "Oracle", "SQL Server", "dbt-ready Modeling",
  "HIPAA", "Power BI", "Tableau", "Data Governance",
];

/* ---------------- PAGE ---------------- */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeExp, setActiveExp] = useState(0);
  const [skillFilter, setSkillFilter] = useState("all");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const rootRef = useRef(null);

  /* Scroll reveal */
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const filteredSkills =
    skillFilter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((s) => s.cat === skillFilter);

  const exp = EXPERIENCE[activeExp];

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Hello Sandeep — opportunity to connect");
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  }

  const navLinks = [
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Work", "#work"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Certifications", "#certifications"],
  ];

  return (
    <div ref={rootRef}>
      {/* NAV */}
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#top">
            <span className="logo-mark">SC</span>
            <span>
              Sandeep Chowdary
              <small>Sr. Data Engineer</small>
            </span>
          </a>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <a className="btn btn-primary nav-cta" href="#contact">Let&apos;s Talk →</a>
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <div className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow"><span className="dot-live" /> Open to Senior Data Engineer roles · Cincinnati, OH</span>
            <h1>
              Building data platforms that <span className="grad-text">move healthcare forward.</span>
            </h1>
            <p className="hero-role">Sandeep Chowdary — Sr. Data Engineer</p>
            <p className="hero-sub">
              6+ years modernizing enterprise data warehouses — migrating on-premises Oracle &amp; SQL Server
              platforms to Snowflake on AWS, and layering Cortex AI on top so teams query data in plain English.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#work">View Featured Work ↓</a>
              <a className="btn btn-ghost" href="#contact">Get in Touch</a>
              <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noreferrer">in&nbsp;&nbsp;LinkedIn ↗</a>
            </div>
            <div className="hero-meta">
              <span>✉️ <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></span>
              <span>📞 <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></span>
              <span>🐙 <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a></span>
              <span>▶️ <a href={CONTACT.youtube} target="_blank" rel="noreferrer">YouTube · Pipeline Pictures</a></span>
            </div>
            <div className="stats">
              <div className="stat"><b>6+</b><span>Years Experience</span></div>
              <div className="stat"><b>3</b><span>Enterprise Migrations</span></div>
              <div className="stat"><b>2</b><span>Industries · Health &amp; BFSI</span></div>
              <div className="stat"><b>❄️✦</b><span>SnowPro® Core Certified</span></div>
            </div>
          </div>

          <div className="photo-card">
            <div className="badge-float badge-1"><small>Snowflake</small>❄️ SnowPro® Core</div>
            <div className="badge-float badge-2"><small>Specialty</small>🤖 Cortex AI · ELT at Scale</div>
            <div className="photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sandeep-portrait.jpg" alt="Sandeep Chowdary — Senior Data Engineer" />
              <div className="photo-caption">
                <div>
                  <b>Sandeep Chowdary</b>
                  <span>Sr. Data Engineer · Cincinnati, OH</span>
                </div>
                <span style={{ fontSize: 22 }}>◆</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="reveal">
              <div className="kicker">About Me</div>
              <h2>Warehouse modernization,<br />engineered end to end.</h2>
              <div style={{ marginTop: 22 }}>
                <p>
                  I&apos;m a <b>Senior Data Engineer with 6+ years</b> of experience across healthcare and financial
                  services — specializing in migrating on-premises <b>Oracle and SQL Server</b> data platforms to
                  <b> Snowflake on AWS</b>, and building the pipelines, models and governance that keep them fast,
                  secure and trusted in production.
                </p>
                <p>
                  My work spans the full lifecycle: <b>ELT/CDC pipeline design</b> with Snowpipe, Streams, Tasks and
                  Dynamic Tables; <b>dimensional modeling</b> for claims, member, provider and clinical analytics; and
                  <b> performance tuning</b> that cuts query times while controlling compute cost. Most recently,
                  I&apos;ve layered <b>Snowflake Cortex AI</b> on stabilized platforms — natural-language querying and
                  document summarization that remove manual reporting effort for business teams.
                </p>
                <p>
                  I operate in Agile teams with architects, clinicians, analysts and engineers — delivering
                  production-ready, <b>HIPAA-aware</b> data products with runbooks, reconciliation frameworks and
                  CI/CD discipline behind them.
                </p>
              </div>
              <ul className="focus-list">
                <li>Enterprise Snowflake migrations — POC through production deployment</li>
                <li>Near real-time CDC &amp; incremental loading for healthcare data</li>
                <li>Cortex AI analytics: NL-to-SQL, semantic search &amp; summarization</li>
                <li>Automated validation, reconciliation &amp; data-quality frameworks</li>
              </ul>
            </div>
            <div className="info-card reveal">
              <h3>At a Glance</h3>
              {[
                ["Location", "Cincinnati, OH (Hybrid)"],
                ["Experience", "6+ years · Health + BFSI"],
                ["Current Role", "Sr. Data Engineer · MedPace"],
                ["Core Stack", "Snowflake · Snowpark · AWS · Python · SQL"],
                ["AI Focus", "Cortex Analyst · Cortex Search"],
                ["Certification", "SnowPro® Core (to Sep 2027)"],
                ["Availability", "Open to opportunities"],
              ].map(([k, v]) => (
                <div className="info-row" key={k}>
                  <span>{k}</span><b>{v}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="alt">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Expertise</div>
            <h2>What I do best</h2>
            <p>Six capability areas, one goal: data platforms that are fast, governed and genuinely useful to the business.</p>
          </div>
          <div className="grid-3">
            {EXPERTISE.map((c) => (
              <article className="card reveal" key={c.title}>
                <div className="icon-box">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="tags">
                  {c.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>

          {/* Pipeline diagram */}
          <div className="pipeline reveal">
            <h3>How a typical platform flows</h3>
            <p>From legacy sources to governed analytics — the architecture I design and operate in production.</p>
            <div className="flow">
              <div className="flow-node">
                <div className="fn-icon">🗂️</div><b>Sources</b>
                <span>Oracle · SQL Server · DB2<br />Files · APIs · S3</span>
              </div>
              <div className="flow-arrow">→</div>
              <div className="flow-node">
                <div className="fn-icon">🔄</div><b>Ingestion &amp; ELT</b>
                <span>Snowpipe · DMS · Glue<br />Streams · Tasks · CDC</span>
              </div>
              <div className="flow-arrow">→</div>
              <div className="flow-node core">
                <div className="fn-icon">❄️</div><b>Snowflake</b>
                <span>Star / Snowflake schemas · SCD 1 &amp; 2<br />RBAC · Masking · Row policies</span>
              </div>
              <div className="flow-arrow">→</div>
              <div className="flow-node">
                <div className="fn-icon">📊</div><b>Consume</b>
                <span>Power BI · Tableau<br />Cortex AI · Snowpark apps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Featured Work</div>
            <h2>Platforms I&apos;ve shipped</h2>
            <p>Flagship programs from healthcare and banking — migration, analytics and AI, delivered to production.</p>
          </div>
          <div className="project-grid">
            {PROJECTS.map((p) => (
              <article className="project reveal" key={p.title}>
                <div className="project-top">
                  <span className="project-num">/ {p.num}</span>
                  <span className="project-domain">{p.domain}</span>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="impact"><span><b>Impact —</b> {p.impact}</span></div>
                  <div className="tags">
                    {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="alt">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Experience</div>
            <h2>Career timeline</h2>
            <p>Select a role to see scope, stack and outcomes.</p>
          </div>
          <div className="exp-tabs reveal">
            {EXPERIENCE.map((e, i) => (
              <button
                key={e.id}
                className={`exp-tab ${i === activeExp ? "active" : ""}`}
                onClick={() => setActiveExp(i)}
              >
                {e.client} · {e.role}
              </button>
            ))}
          </div>
          <div className="exp-panel reveal" key={exp.id}>
            <div className="exp-head">
              <h3>{exp.role} <span>— {exp.client} · {exp.place}</span></h3>
              <span className="exp-date">{exp.date}</span>
            </div>
            <p className="exp-env">Domain: <b style={{ color: "#fff" }}>{exp.domain}</b> &nbsp;|&nbsp; {exp.env}</p>
            <ul className="exp-bullets">
              {exp.bullets.map((b, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: b }} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Technical Skills</div>
            <h2>The toolkit</h2>
            <p>Filter by category — from warehouse core to the AI layer on top.</p>
          </div>
          <div className="skill-filters reveal">
            {[
              ["all", "All Skills"],
              ["data", "🗄️ Data"],
              ["cloud", "☁️ Cloud · AWS"],
              ["ai", "🤖 AI / ML"],
              ["tools", "🛠️ Tools & BI"],
            ].map(([val, label]) => (
              <button
                key={val}
                className={`exp-tab ${skillFilter === val ? "active" : ""}`}
                onClick={() => setSkillFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="skill-grid">
            {filteredSkills.map((s) => (
              <div className="skill-card" key={s.title}>
                <h3>{s.icon} {s.title}</h3>
                <p>{s.desc}</p>
                <div className="tags" style={{ marginTop: 0 }}>
                  {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="alt">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Certifications</div>
            <h2>Credentials &amp; learning</h2>
            <p>Vendor certifications and continuous AI upskilling.</p>
          </div>
          <div className="cert-grid">
            {CERTS.map((c) => (
              <article className="cert reveal" key={c.title}>
                <div className="cert-badge">{c.icon}</div>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <div className="cert-meta">{c.issuer} · {c.meta}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap">
          <div className="contact-box reveal">
            <div className="contact-grid">
              <div>
                <div className="kicker">Contact</div>
                <h2>Let&apos;s build your next<br />data platform.</h2>
                <p>
                  Hiring for a Senior Data Engineer role, planning a Snowflake migration, or exploring
                  Cortex AI for your team? Reach out — I&apos;d love to connect.
                </p>
                <div className="contact-links">
                  <a href={`mailto:${CONTACT.email}`}>
                    <span className="cl-icon">✉️</span>
                    <span><small>Email</small>{CONTACT.email}</span>
                  </a>
                  <a href={CONTACT.phoneHref}>
                    <span className="cl-icon">📞</span>
                    <span><small>Phone</small>{CONTACT.phone}</span>
                  </a>
                  <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                    <span className="cl-icon">in</span>
                    <span><small>LinkedIn</small>linkedin.com/in/sandeep-chowdary-455176229</span>
                  </a>
                  <a href={CONTACT.github} target="_blank" rel="noreferrer">
                    <span className="cl-icon">🐙</span>
                    <span><small>GitHub</small>github.com/cherukurisandeep10-png</span>
                  </a>
                  <a href={CONTACT.youtube} target="_blank" rel="noreferrer">
                    <span className="cl-icon">▶️</span>
                    <span><small>YouTube</small>@pipelinepictures-007</span>
                  </a>
                </div>
              </div>
              <form className="form" onSubmit={handleSubmit}>
                <h3>Send a message</h3>
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" />
                </div>
                <div className="field">
                  <label htmlFor="email">Your email</label>
                  <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
                </div>
                <div className="field">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Senior Data Engineer opportunity" />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about the role or project…" />
                </div>
                <button className="btn btn-primary" type="submit" style={{ width: "100%", justifyContent: "center" }}>
                  Send via Email ↗
                </button>
                <p className="form-note">Opens your email client addressed to {CONTACT.email} — no data is stored on this site.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Sandeep Chowdary · Sr. Data Engineer · Cincinnati, OH</span>
          <div className="links">
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={CONTACT.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <a href="#top">Back to top ↑</a>
          </div>
          <span>Built with Next.js · Deployed on Vercel</span>
        </div>
      </footer>
    </div>
  );
}
