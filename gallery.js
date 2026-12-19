/* Public case studies and the personal photo album share one keyboard-accessible
   viewer. Plain image links still work when the dialog API isn't available. */
window.setupGallery = (scope, title) => {
  const items = [...scope.querySelectorAll("a[data-photo]")];
  const triggers = [...scope.querySelectorAll("[data-show-album]")];
  if (!items.length || !window.HTMLDialogElement) {
    triggers.forEach(button => { button.hidden = true; });
    return;
  }
  const dialog = document.createElement("dialog");
  dialog.className = "photo-viewer";
  dialog.setAttribute("aria-label", title);
  dialog.innerHTML = `
    <div class="viewer-top">
      <span class="viewer-count"></span>
      <button type="button" class="viewer-zoom" aria-pressed="false">Zoom in</button>
      <a class="viewer-original" target="_blank" rel="noopener noreferrer">Open image ↗</a>
      <button type="button" class="viewer-close" autofocus aria-label="Close gallery">Close <span aria-hidden="true">×</span></button>
    </div>
    <div class="viewer-stage" tabindex="0" aria-label="Image. Use left and right arrow keys to browse."><img alt=""></div>
    <div class="viewer-bottom">
      <button type="button" class="viewer-previous" aria-label="Previous image">←</button>
      <p aria-live="polite" aria-atomic="true"></p>
      <button type="button" class="viewer-next" aria-label="Next image">→</button>
    </div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const stage = find(".viewer-stage");
  const photo = find("img");
  const zoom = find(".viewer-zoom");
  let index = 0;
  let opener;
  let start;
  function setZoom(enabled) {
    // Scale from the fitted size. Narrow phone images stay in proportion.
    const width = enabled ? Math.max(photo.naturalWidth, photo.clientWidth * 1.8) : 0;
    stage.classList.toggle("is-zoomed", enabled);
    photo.style.width = enabled ? width + "px" : "";
    zoom.setAttribute("aria-pressed", String(enabled));
    zoom.textContent = enabled ? "Fit image" : "Zoom in";
    stage.scrollLeft = enabled ? Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2) : 0;
    stage.scrollTop = 0;
  }
  function show(at) {
    index = (at + items.length) % items.length;
    const link = items[index];
    const alt = link.dataset.alt || link.querySelector("img")?.alt || "";
    const caption = link.dataset.caption || link.closest("figure")?.querySelector("figcaption")?.textContent || alt;
    photo.alt = alt;
    photo.src = link.href;
    find(".viewer-original").href = link.href;
    find(".viewer-count").textContent = `${index + 1} / ${items.length}`;
    find(".viewer-bottom p").textContent = caption;
    setZoom(false);
  }
  function open(at, el) {
    opener = el;
    show(at);
    dialog.showModal();
    document.documentElement.classList.add("viewer-open");
  }
  items.forEach((link, i) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(i, link);
    });
  });
  triggers.forEach(trigger => {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", () => open(Number(trigger.dataset.showAlbum) || 0, trigger));
  });
  find(".viewer-previous").onclick = () => show(index - 1);
  find(".viewer-next").onclick = () => show(index + 1);
  find(".viewer-close").onclick = () => dialog.close();
  photo.onclick = zoom.onclick = () => setZoom(!stage.classList.contains("is-zoomed"));
  dialog.addEventListener("close", () => {
    // A native dialog normally restores focus immediately. Its close event is
    // queued, so the reader may already have moved to another control.
    if (dialog.open) return;
    document.documentElement.classList.remove("viewer-open");
    if (document.activeElement === document.body || dialog.contains(document.activeElement)) {
      opener?.focus({ preventScroll: true });
    }
    opener = null;
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", event => {
    if (event.target === stage && stage.classList.contains("is-zoomed")) return;
    if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      show(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  stage.addEventListener("touchstart", e => {
    start = e.touches.length === 1 && !stage.classList.contains("is-zoomed") ? e.touches[0] : null;
  }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(end.clientY - start.clientY)) show(index + (dx < 0 ? 1 : -1));
    start = null;
  }, { passive: true });
};
