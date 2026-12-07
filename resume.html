/* Public stories and restricted/pending routes share the same disclosure metadata as the lab. */
(() => {
  const { experiences, config, studentProjects, nasaResearch } = window.PORTFOLIO;
  const id = new URLSearchParams(location.search).get("id");
  const exp = experiences.find(experience => experience.id === id);
  const root = document.getElementById("projectContent");
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  if (!exp) {
    root.innerHTML = '<p class="section-label">PROJECT NOT FOUND</p><h1>Let’s head back to the lab.</h1><p class="muted-copy">This project link does not match an experience in the portfolio. Select a project from the experience index.</p><a class="action-link" href="index.html">VIEW EXPERIENCES →</a>';
    document.title = "Project not found — Jackson Murray";
    return;
  }
  document.title = `${exp.title} — Jackson Murray`;
  const contact = `mailto:${config.contactEmail}?subject=${encodeURIComponent(`Portfolio conversation: ${exp.title}`)}`;
  const notice = exp.access === "controlled"
    ? `<aside class="controlled-notice" aria-label="Controlled information"><strong>Controlled information</strong><p>This work is best discussed in a virtual or in-person conversation.</p><a class="text-link" href="${escape(contact)}">Request a conversation ↗</a></aside>`
    : "";
  root.innerHTML = `
    <header class="project-hero-card">
      ${notice}
      <h1>${escape(exp.title)}</h1>
      <p class="project-summary">${escape(exp.challenge)}</p>
      ${exp.id === "E07" ? '<p class="project-context">NASA funded research at Purdue, 2021 to 2024</p>' : ""}
    </header>`;
  if (exp.access !== "public") {
    if (exp.access !== "controlled") root.insertAdjacentHTML("beforeend", `<a class="text-link" href="${escape(contact)}">Ask about this project ↗</a>`);
    return;
  }
  if (exp.id === "E07") {
    const paper = nasaResearch.publication;
    root.insertAdjacentHTML("beforeend", `
      <section class="nasa-research-overview" aria-label="NASA habitat research highlights">
        <div class="nasa-study-column">
          <section class="nasa-team-study" aria-labelledby="nasaStudyTitle">
            <div class="nasa-study-heading"><p class="section-label" id="nasaStudyTitle">${escape(nasaResearch.studyLabel)}</p><img src="assets/orgs/nasa.png" alt="" width="52" height="52"></div>
            <dl class="nasa-study-metrics">${nasaResearch.metrics.map(metric => `<div><dt>${escape(metric.label)}</dt><dd>${escape(metric.value)}</dd></div>`).join("")}</dl>
            <p>${escape(nasaResearch.studySummary)}</p>
          </section>
          <section class="nasa-contribution" aria-labelledby="nasaContributionTitle"><h2 id="nasaContributionTitle">My contribution</h2><p>${escape(nasaResearch.contribution)}</p><p>${escape(nasaResearch.designExploration)}</p><div class="nasa-themes"><span class="section-label">RESEARCH THEMES</span><ul>${nasaResearch.themes.map(theme => `<li>${escape(theme)}</li>`).join("")}</ul></div></section>
        </div>
        <article class="nasa-publication" aria-labelledby="nasaPaperTitle">
          <a class="nasa-paper-preview" href="${escape(paper.href)}" target="_blank" rel="noopener noreferrer" aria-label="Read the SpaceCHI 2022 paper"><img src="${escape(nasaResearch.paperPreview)}" alt="First page of Adaptive Performance: A Generative Theory for HCI Design in Extraterrestrial Habitats." loading="lazy"></a>
          <div class="nasa-paper-copy"><p class="section-label">SPACECHI WORKSHOP / CHI 2022</p><h2 id="nasaPaperTitle">Adaptive performance in habitat design</h2><p>Our workshop paper explores how adaptive performance can help generate ideas for tools and displays in future habitats.</p><a class="text-link" href="${escape(paper.href)}" target="_blank" rel="noopener noreferrer">Read the paper ↗</a><details class="nasa-paper-details"><summary>Paper details</summary><p class="nasa-paper-title">${escape(paper.title)}</p><p>${escape(paper.authors)}. ${escape(paper.venue)}.</p></details></div>
        </article>
      </section>`);
    return;
  }
  if (exp.id === "E08") {
    const linksFor = links => links.map(link => `<a class="text-link" href="${escape(link.href)}" target="_blank" rel="noopener noreferrer">${escape(link.label)} ↗</a>`).join("");
    root.insertAdjacentHTML("beforeend", `
      <div class="student-project-grid">
        ${studentProjects.map(project => `
          <article class="student-project" id="${escape(project.id)}" aria-labelledby="${escape(project.id)}-title">
            <figure class="student-figure">
              <a class="student-visual ${escape(project.frameClass)}" href="${escape(project.image)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(project.imageAlt)}"><img src="${escape(project.image)}" alt="${escape(project.imageAlt)}" loading="lazy"></a>
            </figure>
            <div class="student-project-copy">
              <p class="section-label">${escape(project.category)} <span> / ${escape(project.year)}</span></p>
              <h2 id="${escape(project.id)}-title">${escape(project.title)}</h2>
              <p class="student-problem"><strong>Problem</strong>${escape(project.problem)}</p>
              <p class="student-deliverables"><strong>Student deliverables</strong>${escape(project.deliverables)}</p>
              <details class="student-resources"><summary>Artifacts and credits</summary>
                <div class="student-resource-links">${linksFor(project.links)}</div>
                ${(project.gallery || []).map(item => `<figure class="student-gallery"><a href="${escape(item.image)}" target="_blank" rel="noopener noreferrer"><img src="${escape(item.image)}" alt="${escape(item.alt)}" loading="lazy"></a><figcaption>${escape(item.caption)}</figcaption></figure>`).join("")}
                <p class="student-team-credit">${escape(project.credit)}</p>
              </details>
            </div>
          </article>`).join("")}
      </div>`);
    const selected = studentProjects.find(project => `#${project.id}` === location.hash);
    if (selected) requestAnimationFrame(() => document.getElementById(selected.id).scrollIntoView({ block: "start" }));
    return;
  }
  root.insertAdjacentHTML("beforeend", `
    <section class="sprint-overview" aria-labelledby="sprintTitle">
      <figure class="sprint-artifact"><img src="assets/artifacts/P07_Welcome_to_2048.png" alt="Illustrated artifact for the Welcome to 2048 futures project"></figure>
      <div class="sprint-notes"><h2 id="sprintTitle">An interactive world set in 2048</h2><p>I led the futures design track and built an experience with a world map, fictional personas, imagined technologies, and a day planning activity to help participants discuss possible futures.</p><a class="action-link" href="${escape(exp.projectUrl)}" target="_blank" rel="noopener noreferrer">EXPLORE 2048 <span aria-hidden="true">↗</span></a></div>
    </section>`);
})();
