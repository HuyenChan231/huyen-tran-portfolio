import type { PortfolioData } from "./data/types.ts";

function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderPortfolioHtml(data: PortfolioData): string {
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.name,
    jobTitle: `${data.discipline} (${data.tracks.join(", ")})`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "Finland",
    },
    email: `mailto:${data.contact.email}`,
    telephone: data.contact.phoneDisplay,
    sameAs: [data.contact.linkedinUrl, ...(data.contact.githubUrl ? [data.contact.githubUrl] : [])],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "University of Vaasa",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "International University, Vietnam National University HCMC",
    },
  }).replace(/</g, "\\u003c");

  const metricsHtml = data.metrics
    .map(
      (m) => `
      <div class="metric-item">
        <div class="metric-value">${esc(m.value)}</div>
        <div class="metric-label">${esc(m.label)}</div>
        <p class="metric-desc">${esc(m.context)}</p>
      </div>`
    )
    .join("");

  const experienceHtml = data.experience
    .map(
      (exp) => `
      <article class="exp-item">
        <div class="exp-header">
          <div class="exp-brand">
            <div class="exp-logo-slot" aria-hidden="true">
              <img src="${esc(exp.logoPath)}" alt="" loading="lazy" />
            </div>
            <div>
              <h3 class="item-title">${esc(exp.role)}</h3>
              <p class="exp-company">${esc(exp.organization)}</p>
            </div>
          </div>
          <div class="exp-meta">
            <span>${esc(exp.period)}</span>
            <span class="meta-dot" aria-hidden="true">·</span>
            <span>${esc(exp.location)}</span>
          </div>
        </div>
        <div class="exp-prose">
          ${exp.paragraphs
            .map(
              (p) => `
          <div class="exp-block">
            <p>${esc(p.text)}</p>
            ${
              p.brands?.length
                ? `<ul class="brand-logos" role="list" aria-label="Related brands">${p.brands
                    .map(
                      (brand) =>
                        `<li><img src="${esc(brand.logoPath)}" alt="${esc(brand.name)}" loading="lazy" /></li>`
                    )
                    .join("")}</ul>`
                : ""
            }
          </div>`
            )
            .join("")}
        </div>
        <p class="domain-line">
          <span class="domain-prefix">Focus:</span> ${exp.domains.map(esc).join(" · ")}
        </p>
      </article>`
    )
    .join("");

  const projectsHtml = data.projects
    .map(
      (proj) => `
      <article class="case-study">
        <div class="case-header">
          <div class="project-meta">
            <span class="project-type">${esc(proj.type)}</span>
            <span class="meta-dot" aria-hidden="true">·</span>
            <span>${esc(proj.organization)}</span>
          </div>
          <h3 class="case-title">${esc(proj.title)}</h3>
          <p class="case-subtitle">${esc(proj.subtitle)}</p>
          ${
            proj.brands?.length
              ? `<ul class="brand-logos" role="list" aria-label="Related organizations">${proj.brands
                  .map(
                    (brand) =>
                      `<li><img src="${esc(brand.logoPath)}" alt="${esc(brand.name)}" loading="lazy" /></li>`
                  )
                  .join("")}</ul>`
              : ""
          }
        </div>
        <div class="case-metrics">${proj.highlights
          .map(
            (highlight) => `
          <div class="case-metric">
            <div class="case-metric-value">${esc(highlight.value)}</div>
            <div class="case-metric-label">${esc(highlight.label)}</div>
            <p class="case-metric-detail">${esc(highlight.detail)}</p>
          </div>`
          )
          .join("")}
        </div>
        <div class="story-beats">${proj.storyBeats
          .map(
            (beat) => `
          <div class="story-beat">
            <div class="story-eyebrow">${esc(beat.eyebrow)}</div>
            <h4 class="story-heading">${esc(beat.heading)}</h4>
            <p>${esc(beat.text)}</p>
          </div>`
          )
          .join("")}
        </div>
        <div class="case-pipeline-wrap">
          <h4 class="sub-heading">End-to-End System Pipeline</h4>
          <ol class="pipeline-flow" role="list">${proj.pipeline
            .map(
              (step) => `
            <li class="pipeline-step">
              <span class="pipeline-num">${esc(step.step)}</span>
              <div class="pipeline-title">${esc(step.title)}</div>
              <p class="pipeline-detail">${esc(step.detail)}</p>
            </li>`
            )
            .join("")}
          </ol>
        </div>
        <div class="case-footer">
          <p class="domain-line"><span class="domain-prefix">Methods &amp; Scope:</span> ${esc(proj.focus)}</p>
          <a class="repo-link" href="${esc(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">${esc(proj.repoLabel)}<span aria-hidden="true"> ↗</span></a>
        </div>
      </article>`
    )
    .join("");

  const researchHtml = data.research
    .map(
      (proj) => `
      <article class="project-item">
        <div class="project-meta">
          <span class="project-type">${esc(proj.type)}</span>
          <span class="meta-dot" aria-hidden="true">·</span>
          <span>${esc(proj.institution)}</span>
        </div>
        <h3 class="item-title">${esc(proj.title)}</h3>
        <p class="project-summary">${esc(proj.summary)}</p>
        <p class="domain-line">
          <span class="domain-prefix">Methods &amp; Scope:</span> ${esc(proj.focus)}
        </p>
      </article>`
    )
    .join("");

  const educationHtml = data.education
    .map(
      (edu) => `
      <article class="edu-item">
        <div class="edu-top">
          <div class="edu-brand">
            <div class="edu-logo-slot" aria-hidden="true">
              <img src="${esc(edu.logoPath)}" alt="" loading="lazy" />
            </div>
            <div>
              <h3 class="item-title">${esc(edu.institution)}</h3>
              <p class="edu-degree">${esc(edu.degree)}</p>
            </div>
          </div>
          <div class="exp-meta">
            <span>${esc(edu.period)}</span>
            <span class="meta-dot" aria-hidden="true">·</span>
            <span>${esc(edu.location)}</span>
          </div>
        </div>
        <div class="edu-details">
          <span class="gpa-badge">${esc(edu.gpa)}</span>
          ${edu.note ? `<span class="edu-note">${esc(edu.note)}</span>` : ""}
        </div>
      </article>`
    )
    .join("");

  const certificationsHtml = data.certifications
    .map(
      (c) => `
      <div class="cert-row">
        <div>
          <div class="cert-name">${esc(c.name)}</div>
          <div class="cert-issuer">${esc(c.issuer)}</div>
        </div>
        <div class="cert-year">${esc(c.year)}</div>
      </div>`
    )
    .join("");

  const communitiesHtml = data.communities
    .map(
      (com) => `
      <article class="community-item">
        <h3 class="item-title">${esc(com.role)}</h3>
        <p class="exp-company">${esc(com.organization)}</p>
        ${com.summary ? `<p class="exp-para">${esc(com.summary)}</p>` : ""}
        <div class="community-photos">
          ${com.photos
            .map(
              (photo) => `
          <figure class="community-photo${photo.src ? "" : " is-placeholder"}">
            ${photo.src
              ? `<img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" />`
              : `<svg class="photo-slot-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="M21 16l-5-5-6 6-3-3-4 4"/></svg>
            <span class="photo-slot-label">${esc(photo.label)}</span>
            <span class="photo-slot-hint">${esc(photo.fileHint)}</span>`}
          </figure>`
            )
            .join("")}
        </div>
      </article>`
    )
    .join("");

  const referencesHtml = data.references
    .map(
      (ref) => `
      <article class="ref-item">
        <h3 class="ref-name">${esc(ref.name)}</h3>
        ${ref.credential ? `<p class="ref-cred">${esc(ref.credential)}</p>` : ""}
        <div class="ref-Affiliations">
          ${ref.titles.map((t) => `<p>${esc(t)}</p>`).join("")}
        </div>
        <div class="ref-links">
          ${ref.links
            .map((lnk) => {
              const external = lnk.href.startsWith("http")
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";
              return `<a href="${esc(lnk.href)}"${external}>${esc(lnk.label)}</a>`;
            })
            .join("")}
        </div>
      </article>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(data.name)} — ${esc(data.discipline)}</title>
  <meta name="description" content="${esc(data.profile)}" />
  <meta property="og:title" content="${esc(data.name)} — ${esc(data.tracks.join(" · "))}" />
  <meta property="og:description" content="${esc(data.profile)}" />
  <meta property="og:type" content="profile" />
  <link rel="canonical" href="https://huyen-tran-portfolio.vercel.app/" />
  <meta property="og:url" content="https://huyen-tran-portfolio.vercel.app/" />
  <meta property="og:image" content="https://huyen-tran-portfolio.vercel.app/huyen-tran.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./styles.css" />
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="site-brand" href="#top">${esc(data.name)}</a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#research">Research</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#community">Community</a>
        <a href="#references">References</a>
      </nav>
      <div class="header-actions">
        <a class="btn-secondary no-print" href="${esc(data.cvPdfPath)}" target="_blank" rel="noopener noreferrer">View CV<span class="sr-only"> (PDF, opens in a new tab)</span></a>
        <a class="btn-primary" href="${esc(data.cvPdfPath)}" download="Huyen_Tran_CV.pdf">Download PDF</a>
      </div>
    </div>
  </header>

  <main id="main-content">
    <section id="top" class="hero" aria-labelledby="hero-name">
      <div class="container hero-grid">
        <div class="hero-content">
          <p class="hero-eyebrow">${esc(data.discipline)}</p>
          <h1 id="hero-name" class="hero-title">${esc(data.name)}</h1>
          <p class="hero-tracks">${data.tracks.map(esc).join(" · ")}</p>
          <p class="hero-summary">${esc(data.profile)}</p>
          <p class="hero-location">${esc(data.locationLine)}</p>

          <div class="hero-contacts" aria-label="Contact information">
            <a href="mailto:${esc(data.contact.email)}">${esc(data.contact.email)}</a>
            <span class="meta-dot" aria-hidden="true">·</span>
            <a href="${esc(data.contact.phoneHref)}">${esc(data.contact.phoneDisplay)}</a>
            <span class="meta-dot" aria-hidden="true">·</span>
            <a href="${esc(data.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${esc(data.contact.linkedinDisplay)}</a>
            ${data.contact.githubUrl && data.contact.githubDisplay ? `<span class="meta-dot" aria-hidden="true">·</span>
            <a href="${esc(data.contact.githubUrl)}" target="_blank" rel="noopener noreferrer">${esc(data.contact.githubDisplay)}</a>` : ""}
          </div>
        </div>

        <div class="hero-portrait">
          <img src="${esc(data.avatarPath)}" alt="Portrait of ${esc(data.name)}" width="440" height="557" fetchpriority="high" />
        </div>
      </div>

      <div class="container">
        <div class="metrics-strip" aria-label="Key career highlights">
          ${metricsHtml}
        </div>
      </div>
    </section>

    <section id="experience" class="section" aria-labelledby="h-experience">
      <div class="container section-layout">
        <div class="section-sidebar">
          <h2 id="h-experience" class="section-title">Experience</h2>
          <p class="section-desc">Quality operations, AI-assisted supply chain workflows, and logistics execution.</p>
        </div>
        <div class="section-body">
          ${experienceHtml}
        </div>
      </div>
    </section>

    <section id="projects" class="section" aria-labelledby="h-projects">
      <div class="container section-layout">
        <div class="section-sidebar">
          <h2 id="h-projects" class="section-title">Projects</h2>
          <p class="section-desc">How we engineered an auditable, human-in-the-loop AI system for cross-border supply chain compliance.</p>
        </div>
        <div class="section-body">
          ${projectsHtml}
        </div>
      </div>
    </section>

    <section id="research" class="section" aria-labelledby="h-research">
      <div class="container section-layout">
        <div class="section-sidebar">
          <h2 id="h-research" class="section-title">Research</h2>
          <p class="section-desc">Academic theses in manufacturing sustainability and warehouse optimization.</p>
        </div>
        <div class="section-body">
          ${researchHtml}
        </div>
      </div>
    </section>

    <section id="education" class="section" aria-labelledby="h-education">
      <div class="container section-layout">
        <div class="section-sidebar">
          <h2 id="h-education" class="section-title">Education</h2>
          <p class="section-desc">Graduate and undergraduate engineering degrees.</p>
        </div>
        <div class="section-body">
          ${educationHtml}
        </div>
      </div>
    </section>

    <section id="skills" class="section" aria-labelledby="h-skills">
      <div class="container section-layout">
        <div class="section-sidebar">
          <h2 id="h-skills" class="section-title">Skills &amp; Certifications</h2>
          <p class="section-desc">Analytical tools, operational methods, and professional credentials.</p>
        </div>
        <div class="section-body skills-certs-grid">
          <div class="skills-block">
            <div class="skill-group">
              <h3 class="sub-heading">Technical Tools</h3>
              <p class="skill-prose">${data.skills.technical.map(esc).join(" · ")}</p>
            </div>
            <div class="skill-group">
              <h3 class="sub-heading">Operations &amp; Management Methods</h3>
              <p class="skill-prose">${data.skills.methods.map(esc).join(" · ")}</p>
            </div>
          </div>
          <div class="certs-block">
            <h3 class="sub-heading">Certifications</h3>
            <div class="cert-list">
              ${certificationsHtml}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="community" class="section" aria-labelledby="h-community">
      <div class="container">
        <header class="section-heading">
          <h2 id="h-community" class="section-title">Community</h2>
          <p class="section-desc">Student organization leadership and community initiatives.</p>
        </header>
        <div class="community-grid">
          ${communitiesHtml}
        </div>
      </div>
    </section>

    <section id="references" class="section" aria-labelledby="h-references">
      <div class="container">
        <header class="section-heading">
          <h2 id="h-references" class="section-title">References</h2>
          <p class="section-desc">Academic and industry contacts available on request.</p>
        </header>
        <div class="references-grid">
          ${referencesHtml}
        </div>
      </div>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>${esc(data.name)}</strong> · ${esc(data.discipline)}
      </div>
      <div class="footer-links">
        <a href="mailto:${esc(data.contact.email)}">${esc(data.contact.email)}</a>
        <a href="${esc(data.contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer">${esc(data.contact.linkedinDisplay)}</a>
        <a class="no-print" href="${esc(data.cvPdfPath)}" download="Huyen_Tran_CV.pdf">Download CV (PDF)</a>
      </div>
    </div>
  </footer>

</body>
</html>
`;
}
