/* Public stories and restricted/pending routes share the same disclosure metadata as the lab. */
(() => {
  const { experiences, config, studentProjects } = window.PORTFOLIO;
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
    </header>`;
  if (exp.access !== "public") {
    if (exp.access !== "controlled") root.insertAdjacentHTML("beforeend", `<a class="text-link" href="${escape(contact)}">Ask about this project ↗</a>`);
    return;
  }
  // Show the original public materials only after the shared disclosure check.
  if (exp.story && window.PROJECT_STORIES[exp.story]) {
    const story = window.PROJECT_STORIES[exp.story]();
    const folder = `assets/stories/${exp.story}/`;
    const studies = experiences.filter(item => item.access === "public" && item.story);
    const next = studies[(studies.indexOf(exp) + 1) % studies.length];
    const back = document.querySelector(".project-back");
    back.href = `index.html#${exp.id}`;
    const prose = paragraphs => paragraphs.map(text => `<p>${escape(text)}</p>`).join("");
    const size = item => item.width && item.height ? `width="${item.width}" height="${item.height}"` : "";
    // Only the cover is urgent. Load later artwork as its chapter approaches.
    // Photo links always point to the full original, including inactive tabs.
    const canObserve = "IntersectionObserver" in window;
    const media = (item, lazy = true) => {
      const src = escape(item.src || folder + item.file);
      return `<a href="${src}" data-photo data-caption="${escape(item.caption || item.alt)}" aria-label="Enlarge image. ${escape(item.alt)}">
        <img ${lazy && canObserve ? "data-src" : "src"}="${src}" ${size(item)} alt="${escape(item.alt)}" decoding="async" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>
      </a>`;
    };

    function illustration(item) {
      if (item.companion) {
        return `<div class="story-paper story-screens">${media(item)}${media(item.companion)}</div>`;
      }
      const cast = item.portraits ? `
        <div class="story-portraits">${item.portraits.map(person => `
          <div>${media(person)}<span>${escape(person.label)}</span></div>`).join("")}
        </div>` : "";
      return `<div class="story-paper">${media(item)}</div>${cast}`;
    }
    function liveProject(label, href = exp.projectUrl, kind = "text-link") {
      if (!href) return "";
      return `<a class="${kind} story-live" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)} <span aria-hidden="true">↗</span></a>`;
    }
    // Links open the publications hosted alongside the public app.
    function publications(items) {
      if (!items?.length) return "";
      return `<nav class="story-publications" aria-label="Event publications">
        ${items.map(item => {
          const href = new URL("assets/event/" + item.document + ".pdf", exp.projectUrl);
          return `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" decoding="async" ${size(item)} src="${escape(folder + item.file)}" alt="">
            <span><strong>${escape(item.title)} <span aria-hidden="true">↗</span></strong>
            ${escape(item.detail)}<small>PDF · ${escape(item.size)}</small></span>
          </a>`;
        }).join("")}
      </nav>`;
    }

    // Each figure stays in the shared, zoomable gallery, including inactive tabs.
    function figures(chapter, index) {
      const items = chapter.figures;
      if (!items?.length) return "";
      const multiple = items.length > 1;
      const id = `fig-${index}`;
      const tabs = multiple ? `
        <div class="story-tabs" role="tablist" aria-label="${escape(chapter.label)} images">
          ${items.map((item, i) => `<button type="button" role="tab" id="${id}-tab-${i}"
            aria-selected="${i === 0}" aria-controls="${id}-panel-${i}" tabindex="${i ? -1 : 0}">${escape(item.label)}</button>`).join("")}
        </div>` : "";
      return `<div class="story-figures">${tabs}
        ${items.map((item, i) => `
          <div ${multiple ? `role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}"` : ""} ${i ? "hidden" : ""}>
            <figure>
              ${illustration(item)}
              <figcaption>${escape(item.caption)}</figcaption>
            </figure>
          </div>`).join("")}
      </div>`;
    }
    function ratings(data) {
      if (!data) return "";
      return `<div class="story-ratings">
        <table>
          <caption>${escape(data.caption)}</caption>
          <thead><tr>${data.headings.map(h => `<th scope="col">${escape(h)}</th>`).join("")}</tr></thead>
          <tbody>${data.rows.map(([name, ...values]) => `
            <tr><th scope="row">${escape(name)}</th>${values.map(v => `<td>${escape(v)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
        <p>${escape(data.note)}</p>
      </div>`;
    }
    const resources = (story.resources || []).map(item =>
      `<a class="text-link" target="_blank" rel="noopener noreferrer" href="${escape(item.href || folder + item.file)}">${escape(item.label)} <span>PDF · ${escape(item.info)} ↗</span></a>`
    ).join("");
    function section(chapter, index) {
      const end = chapter === story.closing;
      const full = chapter.wide || (!chapter.figures && !chapter.table);
      const heading = `chapter-${index}`;
      const position = full ? "wide" : (index % 2 ? "right" : "left");
      return `<section class="story-chapter story-chapter--${position}${end ? " story-closing" : ""}" aria-labelledby="${heading}">
        <div class="story-copy">
          <div class="story-heading">
            <p class="section-label">${escape(chapter.label)}</p>
            <h2 id="${heading}">${escape(chapter.title)}</h2>
          </div>
          <div class="story-body">
            ${prose(chapter.body)}
            ${chapter.action ? liveProject(chapter.action, chapter.href) : ""}
            ${end && resources ? `<div class="story-downloads">${resources}</div>` : ""}
            ${end && story.credit ? `<details class="story-credits"><summary>Project team</summary><p>${escape(story.credit)}</p></details>` : ""}
          </div>
        </div>
        ${figures(chapter, index)}
        ${ratings(chapter.table)}
        ${publications(chapter.publications)}
      </section>`;
    }
    const overview = [["My role", story.role], ["Team", story.team], ["Timeline", story.timeline], ["Deliverables", story.outputs]];
    root.innerHTML = `
      <article class="story story--${escape(exp.story)}" aria-labelledby="storyTitle">
        <header class="story-opening">
          <div class="story-copy">
            <p class="section-label">${escape(story.context)}</p>
            <h1 id="storyTitle">${escape(story.title)}</h1>
            <p>${escape(story.lead)}</p>
            <div class="story-challenge"><h2>The challenge</h2><p>${escape(story.challenge)}</p></div>
            ${liveProject("Explore the live app", exp.projectUrl, "action-link")}
          </div>
          <figure class="story-cover">
            <div class="story-paper">${(story.cover || exp.cover).map(item => media(item, false)).join("")}</div>
            <figcaption>${escape(story.caption)}</figcaption>
          </figure>
        </header>
        <dl class="story-overview" aria-label="Project overview">
          ${overview.map(([key, value]) => `<div><dt>${escape(key)}</dt><dd>${escape(value)}</dd></div>`).join("")}
        </dl>
        ${[...story.chapters, story.closing].map(section).join("")}
        <div class="story-archive">
          <button type="button" class="text-link gallery-open" data-show-album="0">View all project images <span aria-hidden="true">↗</span></button>
          ${exp.related ? `<a class="text-link" href="${escape(exp.related.href)}">Also at Purdue · ${escape(exp.related.label)} →</a>` : ""}
        </div>
        <footer class="story-footer">
          <a href="${back.getAttribute("href")}" class="text-link">← Back to experiences</a>
          <a href="project.html?id=${next.id}" class="story-next"><span>Next project</span>${escape(next.title)} →</a>
        </footer>
      </article>`;

    if (canObserve) {
      const images = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const img = entry.target;
          images.unobserve(img);
          img.src = img.dataset.src;
          delete img.dataset.src;
        }
      }, { rootMargin: "420px 0px" });
      root.querySelectorAll("img[data-src]").forEach(img => images.observe(img));
    }

    root.querySelectorAll('[role="tablist"]').forEach(list => {
      const tabs = [...list.querySelectorAll('[role="tab"]')];
      const select = target => {
        tabs.forEach(tab => {
          const selected = tab === target;
          tab.setAttribute("aria-selected", String(selected));
          tab.tabIndex = selected ? 0 : -1;
          document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
        });
      };
      tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => select(tab));
        tab.addEventListener("keydown", event => {
          const n = tabs.length;
          const at = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[event.key];
          if (at === undefined) return;
          event.preventDefault();
          select(tabs[at]);
          tabs[at].focus();
        });
      });
    });
    // Give wide diagrams an explicit zoom control, especially useful on touchscreens.
    root.querySelectorAll("a[data-photo]").forEach((link, index) => {
      if (!link.closest(".story-chapter--wide")) return;
      const caption = link.closest("figure")?.querySelector("figcaption");
      if (!caption) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "text-link gallery-open";
      button.dataset.showAlbum = String(index);
      const screen = link.closest(".story-screens");
      const target = screen ? (link === screen.firstElementChild ? " desktop" : " kiosk") : "";
      button.textContent = `Enlarge${target} ↗`;
      caption.append(button);
    });
    window.setupGallery(root, exp.title);
    return;
  }
  if (exp.id === "E08") {
    const linksFor = links => links.map(link => `<a class="text-link" href="${escape(link.href)}" target="_blank" rel="noopener noreferrer">${escape(link.label)} ↗</a>`).join("");
    root.insertAdjacentHTML("beforeend", `
      <div class="student-project-grid">
        ${studentProjects.map(project => `
          <article class="student-project" id="${escape(project.id)}" aria-labelledby="${escape(project.id)}-title">
            <figure class="student-figure">
              <a class="student-visual ${escape(project.frameClass)}" href="${escape(project.image)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(project.imageAlt)}"><img decoding="async" src="${escape(project.thumbnail || project.image)}" alt="${escape(project.imageAlt)}" loading="lazy"></a>
            </figure>
            <div class="student-project-copy">
              <p class="section-label">${escape(project.category)} <span> / ${escape(project.year)}</span></p>
              <h2 id="${escape(project.id)}-title">${escape(project.title)}</h2>
              <p class="student-problem"><strong>Problem</strong>${escape(project.problem)}</p>
              <p class="student-deliverables"><strong>Student deliverables</strong>${escape(project.deliverables)}</p>
              ${project.id === "autonomous-transit" ? '<a class="text-link student-related" href="project.html?id=E09">My earlier Tesla Model Y capstone →</a>' : ""}
              <details class="student-resources"><summary>Artifacts and credits</summary>
                <div class="student-resource-links">${linksFor(project.links)}</div>
                ${(project.gallery || []).map(item => `<figure class="student-gallery"><a href="${escape(item.image)}" target="_blank" rel="noopener noreferrer"><img decoding="async" src="${escape(item.thumbnail || item.image)}" alt="${escape(item.alt)}" loading="lazy"></a><figcaption>${escape(item.caption)}</figcaption></figure>`).join("")}
                <p class="student-team-credit">${escape(project.credit)}</p>
              </details>
            </div>
          </article>`).join("")}
      </div>`);
    const selected = studentProjects.find(project => `#${project.id}` === location.hash);
    if (selected) requestAnimationFrame(() => document.getElementById(selected.id).scrollIntoView({ block: "start" }));
    return;
  }
})();
