const stackedLayout = window.matchMedia("(max-width: 820px), (orientation: portrait)");
const quietStart = stackedLayout.matches || window.matchMedia("(pointer: coarse)").matches;
const BASE_SCENE = { width: 1536, height: 1024 };
const WELCOME_MS = 5000;
const MUSIC_VOLUME = 0.18;

const { config: SITE_CONFIG, artifacts, experiences, studentProjects } = window.PORTFOLIO;

const tourSteps = [
  {
    target: "#labStage",
    html: "I’m <strong>Jackson Murray</strong>, a design strategist at Johns Hopkins Applied Physics Laboratory. The objects on this desk connect to my work in cockpits, control rooms, autonomy, and future space habitats."
  },
  {
    target: ".experience-rail",
    html: "Use <strong>My Experiences</strong> to open a project overview. I can walk you through the Navy work in conversation."
  },
  {
    targets: ".hotspot",
    mode: "hotspots",
    html: "<strong>Select an artifact</strong> to open a project overview. The Research tab holds my papers and posters, and the Resume tab contains my full resume."
  },
];

const dom = {
  body: document.body,
  stage: document.getElementById("labStage"),
  sceneImage: document.getElementById("sceneImage"),
  hotspotLayer: document.getElementById("hotspotLayer"),
  experienceList: document.getElementById("experienceList"),
  railCount: document.getElementById("railCount"),
  indexView: document.getElementById("indexView"),
  inspectorView: document.getElementById("inspectorView"),
  inspectorContent: document.getElementById("inspectorContent"),
  backToIndex: document.getElementById("backToIndex"),
  helper: document.getElementById("interactionHelper"),
  cameraLink: document.getElementById("cameraLink"),
  incomingCall: document.getElementById("incomingCall"),
  callPanel: document.getElementById("callPanel"),
  answerCall: document.getElementById("answerCall"),
  skipCall: document.getElementById("skipCall"),
  tourNext: document.getElementById("tourNext"),
  closeIntro: document.getElementById("closeIntro"),
  replayIntro: document.getElementById("replayIntro"),
  callTranscript: document.getElementById("callTranscript"),
  callTimer: document.getElementById("callTimer"),
  tourProgress: document.getElementById("tourProgress"),
  callPhoto: document.getElementById("callPhoto"),
  callPhotoShell: document.getElementById("callPhotoShell"),
  soundToggle: document.getElementById("soundToggle"),
  welcomeGate: document.getElementById("welcomeGate"),
  enterLab: document.getElementById("enterLab")
};

let selectedExperience = null;
let experienceTrigger = null;
let hoverExperience = null;
let callTimerInterval = null;
let callSeconds = 0;
let tourIndex = 0;
let activeTourTarget = null;
const audioState = {
  musicStarted: false,
  welcomeEndsAt: 0,
  allowMusicAfterCall: false,
  ringtoneAudio: null,
  musicAudio: null,
  talkingAudio: null,
  soundEnabled: !quietStart && localStorage.getItem(SITE_CONFIG.soundEnabledKey) !== "0",
  musicProgressTimer: null,
  typingToken: 0,
  ringNeedsUnlock: false
};

function experienceById(id) { return experiences.find(e => e.id === id); }
const hotspots = new Map();
const rows = new Map();
const linkedNodes = new Map(experiences.map(exp => [exp.id, []]));

function updateSoundToggleUI() {
  if (!dom.soundToggle) return;
  dom.soundToggle.classList.toggle("is-muted", !audioState.soundEnabled);
  dom.soundToggle.setAttribute("aria-pressed", String(audioState.soundEnabled));
  dom.soundToggle.textContent = audioState.soundEnabled ? "SOUND ON" : "SOUND OFF";
}

function persistSoundPreference() {
  localStorage.setItem(SITE_CONFIG.soundEnabledKey, audioState.soundEnabled ? "1" : "0");
}

function saveMusicProgress() {
  if (audioState.musicAudio && Number.isFinite(audioState.musicAudio.currentTime)) {
    localStorage.setItem(SITE_CONFIG.musicProgressKey, String(audioState.musicAudio.currentTime || 0));
  }
}

function restoreMusicProgress() {
  const saved = Number(localStorage.getItem(SITE_CONFIG.musicProgressKey) || 0);
  return Number.isFinite(saved) && saved > 0 ? saved : 0;
}

function rampVolume(audio, target, duration = 700, pauseWhenDone = false) {
  if (!audio) return Promise.resolve();
  const startVolume = Number.isFinite(audio.volume) ? audio.volume : 1;
  const startTime = performance.now();

  return new Promise(resolve => {
    const step = now => {
      const progress = Math.max(0, Math.min(1, (now - startTime) / Math.max(duration, 1)));
      audio.volume = startVolume + (target - startVolume) * progress;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        audio.volume = target;
        if (pauseWhenDone) audio.pause();
        resolve();
      }
    };
    requestAnimationFrame(step);
  });
}

// The lab loads without requesting any audio. Enter starts the music stream.
function createTrack(src, volume, loop = false) {
  const audio = new Audio();
  audio.preload = "none";
  audio.loop = loop;
  audio.volume = volume;
  audio.src = src;
  return audio;
}

function bindAudioUnlock() {
  const unlock = event => {
    if (!audioState.soundEnabled || event.target.closest?.("#soundToggle, #welcomeGate, #incomingCall, #callPanel, #replayIntro")) return;
    if (!dom.welcomeGate.hidden || !dom.callPanel.hidden) return;
    if (!dom.incomingCall.hidden) {
      if (audioState.ringNeedsUnlock) startComputerRing();
      return;
    }
    if (!audioState.musicStarted) startBackgroundMusic();
  };
  window.addEventListener("click", unlock);
  window.addEventListener("keydown", event => {
    if (!event.repeat && (event.key === "Enter" || event.key === " ")) unlock(event);
  });
}

function prepareMusic() {
  if (audioState.musicAudio) return;
  const music = createTrack(SITE_CONFIG.homeMusicFile, 0);
  audioState.musicAudio = music;
  music.addEventListener("loadedmetadata", () => {
    const restored = restoreMusicProgress();
    if (restored && restored < music.duration - 1) music.currentTime = restored;
  }, { once: true });
  music.addEventListener("timeupdate", () => {
    if (audioState.musicProgressTimer) return;
    audioState.musicProgressTimer = window.setTimeout(() => {
      saveMusicProgress();
      audioState.musicProgressTimer = null;
    }, 1000);
  });
  music.addEventListener("ended", () => {
    localStorage.setItem(SITE_CONFIG.musicProgressKey, "0");
    audioState.musicStarted = false;
  });
}

function toggleSound(forceValue) {
  audioState.soundEnabled = typeof forceValue === "boolean" ? forceValue : !audioState.soundEnabled;
  if (!quietStart) persistSoundPreference();
  updateSoundToggleUI();

  if (!audioState.soundEnabled) {
    stopComputerRing(true);
    stopTalkingNoise(true);
    stopBackgroundMusic();
    return;
  }

  if (document.body.classList.contains("is-call-ringing")) {
    startComputerRing();
  } else if (dom.incomingCall?.hidden && dom.callPanel?.hidden) {
    startBackgroundMusic();
  }
}

function startComputerRing() {
  if (!audioState.soundEnabled) return;
  audioState.ringtoneAudio ??= createTrack(SITE_CONFIG.callSoundFile, 0.34, true);
  if (!audioState.ringtoneAudio.paused) return;
  audioState.ringtoneAudio.currentTime = 0;
  audioState.ringtoneAudio.volume = 0.34;
  const attempt = audioState.ringtoneAudio.play();
  if (attempt && typeof attempt.catch === "function") {
    attempt.then(() => {
      audioState.ringNeedsUnlock = false;
    }).catch(() => {
      // Browsers may block audible autoplay until the first user gesture.
      // The global unlock listener retries immediately on that gesture.
      audioState.ringNeedsUnlock = true;
    });
  }
}

function stopComputerRing(immediate = false) {
  if (!audioState.ringtoneAudio) return;
  if (immediate) {
    audioState.ringtoneAudio.pause();
    audioState.ringtoneAudio.currentTime = 0;
    audioState.ringNeedsUnlock = false;
    return;
  }
  rampVolume(audioState.ringtoneAudio, 0, 900, true).then(() => {
    audioState.ringtoneAudio.currentTime = 0;
    audioState.ringtoneAudio.volume = 0.34;
  });
}

function startTalkingNoise() {
  if (!audioState.soundEnabled) return;
  audioState.talkingAudio ??= createTrack(SITE_CONFIG.talkingSoundFile, 0.10, true);
  audioState.talkingAudio.currentTime = 0;
  audioState.talkingAudio.volume = 0.10;
  audioState.talkingAudio.play().catch(() => {});
}

function stopTalkingNoise(immediate = false, fadeMs = 320) {
  if (!audioState.talkingAudio) return;
  if (immediate) {
    audioState.talkingAudio.pause();
    audioState.talkingAudio.currentTime = 0;
    return;
  }
  rampVolume(audioState.talkingAudio, 0, fadeMs, true).then(() => {
    audioState.talkingAudio.currentTime = 0;
    audioState.talkingAudio.volume = 0.10;
  });
}

function stopBackgroundMusic() {
  if (!audioState.musicAudio) return;
  saveMusicProgress();
  audioState.musicAudio.pause();
  audioState.musicStarted = false;
}

function startBackgroundMusic({ fadeMs = 6500 } = {}) {
  if (!audioState.soundEnabled || audioState.musicStarted || !dom.incomingCall.hidden ||
      !dom.callPanel.hidden || (!dom.welcomeGate.hidden && !audioState.welcomeEndsAt) || document.hidden) return;
  prepareMusic();
  const music = audioState.musicAudio;
  if (!music.paused) return;
  music.volume = 0.005;
  music.play().then(() => {
    if (!audioState.soundEnabled || music.paused) return;
    audioState.musicStarted = true;
    if (audioState.welcomeEndsAt) {
      // Keep the fade tied to the call even if the track took a moment to buffer.
      const started = performance.now();
      const mixIntro = now => {
        if (!audioState.welcomeEndsAt || music.paused) return;
        const level = Math.min(1, (now - started) / 650, (audioState.welcomeEndsAt - now) / 750);
        music.volume = MUSIC_VOLUME * Math.max(0, level);
        if (now < audioState.welcomeEndsAt) requestAnimationFrame(mixIntro);
      };
      requestAnimationFrame(mixIntro);
    } else {
      rampVolume(music, MUSIC_VOLUME, fadeMs);
    }
  }).catch(() => {
    // A browser that blocks playback can retry on the next direct interaction.
    audioState.musicStarted = false;
  });
}

function typeTourMessage(html) {
  const token = ++audioState.typingToken;
  const scratch = document.createElement("div");
  scratch.innerHTML = html;
  const plainText = scratch.textContent || "";
  dom.callTranscript.innerHTML = '<p class="call-line is-typing"></p>';
  const line = dom.callTranscript.querySelector(".call-line");
  startTalkingNoise();

  let index = 0;
  const typeNext = () => {
    if (token !== audioState.typingToken || !line) return;
    line.textContent = plainText.slice(0, index + 1);
    const char = plainText[index] || "";
    index += 1;

    if (index >= plainText.length) {
      stopTalkingNoise();
      window.setTimeout(() => {
        if (token === audioState.typingToken && line) line.innerHTML = html;
      }, 100);
      return;
    }

    const delay = /[.!?]/.test(char) ? 85 : /[,;:]/.test(char) ? 45 : 15;
    window.setTimeout(typeNext, delay);
  };

  typeNext();
}

function setTouringState(isTouring) {
  dom.body.classList.toggle("is-touring", isTouring);
}

function createHotspots() {
  const fragment = document.createDocumentFragment();
  artifacts.forEach((artifact, index) => {
    const exp = experienceById(artifact.experience);
    const button = document.createElement("button");
    button.className = "hotspot";
    button.type = "button";
    button.dataset.artifact = artifact.id;
    button.dataset.experience = artifact.experience;
    button.setAttribute("aria-label", `Experience ${exp.number}: ${artifact.title}`);
    button.style.setProperty("--delay", `${250 + index * 105}ms`);
    button.innerHTML = `
      <span class="hotspot__frame" aria-hidden="true"></span>
      <span class="hotspot__marker" aria-hidden="true">${exp.number}</span>
      <span class="hotspot__label" aria-hidden="true">${exp.number} / ${artifact.title}</span>
    `;
    button.addEventListener("mouseenter", () => setHover(artifact.experience, true));
    button.addEventListener("mouseleave", clearHover);
    button.addEventListener("focus", () => setHover(artifact.experience, true));
    button.addEventListener("blur", clearHover);
    button.addEventListener("click", () => selectExperience(artifact.experience, artifact.storyId, button));
    hotspots.set(button, artifact);
    linkedNodes.get(exp.id).push(button);
    fragment.append(button);
  });
  dom.hotspotLayer.replaceChildren(fragment);
}

function createExperienceList() {
  dom.railCount.textContent = String(experiences.length).padStart(2, "0");
  const fragment = document.createDocumentFragment();
  experiences.forEach(exp => {
    const button = document.createElement("button");
    button.className = "experience-item";
    button.type = "button";
    button.dataset.experience = exp.id;
    button.innerHTML = `
      <span class="experience-item__badge"><img src="${exp.orgLogo}" alt="" decoding="async" /></span>
      <span class="experience-item__meta">
        <span class="experience-item__kicker">
          <span>${exp.number} · ${exp.indexRole}</span>
          <span class="experience-item__types">${exp.types.join(" · ")}</span>
        </span>
        <span class="experience-item__title">${exp.title}</span>
        <span class="experience-item__footer"><span>${exp.organization}</span><span>${exp.year}</span></span>
      </span>
    `;
    button.addEventListener("mouseenter", () => setHover(exp.id));
    button.addEventListener("mouseleave", clearHover);
    button.addEventListener("focus", () => setHover(exp.id));
    button.addEventListener("blur", clearHover);
    button.addEventListener("click", () => selectExperience(exp.id, "", button));
    rows.set(exp.id, button);
    linkedNodes.get(exp.id).push(button);
    fragment.append(button);
  });
  dom.experienceList.replaceChildren(fragment);
}

// Measure the stage once. Determine label placement from the same coordinates
// used to position each object, without forcing a layout for every button.
function positionScene() {
  const { width, height } = dom.stage.getBoundingClientRect();
  if (!width || !height) return;
  const cover = Math.max(width / BASE_SCENE.width, height / BASE_SCENE.height);
  const scale = Math.min(cover, width / 1472, height / 984);
  const renderedWidth = BASE_SCENE.width * scale;
  const renderedHeight = BASE_SCENE.height * scale;
  const offsetX = (width - renderedWidth) / 2;
  const offsetY = (height - renderedHeight) / 2;
  Object.assign(dom.sceneImage.style, {
    width: `${renderedWidth}px`, height: `${renderedHeight}px`, left: `${offsetX}px`, top: `${offsetY}px`
  });

  for (const [node, artifact] of hotspots) {
    const w = Math.max(24, artifact.w * scale);
    const h = Math.max(24, artifact.h * scale);
    const left = offsetX + (artifact.x + artifact.w / 2) * scale - w / 2;
    const top = offsetY + (artifact.y + artifact.h / 2) * scale - h / 2;
    Object.assign(node.style, { left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
    node.classList.toggle("label-below", top < 72);
    node.classList.toggle("label-align-left", left < 145);
    node.classList.toggle("label-align-right", width - left - w < 145);
  }
  Object.assign(dom.cameraLink.style, {
    left: `${offsetX + 1095 * scale}px`, top: `${offsetY + 365 * scale}px`,
    width: `${170 * scale}px`, height: `${285 * scale}px`
  });
}

let sceneFrame = 0;
function queueSceneUpdate() {
  if (sceneFrame) return;
  sceneFrame = requestAnimationFrame(() => {
    sceneFrame = 0;
    positionScene();
  });
}

function highlight(id, name, on) {
  if (!id) return;
  for (const node of linkedNodes.get(id)) node.classList.toggle(name, on);
}

function setHover(experienceId, fromScene = false) {
  if (fromScene && !selectedExperience && !stackedLayout.matches) {
    rows.get(experienceId)?.scrollIntoView({ block: "nearest" });
  }
  if (hoverExperience === experienceId) return;
  clearHover();
  hoverExperience = experienceId;
  highlight(hoverExperience, "is-linked", true);
}

function clearHover() {
  highlight(hoverExperience, "is-linked", false);
  hoverExperience = null;
}

function selectExperience(experienceId, storyId = "", trigger = document.activeElement) {
  const exp = experienceById(experienceId);
  if (!exp) return;
  experienceTrigger = trigger;
  highlight(selectedExperience, "is-selected", false);
  selectedExperience = experienceId;
  dom.helper.classList.add("is-hidden");
  highlight(selectedExperience, "is-selected", true);
  renderInspector(exp, storyId);
  dom.indexView.classList.remove("is-active");
  dom.indexView.inert = true;
  dom.indexView.setAttribute("aria-hidden", "true");
  dom.inspectorView.classList.add("is-active");
  dom.inspectorView.inert = false;
  dom.inspectorView.setAttribute("aria-hidden", "false");
  dom.inspectorView.scrollTop = 0;
  if (stackedLayout.matches) dom.inspectorView.scrollIntoView({ block: "start" });
  dom.backToIndex.focus({ preventScroll: true });
}

function contactFor(title) {
  return `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(`Portfolio conversation: ${title}`)}`;
}

function renderInspector(exp, storyId = "") {
  const studentProject = exp.id === "E08" ? studentProjects.find(project => project.id === storyId) : null;
  const notice = exp.access === "controlled"
    ? `<aside class="controlled-notice" aria-label="Controlled information"><strong>Controlled information</strong><p>This work is best discussed in a virtual or in-person conversation.</p><a class="text-link" href="${contactFor(exp.title)}">Request a conversation ↗</a></aside>`
    : "";
  const action = exp.access === "public"
    ? `<a class="primary-cta" href="project.html?id=${exp.id}${studentProject ? `#${studentProject.id}` : ""}"><span>${exp.ctaLabel || "EXPLORE THE SPRINT"}</span><span aria-hidden="true">→</span></a>`
    : `<a class="primary-cta" href="${contactFor(exp.title)}"><span>LET’S TALK ABOUT THIS PROJECT</span><span aria-hidden="true">↗</span></a>`;
  const visual = exp.cover
    ? exp.cover.map(image => `<img src="assets/stories/${exp.story}/${image.file}" alt="${image.alt}">`).join("")
    : `<img src="${studentProject ? (studentProject.thumbnail || studentProject.image) : `assets/artifacts/${exp.preview}`}" alt="${studentProject ? studentProject.imageAlt : `Scene artifact representing ${exp.title}`}" />`;
  dom.inspectorContent.innerHTML = `
    <div class="inspector__hero">
      ${notice}
      <div class="inspector__org"><img src="${exp.orgLogo}" alt="" /><span>${exp.organization}</span></div>
      <h2 class="inspector__title">${studentProject ? studentProject.title : exp.title}</h2>
      <p class="inspector__challenge">${studentProject ? studentProject.problem : exp.challenge}</p>
      <div class="inspector__visual${exp.story ? " story-preview story-preview--" + exp.story : ""}">${visual}</div>
      <p class="inspector__role">${exp.kicker} · ${exp.year}</p>
    </div>
    ${exp.access === "controlled" ? "" : `<div class="inspector__body">
      ${studentProject ? `<p class="inspector__deliverables"><strong>Student deliverables</strong>${studentProject.deliverables}</p>` : ""}
      ${action}
      ${exp.access === "public" && exp.projectUrl ? `<a class="text-link inspector__live" href="${exp.projectUrl}" target="_blank" rel="noopener noreferrer">Explore the live app <span aria-hidden="true">↗</span></a>` : ""}
      ${exp.related ? `<div class="inspector__related"><span>${exp.related.context}</span><a class="text-link" href="${exp.related.href}">${exp.related.label} →</a></div>` : ""}
    </div>`}
  `;
}

function returnToIndex() {
  dom.inspectorView.classList.remove("is-active");
  dom.inspectorView.inert = true;
  dom.inspectorView.setAttribute("aria-hidden", "true");
  dom.indexView.classList.add("is-active");
  dom.indexView.inert = false;
  dom.indexView.setAttribute("aria-hidden", "false");
  highlight(selectedExperience, "is-selected", false);
  selectedExperience = null;
  if (experienceTrigger && document.contains(experienceTrigger)) {
    experienceTrigger.focus({ preventScroll: true });
    experienceTrigger.scrollIntoView({ block: stackedLayout.matches ? "center" : "nearest" });
  }
}

function bootSequence() {
  dom.body.classList.add("is-booting");
  window.setTimeout(() => dom.body.classList.remove("is-booting"), 2350);
}

function showIncomingCall(force = false) {
  if (audioState.welcomeEndsAt) return;
  if (!force && localStorage.getItem(SITE_CONFIG.introStorageKey)) return;
  clearTourTarget();
  setTouringState(false);
  stopBackgroundMusic();
  dom.callPanel.hidden = true;
  prepareProfessionalHeadshot();
  dom.incomingCall.hidden = false;
  dom.body.classList.add("is-call-ringing");
  startComputerRing();
}

function beginWelcomeSequence() {
  if (!dom.welcomeGate || !dom.enterLab) return showIncomingCall(false);
  if (dom.enterLab.disabled) return;
  dom.enterLab.disabled = true;
  prepareProfessionalHeadshot();
  dom.welcomeGate.classList.add("is-entering");
  audioState.welcomeEndsAt = performance.now() + WELCOME_MS;

  // Play jazz on the click. Prime the ringtone silently for Safari.
  if (audioState.soundEnabled) {
    startBackgroundMusic();
    audioState.ringtoneAudio ??= createTrack(SITE_CONFIG.callSoundFile, 0.34, true);
    audioState.ringtoneAudio.currentTime = 0;
    audioState.ringtoneAudio.volume = 0;
    const unlockAttempt = audioState.ringtoneAudio.play();
    if (unlockAttempt && typeof unlockAttempt.catch === "function") {
      unlockAttempt.catch(() => { audioState.ringNeedsUnlock = true; });
    }
  }

  window.setTimeout(() => {
    audioState.welcomeEndsAt = 0;
    dom.welcomeGate.hidden = true;
    showIncomingCall(false);
    if (document.activeElement === dom.enterLab || document.activeElement === document.body) dom.answerCall.focus({ preventScroll: true });
    if (audioState.soundEnabled && audioState.ringtoneAudio && !audioState.ringtoneAudio.paused) {
      rampVolume(audioState.ringtoneAudio, 0.34, 700);
    }
  }, WELCOME_MS);
}

function answerCall() {
  stopComputerRing(false);
  dom.body.classList.remove("is-call-ringing");
  dom.incomingCall.hidden = true;
  dom.callPanel.hidden = false;
  audioState.allowMusicAfterCall = true;
  localStorage.setItem(SITE_CONFIG.introStorageKey, "1");
  startCallTimer();
  tourIndex = 0;
  showTourStep();
}

function showTourStep() {
  const step = tourSteps[tourIndex];
  if (!step) return endCall();
  clearTourTarget();
  setTouringState(true);
  dom.body.classList.toggle("tour-hotspots", step.mode === "hotspots");
  dom.tourProgress.textContent = `${tourIndex + 1} / ${tourSteps.length}`;
  dom.tourNext.textContent = tourIndex === tourSteps.length - 1 ? "START EXPLORING" : "NEXT";
  typeTourMessage(step.html);

  if (step.targets) {
    document.querySelectorAll(step.targets).forEach(node => node.classList.add("tour-focus"));
    activeTourTarget = null;
  } else {
    activeTourTarget = document.querySelector(step.target);
    if (activeTourTarget) activeTourTarget.classList.add("tour-focus");
  }
}

function advanceTour() {
  if (tourIndex >= tourSteps.length - 1) return endCall();
  tourIndex += 1;
  showTourStep();
}

function clearTourTarget() {
  audioState.typingToken += 1;
  if (activeTourTarget) activeTourTarget.classList.remove("tour-focus");
  document.querySelectorAll(".tour-focus").forEach(node => node.classList.remove("tour-focus"));
  dom.body.classList.remove("tour-hotspots");
  activeTourTarget = null;
}

function startCallTimer() {
  clearInterval(callTimerInterval);
  callSeconds = 0;
  dom.callTimer.textContent = "00:00";
  callTimerInterval = setInterval(() => {
    callSeconds += 1;
    const mm = String(Math.floor(callSeconds / 60)).padStart(2, "0");
    const ss = String(callSeconds % 60).padStart(2, "0");
    dom.callTimer.textContent = `${mm}:${ss}`;
  }, 1000);
}

function endCall() {
  clearInterval(callTimerInterval);
  stopComputerRing(false);
  audioState.typingToken += 1;
  stopTalkingNoise(false, 900);
  clearTourTarget();
  setTouringState(false);
  dom.callPanel.hidden = true;
  dom.incomingCall.hidden = true;
  dom.body.classList.remove("is-call-ringing");

  // Let the call sound settle as the jazz fades up underneath it.
  if (audioState.allowMusicAfterCall) {
    startBackgroundMusic({ fadeMs: 7200 });
  }
}

function skipCall() {
  audioState.allowMusicAfterCall = audioState.soundEnabled;
  audioState.typingToken += 1;
  stopTalkingNoise(true);
  stopComputerRing(true);
  localStorage.setItem(SITE_CONFIG.introStorageKey, "1");
  endCall();
}

function prepareProfessionalHeadshot() {
  if (!dom.callPhoto || !dom.callPhotoShell || dom.callPhoto.hasAttribute("src")) return;
  dom.callPhoto.addEventListener("load", () => { dom.callPhotoShell.hidden = false; }, { once: true });
  dom.callPhoto.addEventListener("error", () => { dom.callPhotoShell.hidden = true; }, { once: true });
  dom.callPhoto.src = SITE_CONFIG.professionalHeadshot;
}

function init() {
  if (!dom.stage) return;
  createHotspots();
  createExperienceList();
  bindAudioUnlock();
  updateSoundToggleUI();
  dom.cameraLink.href = SITE_CONFIG.photographyUrl;
  dom.backToIndex.addEventListener("click", returnToIndex);
  dom.answerCall.addEventListener("click", answerCall);
  dom.skipCall.addEventListener("click", skipCall);
  dom.tourNext.addEventListener("click", advanceTour);
  dom.closeIntro.addEventListener("click", endCall);
  dom.replayIntro.addEventListener("click", () => showIncomingCall(true));
  if (dom.enterLab) dom.enterLab.addEventListener("click", beginWelcomeSequence);
  if (dom.soundToggle) dom.soundToggle.addEventListener("click", () => toggleSound());
  positionScene();
  if ("ResizeObserver" in window) {
    new ResizeObserver(queueSceneUpdate).observe(dom.stage);
  } else {
    window.addEventListener("resize", queueSceneUpdate, { passive: true });
  }
  window.addEventListener("pagehide", saveMusicProgress);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveMusicProgress();
  });
  window.addEventListener("keydown", event => {
    if (event.key === "Escape" && !dom.callPanel.hidden) return endCall();
    if (event.key === "Escape" && dom.inspectorView.classList.contains("is-active")) returnToIndex();
  });
  const requested = experienceById(location.hash.slice(1));
  const introAlreadySeen = quietStart || requested || Boolean(localStorage.getItem(SITE_CONFIG.introStorageKey));
  if (requested) {
    const button = rows.get(requested.id);
    requestAnimationFrame(() => {
      button.scrollIntoView({ block: "center" });
      button.focus({ preventScroll: true });
    });
  }
  if (!introAlreadySeen && dom.welcomeGate) dom.welcomeGate.hidden = false;
  else if (!introAlreadySeen) showIncomingCall(false);

  // Decorative markers can wait for the illustration. The menu works immediately.
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (dom.sceneImage.complete) bootSequence();
    else dom.sceneImage.addEventListener("load", bootSequence, { once: true });
  }
}

init();
