/* Publication data and readers load only on the research page. */
(() => {
  const portfolio = window.PORTFOLIO;

  const research = [
    {
      "id": "R01",
      "year": "2026",
      "kind": "Paper + poster",
      "status": "Feature in review",
      "title": "Are We Building AI’s Recycling Bin? Moving Environmental Responsibility Upstream",
      "authors": "Jackson Murray and Kathryn Seaman",
      "venue": "ACM Interactions · IX Feature",
      "summary": "Exploring how environmental responsibility can follow control over product design, model selection, and compute operations.",
      "href": "assets/research/ai-recycling-bin-poster.png",
      "pdfUrl": "",
      "group": "papers",
      "imageUrl": "assets/research/ai-recycling-bin-poster.png",
      "linkLabel": "View related poster",
      "readerLabel": "View related poster",
      "linkNote": "Feature manuscript in review. The related 2026 Johns Hopkins DS/AI symposium poster is available here."
    },
    {
      "id": "R02",
      "year": "2026",
      "kind": "Paper",
      "status": "In press",
      "title": "Exploring a Virtual Reality Representation of the Mission Control Center with an Intelligent Virtual Agent for NASA’s Space Operations",
      "authors": "Chawin Mingsuwan, Avery Dellinger III, Salvador Ayala, Russell Thomas, Tran Nguyet Anh An, William Cromer, Ryan Ahn, Jackson Murray, and Wade Lewis",
      "venue": "IEEE SMC-IT / SCC 2026",
      "summary": "Virtual reality and an intelligent virtual agent as a way to explore NASA mission control, developed through a sponsored Purdue student project.",
      "href": "assets/student-projects/nasa-mission-control-paper.pdf",
      "pdfUrl": "assets/student-projects/nasa-mission-control-paper.pdf",
      "linkLabel": "Read the paper",
      "relatedLinks": [
        {
          "label": "View the poster",
          "href": "assets/student-projects/nasa-mission-control-poster.jpeg"
        }
      ]
    },
    {
      "id": "R03",
      "year": "2026",
      "kind": "Poster",
      "status": "Presented",
      "title": "The Hidden Cost of AI: Environmental Impacts of AI Data Centers",
      "authors": "Jackson Murray",
      "venue": "Johns Hopkins Sustainability Symposium",
      "summary": "Making the environmental footprint of AI data centers visible through data and visualization.",
      "href": "",
      "pdfUrl": "",
      "availabilityNote": "The Sustainability Symposium poster file has not been supplied yet."
    },
    {
      "id": "R04",
      "year": "2024",
      "kind": "Poster",
      "status": "Presented",
      "title": "The Thick Skin Bias: Adaptation Intuitions and Perceived ‘Thicker Skin’ of People in Poverty",
      "authors": "Jackson Murray and Nathan Cheek",
      "venue": "Midwestern Psychological Association Conference",
      "summary": "Three studies examining adaptation intuitions and beliefs about how people in poverty experience harm.",
      "href": "assets/research/thick-skin-bias-mpa-poster.pdf",
      "pdfUrl": "assets/research/thick-skin-bias-mpa-poster.pdf",
      "linkLabel": "View the MPA poster",
      "relatedLinks": [
        {
          "label": "Read the related paper",
          "href": "assets/research/poverty-adaptation-paper.pdf"
        }
      ]
    },
    {
      "id": "R05",
      "year": "2023",
      "kind": "Paper",
      "status": "Published",
      "title": "Why Do People Think Individuals in Poverty Are Less Vulnerable to Harm? Testing the Role of Intuitions about Adaptation",
      "authors": "Nathan N. Cheek and Jackson Murray",
      "venue": "Personality and Social Psychology Bulletin",
      "summary": "Examining how intuitions about adaptation relate to beliefs about the vulnerability of people in poverty.",
      "href": "assets/research/poverty-adaptation-paper.pdf",
      "pdfUrl": "assets/research/poverty-adaptation-paper.pdf",
      "linkLabel": "Read the paper",
      "linkNote": "Published online in 2023 and in the 2025 journal issue. Related work was presented at SPSP in 2023.",
      "relatedLinks": [
        {
          "label": "View journal record",
          "href": "https://doi.org/10.1177/01461672231202756"
        }
      ]
    },
    {
      "id": "R06",
      "year": "2023",
      "kind": "Poster",
      "status": "1st place · Academic Unit Award",
      "title": "Understanding How NASA Flight Controllers Achieve Resilience for the International Space Station",
      "authors": "Jackson Murray, Paul Parsons, and Zixu Zhang",
      "venue": "Purdue Spring Undergraduate Research Conference",
      "summary": "Interview-based research into the ways flight controllers achieve resilience in International Space Station operations.",
      "href": portfolio.nasaResearch.poster.href,
      "pdfUrl": portfolio.nasaResearch.poster.href,
      "linkLabel": "View the poster"
    },
    {
      "id": "R07",
      "year": "2022",
      "kind": "Paper",
      "status": "Published",
      "title": "Adaptive Performance: A Generative Theory for HCI Design in Extraterrestrial Habitats",
      "authors": "Paul C. Parsons, Zixu Zhang, and Jackson Murray",
      "venue": "SpaceCHI 2.0 · ACM CHI 2022 Workshop",
      "summary": "Exploring how adaptive performance can inform the design of interactive tools for crews working with greater autonomy in deep space.",
      "href": portfolio.nasaResearch.publication.href,
      "pdfUrl": portfolio.nasaResearch.publication.href,
      "linkLabel": "Open paper"
    },
    {
      "id": "R08",
      "year": "2022",
      "kind": "Paper",
      "status": "Published",
      "title": "Supporting the PROTECT Initiative",
      "authors": "Josh Lefton, Jackson Murray, Ahmed Thabet, Sriram Baireddy, Prakash Shukla, Mridul Gupta, Reagan Becker, Julie Ertle, Tony Doan, and Aerin Yang",
      "venue": "Purdue Journal of Service-Learning and International Engagement · 9(1), Article 10",
      "summary": "Analyzing over-the-counter medication labels to support clearer dosing information and help reduce medication errors in children.",
      "href": "assets/research/protect-initiative-paper.pdf",
      "pdfUrl": "assets/research/protect-initiative-paper.pdf",
      "linkLabel": "Read the paper",
      "relatedLinks": [
        {
          "label": "View publication record",
          "href": "https://docs.lib.purdue.edu/pjsl/vol9/iss1/10/"
        }
      ]
    }
  ];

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
    const cards = research.map((item, index) => {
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
})();
