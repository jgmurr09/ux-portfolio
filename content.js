/* Behaviors shared by the research shelf and the personal interest collection. */
(() => {
  const portfolio = window.PORTFOLIO;
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const requestUrl = title => `mailto:${portfolio.config.contactEmail}?subject=${encodeURIComponent(`Research request: ${title}`)}`;
  const publicUrl = value => {
    if (!value) return "";
    try {
      const url = new URL(value, location.href);
      const localFile = location.protocol === "file:" && url.protocol === "file:" && !/^[a-z][a-z\d+.-]*:/i.test(value) && !value.startsWith("//");
      return ["https:", "http:"].includes(url.protocol) || localFile ? url.href : "";
    } catch { return ""; }
  };

  const shelf = document.getElementById("researchShelf");
  if (shelf && portfolio) {
    const cards = portfolio.research.map((item, index) => {
      const card = make("details", "research-entry");
      card.id = item.id;
      card.dataset.kind = item.group || (item.kind === "Paper" ? "papers" : "posters");
      const summary = make("summary", "research-entry__summary");
      summary.append(make("span", "research-entry__number", String(index + 1).padStart(2, "0")));
      const text = make("span", "research-entry__heading");
      const meta = make("span", "research-entry__meta", `${item.year} / ${item.kind}`);
      meta.append(make("span", `research-status${item.status.includes("1st place") ? " research-status--award" : ""}`, item.status));
      text.append(meta, make("span", "research-entry__title", item.title), make("span", "research-entry__venue", item.venue));
      summary.append(text, make("span", "research-entry__plus", "+"));
      summary.lastChild.setAttribute("aria-hidden", "true");
      card.append(summary);
      const body = make("div", "research-entry__body");
      body.append(make("p", "research-authors", item.authors), make("p", "research-description", item.summary));
      const actions = make("div", "research-actions");
      const href = publicUrl(item.href);
      const pdfUrl = publicUrl(item.pdfUrl);
      const imageUrl = publicUrl(item.imageUrl);
      const mediaUrl = pdfUrl || imageUrl;
      const link = make("a", "text-link", href ? `${item.linkLabel || "Open publication"} ↗` : "Request a copy ↗");
      link.href = href || requestUrl(item.title);
      if (href) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
      actions.append(link);
      (item.relatedLinks || []).forEach(resource => {
        const url = publicUrl(resource.href);
        if (!url) return;
        const related = make("a", "text-link", `${resource.label} ↗`);
        related.href = url; related.target = "_blank"; related.rel = "noopener noreferrer";
        actions.append(related);
      });
      if (!href) body.append(make("p", "availability-note", item.availabilityNote || (item.status === "In review" ? "Manuscript in review. A public copy is not linked yet." : "A public copy is not linked yet. Please get in touch if you would like to read this work.")));
      if (item.linkNote) body.append(make("p", "availability-note", item.linkNote));
      let reader;
      if (mediaUrl) {
        const openLabel = item.readerLabel || (pdfUrl ? "Read here" : "View poster here");
        const button = make("button", "reader-toggle", `${openLabel} ↓`);
        button.type = "button";
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-controls", `${item.id}-reader`);
        reader = make("div", "publication-reader");
        reader.id = `${item.id}-reader`;
        reader.hidden = true;
        reader.setAttribute("role", "region");
        reader.setAttribute("aria-label", `Reader for ${item.title}`);
        button.addEventListener("click", () => {
          const open = reader.hidden;
          reader.hidden = !open;
          button.setAttribute("aria-expanded", String(open));
          button.textContent = open ? "Close reader ↑" : `${openLabel} ↓`;
          if (open && !reader.childElementCount) {
            const fallback = make("p", "reader-fallback");
            const direct = make("a", "text-link", pdfUrl ? "Open the PDF in a new tab ↗" : "Open the full-size poster ↗");
            direct.href = mediaUrl; direct.target = "_blank"; direct.rel = "noopener noreferrer";
            fallback.append(direct);
            reader.append(fallback);
            if (pdfUrl) {
              const iframe = make("iframe", "publication-frame");
              iframe.title = `PDF: ${item.title}`;
              iframe.src = pdfUrl;
              iframe.loading = "lazy";
              iframe.referrerPolicy = "strict-origin-when-cross-origin";
              reader.append(iframe);
            } else {
              const poster = make("img", "publication-poster");
              poster.src = imageUrl;
              poster.alt = `Research poster: ${item.title}`;
              poster.loading = "lazy";
              reader.append(poster);
            }
          }
        });
        actions.append(button);
      }
      body.append(actions);
      if (reader) body.append(reader);
      card.append(body);
      shelf.append(card);
      return card;
    });
    const status = document.getElementById("researchCount");
    status.textContent = `${cards.length} entries`;
    document.querySelectorAll("[data-research-filter]").forEach(button => {
      const category = button.dataset.researchFilter;
      const count = category === "all" ? cards.length : cards.filter(card => card.dataset.kind === category).length;
      const badge = button.querySelector("span");
      if (badge) badge.textContent = String(count).padStart(2, "0");
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-research-filter]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
        cards.forEach(card => { card.hidden = button.dataset.researchFilter !== "all" && card.dataset.kind !== button.dataset.researchFilter; });
        status.textContent = `${cards.filter(card => !card.hidden).length} entries`;
      });
    });
    // An individual entry can also be linked directly with research.html#R07.
    const selected = cards.find(card => `#${card.id}` === location.hash);
    if (selected) { selected.open = true; requestAnimationFrame(() => selected.scrollIntoView()); }
  }

  const detail = document.getElementById("interestDetail");
  if (detail) {
    const interests = {
      photography: { title: "Photography", text: "I enjoy photographing sports and wildlife.", link: portfolio.config.photographyUrl, label: "View photography portfolio ↗" },
      gym: { title: "Gym", text: "The gym is where I reset and build consistency outside work." },
      chess: { title: "Chess", text: "I enjoy the mix of planning, pattern recognition, and adapting to the next move." },
      clarinet: { title: "Clarinet", text: "I play clarinet and enjoy the combination of listening, technique, and expression." },
      nature: { title: "Nature & birding", text: "I enjoy birding and spending time outdoors." },
      watercolor: { title: "Watercolor", text: "I paint with watercolor and enjoy experimenting with color and texture." },
      graphics: { title: "Graphic design", text: "I explore visual ideas through typography, color, and layout." }
    };
    document.querySelectorAll("[data-interest]").forEach(button => {
      button.addEventListener("click", () => {
        const selected = interests[button.dataset.interest];
        if (!selected) return;
        document.querySelectorAll("[data-interest]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
        detail.dataset.interest = button.dataset.interest;
        document.getElementById("interestTitle").textContent = selected.title;
        document.getElementById("interestText").textContent = selected.text;
        const illustration = document.getElementById("interestIllustration");
        illustration.replaceChildren(button.querySelector("svg").cloneNode(true));
        const link = document.getElementById("interestLink");
        link.hidden = !selected.link;
        if (selected.link) { link.href = selected.link; link.textContent = selected.label; }
      });
    });
  }
})();
