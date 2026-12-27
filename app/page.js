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
    num: "I",
    title: "Warehouse Modernization",
    tags: "Snowflake on AWS · Oracle & SQL Server Migration",
    text: "Migration of on-premises Oracle and SQL Server data platforms to cloud-native Snowflake architectures — executed in phases from proof of concept through production, with measurable improvements in reporting performance, scalability and operational efficiency.",
  },
  {
    num: "II",
    title: "ELT & CDC Pipeline Engineering",
    tags: "Snowpipe · Streams · Tasks · Dynamic Tables · DMS",
    text: "Design and operation of reliable, incremental ELT pipelines for structured and semi-structured data, using Snowpipe, AWS Glue, Database Migration Service and change-data-capture frameworks to maintain near real-time, consistent data across enterprise systems.",
  },
  {
    num: "III",
    title: "Snowflake Cortex AI",
    tags: "Cortex Analyst · Cortex Search · Snowpark",
    text: "Introduction of Cortex AI capabilities onto stabilized data platforms — natural-language querying, semantic document search and automated summarisation — implemented with governance, security controls and responsible-AI oversight appropriate to a regulated enterprise.",
  },
  {
    num: "IV",
    title: "Dimensional Data Modeling",
    tags: "Star Schema · Snowflake Schema · SCD Type 1 & 2",
    text: "Enterprise data models for claims, members, providers, eligibility and financial reporting — fact and dimension design supporting executive reporting, clinical analytics, operational dashboards and regulatory compliance.",
  },
  {
    num: "V",
    title: "Performance & Data Quality",
    tags: "Query Profiling · Clustering · Reconciliation · Snowpark",
    text: "Systematic optimisation through micro-partitioning, clustering keys, materialised views and warehouse sizing, combined with automated validation, reconciliation and exception-handling frameworks that protect data accuracy and reduce manual effort.",
  },
  {
    num: "VI",
    title: "Governance & Delivery",
    tags: "RBAC · HIPAA · Terraform · CI/CD · Agile",
    text: "HIPAA-aware security using role-based access control, dynamic data masking and row access policies — delivered through Terraform-managed infrastructure, CI/CD pipelines and controlled releases across development, test and production environments.",
  },
];

const PROJECTS = [
  {
    num: "No. 1",
    domain: "Healthcare — MedPace, Cincinnati",
    title: "Enterprise Migration from Oracle & SQL Server to Snowflake",
    text: "Led the migration of mission-critical healthcare applications from on-premises Oracle and SQL Server environments to Snowflake on AWS. Designed the cloud-native target architecture, planned the phased migration strategy with clinical and application stakeholders, and carried delivery from proof of concept through production deployment.",
    impact: "Legacy platforms modernised onto a scalable cloud warehouse, with materially improved reporting performance and operational efficiency.",
    stack: "Snowflake · AWS S3 · DMS · Snowpark · Python · SQL",
  },
  {
    num: "No. 2",
    domain: "Healthcare — CareFirst, Reston",
    title: "Claims, Member and Provider Analytics Platform",
    text: "Built the enterprise healthcare data model spanning claims, members, providers, eligibility, benefits, authorisations and enrolment. Implemented incremental loading with Streams, Tasks and CDC for near real-time synchronisation from legacy systems, underpinning claims processing, provider analytics and member reporting.",
    impact: "Validated, governed data available across every healthcare domain, with enterprise security and HIPAA compliance throughout.",
    stack: "Snowflake Schema · CDC · Streams & Tasks · RBAC · Power BI · Tableau",
  },
  {
    num: "No. 3",
    domain: "Artificial Intelligence — Snowflake Cortex",
    title: "Natural-Language Analytics with Cortex AI",
    text: "Introduced Snowflake Cortex AI on top of the stabilised migration platform at MedPace — Cortex Analyst for natural-language query generation, Cortex Search for semantic retrieval over enterprise documents, and automated reporting and summarisation for business teams.",
    impact: "Business users obtain answers in plain English, with a significant reduction in manual reporting effort.",
    stack: "Cortex Analyst · Cortex Search · Cortex Complete · Snowpark",
  },
  {
    num: "No. 4",
    domain: "Banking & Financial Services — TCS",
    title: "Regulatory ETL at Enterprise Scale",
    text: "Designed and tuned Informatica PowerCenter ETL across Oracle, SQL Server and DB2 for financial and regulatory reporting — complex PL/SQL transformations, dimensional modelling, and Control-M scheduling with SLA-driven production support, error handling and restartability.",
    impact: "Dependable daily production loads meeting service-level agreements across multiple banking applications.",
    stack: "Informatica PowerCenter · PL/SQL · DB2 · Control-M · Shell Scripting",
  },
];

const EXPERIENCE = [
  {
    id: "medpace",
    client: "MedPace",
    place: "Cincinnati, OH · Hybrid",
    role: "Senior Data Engineer",
    date: "July 2025 — Present",
    domain: "Healthcare",
    env: "Snowflake, Snowpark, Cortex AI (Analyst · Search · Complete), AWS (S3, Glue, Lambda, IAM, DMS, Secrets Manager), Snowpipe, Streams, Tasks, Dynamic Tables, Terraform, CI/CD, Power BI, Tableau",
    bullets: [
      "<b>Led the enterprise migration</b> of mission-critical healthcare applications from on-premises Oracle and SQL Server to Snowflake on AWS, improving reporting performance, scalability and operational efficiency.",
      "<b>Designed and developed ELT pipelines</b> using Snowpipe, Snowpark, AWS S3 and Glue, and CDC frameworks for structured and semi-structured healthcare datasets.",
      "<b>Built scalable warehouse models</b> — Star and Snowflake schemas with SCD Type 1 and Type 2 — supporting enterprise reporting, clinical analytics, dashboards and regulatory compliance.",
      "<b>Optimised performance and cost</b> through micro-partitioning, clustering keys, materialised views, query profiling and warehouse sizing.",
      "<b>Automated data quality</b> with Python, SQL and Snowpark frameworks for validation, reconciliation and exception handling, substantially reducing manual effort.",
      "<b>Introduced Cortex AI</b> — Analyst, Search and Complete — for automated reporting, document summarisation and natural-language analytics, under enterprise governance.",
      "<b>Delivered through CI/CD</b> with Git, AWS CodePipeline and Terraform; authored migration runbooks, architecture documentation and operational manuals.",
    ],
  },
  {
    id: "carefirst",
    client: "CareFirst",
    place: "Reston, VA · Hybrid",
    role: "Data Engineer",
    date: "August 2024 — June 2025",
    domain: "Healthcare",
    env: "Snowflake, Snowpark, Snowpipe, AWS (S3, Glue, Lambda, IAM, DMS, Secrets Manager), Streams, Tasks, Dynamic Tables, Terraform, CodePipeline, RBAC, Dynamic Data Masking, Row Access Policies, Power BI, Tableau",
    bullets: [
      "<b>Led migration</b> of enterprise healthcare platforms from on-premises Oracle and SQL Server to Snowflake on AWS, modernising claims, provider and member reporting.",
      "<b>Built enterprise data models</b> for claims, members, providers, eligibility, benefits, authorisations and enrolment using Star and Snowflake schemas and SCD Type 1 and Type 2.",
      "<b>Developed incremental loading</b> with Streams, Tasks, Dynamic Tables and CDC, ensuring near real-time synchronisation from legacy systems.",
      "<b>Optimised warehouse performance</b> through clustering keys, micro-partitioning, warehouse sizing, result caching and materialised views, reducing infrastructure cost.",
      "<b>Implemented enterprise security</b> — RBAC, Dynamic Data Masking, Row Access Policies, encryption, audit logging and HIPAA compliance.",
      "<b>Created reusable Snowpark modules</b> and metadata-driven ELT frameworks that accelerated delivery and improved maintainability.",
      "<b>Sustained production operations</b> — workload monitoring, incident resolution and root-cause analysis within agreed service levels.",
    ],
  },
  {
    id: "tcs",
    client: "TCS",
    place: "Hyderabad, India · On-Site",
    role: "ETL Developer",
    date: "February 2021 — December 2023",
    domain: "Banking & Financial Services",
    env: "Informatica PowerCenter, SQL, PL/SQL, Oracle, Microsoft SQL Server, IBM DB2, Unix Shell Scripting, Control-M, Star & Snowflake Schema, SSRS, JIRA, Agile",
    bullets: [
      "<b>Developed enterprise ETL</b> with Informatica PowerCenter, extracting from Oracle, SQL Server, DB2 and flat files into the enterprise warehouse for financial reporting.",
      "<b>Wrote complex SQL and PL/SQL</b> — stored procedures, views, functions and packages — for transformation, aggregation, validation and reconciliation.",
      "<b>Designed dimensional models</b> (Star and Snowflake schemas) that improved reporting performance for business intelligence workloads.",
      "<b>Tuned ETL performance</b> across mappings, queries, indexes and partitioning strategies, reducing batch execution time.",
      "<b>Operated production workflows</b> via Control-M and Unix shell scripting, with error handling, restartability, logging and SLA compliance.",
      "<b>Collaborated cross-functionally</b> with business analysts, database administrators and QA teams on design, testing, defect resolution and releases.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    cat: "data",
    title: "Data Platforms",
    desc: "Warehouses, databases and modelling",
    tags: ["Snowflake", "Oracle", "Microsoft SQL Server", "IBM DB2", "Star Schema", "Snowflake Schema", "Dimensional Modelling", "SCD Type 1 & 2"],
  },
  {
    cat: "cloud",
    title: "Cloud — AWS",
    desc: "Ingestion, orchestration and security",
    tags: ["Amazon S3", "AWS Glue", "Lambda", "IAM", "CloudWatch", "Secrets Manager", "Database Migration Service", "CodePipeline"],
  },
  {
    cat: "data",
    title: "Engineering",
    desc: "Languages and pipeline methods",
    tags: ["Python", "SQL", "PL/SQL", "Unix Shell Scripting", "Snowpark", "ELT / ETL", "Change Data Capture", "Snowpipe", "Streams & Tasks", "Dynamic Tables"],
  },
  {
    cat: "ai",
    title: "Artificial Intelligence",
    desc: "Generative AI on the Snowflake platform",
    tags: ["Cortex Analyst", "Cortex Search", "Cortex Complete", "Natural-Language Querying", "Document Summarisation", "Large Language Models"],
  },
  {
    cat: "tools",
    title: "Delivery & Tools",
    desc: "Version control, infrastructure and scheduling",
    tags: ["Git & GitHub", "Terraform", "CI/CD", "Control-M", "Informatica PowerCenter", "JIRA", "Agile / Scrum"],
  },
  {
    cat: "tools",
    title: "Reporting & Governance",
    desc: "Business intelligence, security and compliance",
    tags: ["Power BI", "Tableau", "SQL Server Reporting Services", "Streamlit", "Role-Based Access Control", "Dynamic Data Masking", "Row Access Policies", "HIPAA"],
  },
];

const CERTS = [
  {
    year: "2027",
    title: "SnowPro® Core Certification",
    issuer: "Snowflake",
    text: "Architecture, data modelling, security, performance and cost optimisation on the Snowflake Data Cloud. Valid through September 2027.",
  },
  {
    year: "2025",
    title: "The LLM Course: Fundamentals of LLMs",
    issuer: "Hugging Face",
    text: "Large language model fundamentals — tokenisation, attention mechanisms, fine-tuning and practical applications.",
  },
  {
    year: "2026",
    title: "Generative AI for Everyone",
    issuer: "DeepLearning.AI",
    text: "Generative AI workflows, capabilities and limitations, and responsible adoption across business functions.",
  },
  {
    year: "2026",
    title: "Claude 101: Foundations of AI-Assisted Development",
    issuer: "Anthropic",
    text: "AI-assisted software development practice for faster, higher-quality engineering delivery.",
  },
];

/* ---------------- PAGE ---------------- */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeExp, setActiveExp] = useState(0);
  const [skillFilter, setSkillFilter] = useState("all");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const rootRef = useRef(null);

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const filteredSkills =
    skillFilter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((s) => s.cat === skillFilter);

  const exp = EXPERIENCE[activeExp];

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Introduction — Sandeep Chowdary Portfolio");
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  }

  const navLinks = [
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Work", "#work"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Credentials", "#credentials"],
  ];

  return (
    <div ref={rootRef}>
      {/* NAV */}
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#top">
            <span className="logo-mark">SC</span>
            <span>
              <span className="logo-name">Sandeep Chowdary</span>
              <span className="logo-sub" style={{ display: "block" }}>Senior Data Engineer</span>
            </span>
          </a>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <a className="btn btn-navy nav-cta" href="#contact">Contact</a>
            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <div className="hero" id="top">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">Cincinnati, Ohio · United States</p>
              <h1>Sandeep<br />Chowdary</h1>
              <p className="hero-role">Senior Data Engineer</p>
              <p className="hero-sub">
                Six years delivering enterprise data warehouse modernisation across healthcare and financial
                services — migrating on-premises Oracle and SQL Server platforms to Snowflake on AWS, and
                applying Snowflake Cortex AI to reporting and analytics under proper governance.
              </p>
              <div className="hero-cta">
                <a className="btn btn-navy" href="#work">View Selected Work</a>
                <a className="btn btn-outline" href="#contact">Get in Touch</a>
              </div>
              <div className="hero-contact">
                <span><b>Email</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></span>
                <span><b>Telephone</b><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></span>
                <span><b>LinkedIn</b><a href={CONTACT.linkedin} target="_blank" rel="noreferrer">Profile</a></span>
                <span><b>GitHub</b><a href={CONTACT.github} target="_blank" rel="noreferrer">Repository</a></span>
              </div>
            </div>

            <div className="photo-wrap">
              <span className="crest">SnowPro® Core Certified</span>
              <div className="photo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sandeep-portrait.jpg" alt="Sandeep Chowdary, Senior Data Engineer" />
                <div className="photo-caption">
                  <b>Sandeep Chowdary</b>
                  <span>Cincinnati, OH</span>
                </div>
              </div>
            </div>
          </div>

          <div className="stats">
            <div className="stat"><b>6+</b><span>Years of Experience</span></div>
            <div className="stat"><b>3</b><span>Enterprise Migrations</span></div>
            <div className="stat"><b>2</b><span>Industries — Healthcare &amp; Banking</span></div>
            <div className="stat"><b>2027</b><span>SnowPro® Core — Valid To</span></div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="reveal">
              <div className="kicker">About</div>
              <h2>Warehouse modernisation,<br />carried through to production.</h2>
              <div style={{ marginTop: 24 }}>
                <p>
                  I am a <b>Senior Data Engineer</b> with six years of experience in healthcare and financial
                  services, specialising in the migration of on-premises <b>Oracle and SQL Server</b> platforms
                  to <b>Snowflake on AWS</b> — and in the pipelines, data models and governance that keep those
                  platforms reliable once they are in production.
                </p>
                <p>
                  The work spans the full lifecycle: <b>ELT and change-data-capture pipeline design</b> with
                  Snowpipe, Streams, Tasks and Dynamic Tables; <b>dimensional modelling</b> for claims, member,
                  provider and clinical analytics; and <b>performance optimisation</b> that reduces query times
                  while controlling compute cost. On stabilised platforms I have introduced <b>Snowflake Cortex
                  AI</b> — natural-language querying and document summarisation that remove manual reporting
                  effort for business teams.
                </p>
                <p>
                  I work in Agile teams alongside architects, clinical stakeholders, analysts and engineers,
                  delivering <b>HIPAA-aware</b>, production-ready data products supported by runbooks,
                  reconciliation frameworks and disciplined CI/CD release practice.
                </p>
              </div>
              <ul className="focus-list">
                <li>Enterprise Snowflake migrations — proof of concept through production</li>
                <li>Near real-time CDC and incremental loading for healthcare data</li>
                <li>Cortex AI analytics — natural-language querying and semantic search</li>
                <li>Automated validation, reconciliation and data-quality frameworks</li>
              </ul>
            </div>
            <div className="info-panel reveal">
              <h3>Profile Summary</h3>
              {[
                ["Location", "Cincinnati, OH — Hybrid"],
                ["Experience", "6+ years · Healthcare & Banking"],
                ["Current Role", "Sr. Data Engineer, MedPace"],
                ["Core Stack", "Snowflake · Snowpark · AWS · Python · SQL"],
                ["AI Practice", "Cortex Analyst · Cortex Search"],
                ["Certification", "SnowPro® Core (to Sep 2027)"],
                ["Status", "Open to opportunities"],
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
            <h2>Areas of practice</h2>
            <p>Six disciplines, practised in production over six years — each grounded in measurable outcomes.</p>
          </div>
          <div className="exp-list reveal">
            {EXPERTISE.map((c) => (
              <article className="exp-item" key={c.title}>
                <span className="exp-num">{c.num}.</span>
                <div>
                  <h3>{c.title}</h3>
                  <p className="exp-tags">{c.tags}</p>
                </div>
                <p>{c.text}</p>
              </article>
            ))}
          </div>

          <div className="pipeline reveal">
            <h3>Reference Architecture</h3>
            <p>The standard flow I design and operate — from legacy sources to governed analytics.</p>
            <div className="flow">
              <div className="flow-node">
                <span className="fn-step">Step One</span><b>Sources</b>
                <span className="desc">Oracle · SQL Server · DB2<br />Files · APIs · Amazon S3</span>
              </div>
              <div className="flow-arrow">→</div>
              <div className="flow-node">
                <span className="fn-step">Step Two</span><b>Ingestion &amp; ELT</b>
                <span className="desc">Snowpipe · DMS · Glue<br />Streams · Tasks · CDC</span>
              </div>
              <div className="flow-arrow">→</div>
              <div className="flow-node core">
                <span className="fn-step">Step Three</span><b>Snowflake</b>
                <span className="desc">Star &amp; Snowflake schemas · SCD 1 &amp; 2<br />RBAC · Masking · Row policies</span>
              </div>
              <div className="flow-arrow">→</div>
              <div className="flow-node">
                <span className="fn-step">Step Four</span><b>Consumption</b>
                <span className="desc">Power BI · Tableau<br />Cortex AI · Snowpark</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Selected Work</div>
            <h2>Programmes delivered</h2>
            <p>Flagship engagements in healthcare and banking — migration, analytics and applied AI, delivered to production.</p>
          </div>
          <div className="project-list">
            {PROJECTS.map((p) => (
              <article className="project reveal" key={p.title}>
                <span className="project-num">{p.num}</span>
                <div>
                  <p className="project-meta">{p.domain}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <p className="project-impact"><b>Outcome</b>{p.impact}</p>
                  <p className="project-stack">{p.stack}</p>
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
            <h2>Professional history</h2>
            <p>Select an engagement to review scope, responsibilities and outcomes.</p>
          </div>
          <div className="exp-tabs reveal">
            {EXPERIENCE.map((e, i) => (
              <button
                key={e.id}
                className={`exp-tab ${i === activeExp ? "active" : ""}`}
                onClick={() => setActiveExp(i)}
              >
                {e.client}
              </button>
            ))}
          </div>
          <div className="exp-panel reveal" key={exp.id}>
            <div className="exp-head">
              <h3>{exp.role} <span>— {exp.client}, {exp.place}</span></h3>
              <span className="exp-date">{exp.date}</span>
            </div>
            <p className="exp-env"><b>Domain:</b> {exp.domain}<br /><b>Environment:</b> {exp.env}</p>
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
            <h2>Tools and technologies</h2>
            <p>Grouped by discipline — from the warehouse core to the AI layer above it.</p>
          </div>
          <div className="skill-filters reveal">
            {[
              ["all", "All"],
              ["data", "Data"],
              ["cloud", "Cloud — AWS"],
              ["ai", "Artificial Intelligence"],
              ["tools", "Tools & Reporting"],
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
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="skill-list">
                  {s.tags.map((t) => <li key={t}><span>{t}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section id="credentials" className="alt">
        <div className="wrap">
          <div className="section-head reveal">
            <div className="kicker">Credentials</div>
            <h2>Certifications &amp; study</h2>
            <p>Vendor certification and continuing education in data engineering and artificial intelligence.</p>
          </div>
          <div className="cert-list reveal">
            {CERTS.map((c) => (
              <article className="cert" key={c.title}>
                <span className="cert-year">{c.year}</span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
                <span className="cert-issuer">{c.issuer}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="wrap">
          <div className="contact-frame reveal">
            <div className="contact-info">
              <div className="kicker">Contact</div>
              <h2>Correspondence</h2>
              <p>
                Enquiries regarding Senior Data Engineer roles, Snowflake migration programmes, or Cortex AI
                adoption are welcome. I respond to every serious enquiry personally.
              </p>
              <div className="contact-rows">
                <a href={`mailto:${CONTACT.email}`}>
                  <small>Email</small><span className="val">{CONTACT.email}</span>
                </a>
                <a href={CONTACT.phoneHref}>
                  <small>Telephone</small><span className="val">{CONTACT.phone}</span>
                </a>
                <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  <small>LinkedIn</small><span className="val">sandeep-chowdary-455176229</span>
                </a>
                <a href={CONTACT.github} target="_blank" rel="noreferrer">
                  <small>GitHub</small><span className="val">cherukurisandeep10-png</span>
                </a>
                <a href={CONTACT.youtube} target="_blank" rel="noreferrer">
                  <small>YouTube</small><span className="val">@pipelinepictures-007</span>
                </a>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", fontSize: 14 }}>
                  <small style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9ab7c" }}>Location</small>
                  <span className="val" style={{ fontWeight: 600 }}>Cincinnati, Ohio</span>
                </div>
              </div>
            </div>
            <form className="form" onSubmit={handleSubmit}>
              <h3>Write to me</h3>
              <p className="form-sub">Your message will open in your email application, addressed to me directly.</p>
              <div className="field">
                <label htmlFor="name">Your Name</label>
                <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
              </div>
              <div className="field">
                <label htmlFor="email">Your Email Address</label>
                <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@organisation.com" />
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Re: Senior Data Engineer opportunity" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Please describe the role or programme you have in mind…" />
              </div>
              <button className="btn btn-navy" type="submit" style={{ width: "100%" }}>
                Send via Email
              </button>
              <p className="form-note">No information is stored on this website.</p>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap footer-inner">
          <span><span className="footer-name">Sandeep Chowdary</span> &nbsp;·&nbsp; Senior Data Engineer &nbsp;·&nbsp; Cincinnati, Ohio</span>
          <div className="links">
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={CONTACT.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <a href="#top">Return to Top</a>
          </div>
          <span>© {new Date().getFullYear()} · Built with Next.js · Hosted on Vercel</span>
        </div>
      </footer>
    </div>
  );
}
