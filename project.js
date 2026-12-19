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
  // Show the original public materials only after the shared disclosure check.
  if (exp.story && window.PROJECT_STORIES[exp.story]) {
    const story = window.PROJECT_STORIES[exp.story];
    const folder = `assets/stories/${exp.story}/`;
    const next = experiences.find(item => item.id === story.next);
    const back = document.querySelector(".project-back");
    back.href = `index.html#${exp.id}`;
    const prose = paragraphs => paragraphs.map(text => `<p>${escape(text)}</p>`).join("");
    const media = (item, lazy = true) => {
      const src = escape(folder + item.file);
      return `<a href="${src}" data-photo data-caption="${escape(item.caption || item.alt)}" aria-label="Enlarge image. ${escape(item.alt)}">
        <img src="${src}" alt="${escape(item.alt)}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>
      </a>`;
    };
    const [feature, ...archive] = story.figures;
    const downloads = (story.resources || []).map(item =>
      `<a class="text-link" target="_blank" rel="noopener noreferrer" href="${escape(folder + item.file)}">${escape(item.label)} <span>PDF · ${escape(item.info)} ↗</span></a>`
    ).join("");
    const count = archive.length;
    root.innerHTML = `
      <article class="story story--${escape(exp.story)}" aria-labelledby="storyTitle">
        <header class="story-opening">
          <div class="story-copy">
            <p class="section-label">${escape(story.context)}</p>
            <h1 id="storyTitle">${escape(story.title)}</h1>
            ${prose(story.intro)}
          </div>
          <figure class="story-cover">
            <div class="story-paper">${exp.cover.map(item => media(item, false)).join("")}</div>
            <figcaption>${escape(story.caption)}</figcaption>
          </figure>
        </header>
        <section class="story-work" aria-labelledby="storyHeading">
          <div class="story-copy">
            <h2 id="storyHeading">${escape(story.heading)}</h2>
            ${prose(story.body)}
            ${downloads ? `<div class="story-downloads">${downloads}</div>` : ""}
            ${story.credit ? `<details class="story-credits"><summary>${exp.story === "conga" ? "Team and design system work" : "Project team"}</summary><p>${escape(story.credit)}</p></details>` : ""}
          </div>
          <figure class="story-feature">
            <div class="story-paper">${media(feature)}</div>
            <figcaption>${escape(feature.caption)}</figcaption>
          </figure>
        </section>
        <div class="story-archive">
          ${archive.map(item => `<a href="${escape(folder + item.file)}" data-photo data-caption="${escape(item.caption)}" data-alt="${escape(item.alt)}" hidden></a>`).join("")}
          <button type="button" class="text-link gallery-open" data-show-album="${exp.cover.length + 1}">View ${count} more project images <span aria-hidden="true">↗</span></button>
          ${exp.related ? `<a class="text-link" href="${escape(exp.related.href)}">Also at Purdue · ${escape(exp.related.label)} →</a>` : ""}
        </div>
        <footer class="story-footer">
          <a href="${back.getAttribute("href")}" class="text-link">← Back to experiences</a>
          <a href="project.html?id=${next.id}" class="story-next"><span>Next project</span>${escape(next.title)} →</a>
        </footer>
      </article>`;
    window.setupGallery(root, exp.title);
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
              ${project.id === "autonomous-transit" ? '<a class="text-link student-related" href="project.html?id=E09">My earlier Tesla Model Y capstone →</a>' : ""}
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
