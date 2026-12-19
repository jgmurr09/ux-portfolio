/* Portfolio content. Update research href and pdfUrl fields as files become available. */
(() => {
const SITE_CONFIG = {
  contactEmail: "jackson.murray@jhuapl.edu",
  photographyUrl: "https://incandescent-valkyrie-5f6126.netlify.app",
  introStorageKey: "jm-lab-intro-seen-v7",
  professionalHeadshot: "assets/previews/call.webp",
  soundEnabledKey: "jm-lab-sound-enabled-v7",
  musicProgressKey: "jm-lab-home-music-progress",
  homeMusicFile: "assets/audio/dig-dis.mp3",
  callSoundFile: "assets/audio/iphone-call.mp3",
  talkingSoundFile: "assets/audio/jackson-talking.mp3"
};

const artifacts = [
  { id: "P01", title: "Future Mars Habitat Research", experience: "E07", x: 115, y: 258, w: 291, h: 218, asset: "P01_ISS_Operations_Research.png" },
  { id: "P02", title: "XR Mission Control + AI", experience: "E08", x: 210, y: 27, w: 187, h: 211, asset: "P02_Deep_Space_Mission_Design.png" },
  { id: "P03", title: "Watch Floor Experience", experience: "E06", x: 417, y: 29, w: 558, h: 355, asset: "P03_Watch_Floor_Experience.png" },
  { id: "P04", title: "Nuclear Reactor Control Room", experience: "E06", x: 1080, y: 668, w: 280, h: 204, asset: "P04_Reactor_Control_Room.png" },
  { id: "P05", title: "Cockpit Experience", experience: "E05", x: 979, y: 27, w: 290, h: 356, asset: "P05_Cockpit_Experience.png" },
  { id: "P06", title: "Maintenance Documentation", experience: "E04", x: 107, y: 666, w: 381, h: 283, asset: "P06_Maintenance_Documentation.png" },
  { id: "P07", title: "Welcome to 2048", experience: "E03", x: 1295, y: 196, w: 193, h: 292, asset: "P07_Welcome_to_2048.png" },
  { id: "P08", title: "AI Process Optimization", experience: "E02", x: 332, y: 495, w: 127, h: 168, asset: "P08_AI_Process_Optimization.png" },
  { id: "P09", title: "Sustainable AI", experience: "E08", x: 1361, y: 645, w: 122, h: 207, asset: "P09_Sustainable_AI.png" },
  { id: "P10", title: "Tesla Model Y · Purdue UX Capstone", experience: "E09", x: 390, y: 392, w: 224, h: 97, asset: "P10_Autonomous_Vehicle_Trust.png" },
  { id: "P11", title: "Mission Planning", experience: "E01", x: 490, y: 692, w: 538, h: 275, asset: "P11_Mission_Planning.png" },
  { id: "P12", title: "AI Misinformation", experience: "E08", x: 1408, y: 512, w: 87, h: 93, asset: "P12_AI_Misinformation.png" },
  { id: "P13", title: "Zebra Technologies", experience: "E10", x: 1269, y: 59, w: 105, h: 132 },
  { id: "P14", title: "Conga Sign", experience: "E11", x: 1309, y: 510, w: 91, h: 92 },
  { id: "P15", title: "Dental WebSmart", experience: "E12", x: 990, y: 417, w: 75, h: 84 }
];

// Local originals for the experience list and inspector. The Tesla mark identifies
// the Model Y studied for the independent Purdue project. Purdue is the institution.
// navy.svg             https://www.navy.com/themes/custom/navycom/logo.svg
// tang.png             https://jhuapl-tang.github.io/welcome-to-2048/assets/tang-logo-white.png
// nasa.svg             https://www.nasa.gov/wp-content/themes/nasa/assets/images/nasa-logo.svg
// purdue.svg           https://www.purdue.edu/home/wp-content/themes/purdue-home-theme-beta/imgs/PU-V.svg
// tesla.svg            https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg
// zebra.svg            https://www.zebra.com/content/dam/zebra_dam/global/graphics/logos/Zebra-Logo-horizontal.svg
// conga.svg            https://conga.com/themes/custom/conga/assets/images/conga-logo.svg
// dental-websmart.png  https://www.dentalwebsmart.com/images/logo.png
const tang = { organization: "TANG · U.S. Navy", orgLogo: "assets/orgs/navy.svg" };

// Move a record to change its displayed number in the list and the scene.
// IDs are permanent links. Access is explicit and independent of the brand.
const experiences = [
  {
    id: "E04", access: "controlled", indexRole: "Design Lead", types: ["Process", "Organization"],
    ...tang, kicker: "Design Strategist · Current Practice", year: "2025–2026",
    title: "Reducing Maintenance Delays",
    challenge: "Led design for maintenance modernization, mapping the process and creating transition materials to align stakeholders and guide implementation.",
    role: "Design Strategist", domain: "Maintenance", collaboration: "Operators + engineers", timeframe: "Project overview",
    methods: ["Contextual Inquiry", "Process Mapping", "Prototyping", "Service Design"],
    artifactIds: ["P06"], preview: "P06_Maintenance_Documentation.png"
  },
  {
    id: "E02", access: "controlled", indexRole: "Strategist", types: ["Organization", "Software"],
    ...tang, kicker: "Design Strategist · Current Practice", year: "2026",
    title: "AI Process Optimization",
    challenge: "Translated officer interviews into workflows and user needs, then partnered with developers on AI assisted querying and visualization across siloed data.",
    role: "Design Strategist", domain: "Process + AI", collaboration: "Cross-functional", timeframe: "Project overview",
    methods: ["Workflow Research", "System Modeling", "AI Concepting", "Service Design"],
    artifactIds: ["P08"], preview: "P08_AI_Process_Optimization.png"
  },
  {
    id: "E03", access: "public", indexRole: "Team Lead", types: ["Futures", "Software"],
    ...tang, orgLogo: "assets/orgs/tang.png", kicker: "Team Lead · Futures", year: "2026",
    title: "Everyday Futures: Welcome to 2048",
    challenge: "I led Team Drift during the sprint and am turning our story into a graphic novel. I also led graphic development and built the interactive app for Team Surge.",
    role: "Team Drift lead", domain: "Futures", collaboration: "TANG", timeframe: "August 2026 onward",
    methods: ["Futures", "Scenario Design", "Facilitation", "Graphic Development", "UX/UI Design", "Web Development"],
    artifactIds: ["P07"], preview: "P07_Welcome_to_2048.png", story: "2048", ctaLabel: "VIEW THE CASE STUDY",
    projectUrl: "https://jhuapl-tang.github.io/welcome-to-2048/",
    cover: [{ file: "profile.webp", width: 1500, height: 945, alt: "Veronica’s illustrated profile in the Welcome to 2048 app." }]
  },
  {
    id: "E06", access: "controlled", indexRole: "Strategist", types: ["Spatial", "Software"],
    ...tang, kicker: "Design Strategist · Control Environments", year: "2024–2025",
    title: "Designing Future Control Rooms",
    challenge: "Brought operator research, resilience framing, storyboards, and concept cards into design sprints for future watch floors and control rooms.",
    role: "Design Strategist", domain: "Control Rooms", collaboration: "Operators + technical SMEs", timeframe: "Project overview",
    methods: ["Observation", "Interviewing", "Environment Mapping", "Experience Concepting"],
    artifactIds: ["P03", "P04"], preview: "P03_Watch_Floor_Experience.png"
  },
  {
    id: "E01", access: "controlled", indexRole: "Strategist", types: ["Software", "Process"],
    ...tang, kicker: "Design Strategist · Current Practice", year: "2026",
    title: "Supporting Mission Planning",
    challenge: "Mapped planning workflows and partnered with developers in weekly usability reviews to align fleet software with operators’ needs and mental models.",
    role: "Design Strategist", domain: "Mission Systems", collaboration: "Multidisciplinary team", timeframe: "Project overview",
    methods: ["Field Research", "Systems Mapping", "Prototyping", "Decision Support"],
    artifactIds: ["P11"], preview: "P11_Mission_Planning.png"
  },
  {
    id: "E05", access: "controlled", indexRole: "Strategist", types: ["Physical", "Spatial"],
    ...tang, kicker: "Design Strategist · Human Systems", year: "2025",
    title: "Enhancing the Cockpit Experience",
    challenge: "Led cockpit design activities with pilots and engineers, turning operator needs into concepts for a complex control environment.",
    role: "Design Strategist", domain: "Aviation", collaboration: "Engineering + operators", timeframe: "Project overview",
    methods: ["Human Factors", "Interface Research", "Concept Testing", "Systems Design"],
    artifactIds: ["P05"], preview: "P05_Cockpit_Experience.png"
  },
  {
    id: "E08", access: "public", indexRole: "Sponsor + Mentor", types: ["Research"],
    organization: "Purdue", orgLogo: "assets/orgs/purdue.svg", kicker: "Sponsor + Mentor · Student Research", year: "2025 to 2026",
    title: "Purdue Student Projects",
    challenge: "Sponsored projects in mission control, sustainable AI, autonomous transit, and misinformation.",
    role: "Sponsor / Mentor", domain: "Emerging Technology", collaboration: "Purdue student research teams", timeframe: "Academic projects",
    methods: ["Research Framing", "Mentorship", "Critique", "Concept Development"],
    artifactIds: ["P02", "P09", "P12"], preview: "P02_Deep_Space_Mission_Design.png"
  },
  {
    id: "E07", access: "public", indexRole: "Researcher", types: ["Spatial", "Software"],
    organization: "NASA", orgLogo: "assets/orgs/nasa.svg", kicker: "Undergraduate Researcher · NASA Funded", year: "2021 to 2024",
    title: "Imagining Futuristic Mars Habitats",
    challenge: "Exploring how astronauts can recognize and respond to anomalies when Mission Control cannot provide immediate support.",
    role: "Undergraduate Researcher / Designer", domain: "Space Habitats", collaboration: "Purdue RETH Institute", timeframe: "Three years of research",
    methods: ["Expert Interviews", "Qualitative Coding", "Scenario Design", "Interface Concepts"],
    artifactIds: ["P01"], preview: "P01_ISS_Operations_Research.png", story: "nasa",
    cover: [{ file: "habitat.webp", width: 1131, height: 582, alt: "An illustration of two astronauts outside a landing vehicle on Mars." }]
  },
  {
    id: "E09", access: "public", indexRole: "UX Capstone", types: ["Physical", "Software"],
    organization: "Purdue", orgLogo: "assets/orgs/tesla.svg", kicker: "Independent UX Capstone", year: "Spring 2024",
    title: "Driver Trust in the Tesla Model Y",
    challenge: "What happens when the car drives past the turn you expected it to take? For my Purdue capstone, I explored how drivers could see a car’s next move sooner.",
    artifactIds: ["P10"], story: "tesla", ctaLabel: "VIEW MY CAPSTONE",
    cover: [{ file: "ride-along.jpeg", width: 2048, height: 1480, alt: "View from the back seat during a nighttime Tesla ride-along." }],
    related: { href: "project.html?id=E08#autonomous-transit", label: "Autonomous campus transit", context: "Student project I sponsored at Purdue" }
  },
  {
    id: "E10", access: "public", indexRole: "UX Lead", types: ["Software", "Process"],
    organization: "Zebra Technologies", orgLogo: "assets/orgs/zebra.svg", kicker: "UX Design Lead · Purdue", year: "Fall 2022",
    title: "Finding Hospital Equipment",
    challenge: "A nurse can walk all the way to the right floor and still find an EKG machine in use. Our team designed a way to check availability on a Zebra handheld before leaving the patient.",
    artifactIds: ["P13"], story: "zebra", ctaLabel: "VIEW THE PROJECT",
    cover: [
      { file: "quick-search.webp", width: 358, height: 686, alt: "Zebra home screen with shortcuts to frequently needed equipment." },
      { file: "floor-map.webp", width: 358, height: 686, alt: "A fifth-floor map with an EKG machine, its location and a nurse to contact." },
      { file: "damage.webp", width: 358, height: 686, alt: "Report a damaged device by scanning its barcode." }
    ]
  },
  {
    id: "E11", access: "public", indexRole: "UX Intern", types: ["Software"],
    organization: "Conga", orgLogo: "assets/orgs/conga.svg", kicker: "UX Design Intern", year: "Summer 2022",
    title: "Signing on a Phone",
    challenge: "I followed a Conga Sign request from the person sending a document to the one signing it. One change I proposed fit in the first few characters of an email.",
    artifactIds: ["P14"], story: "conga", ctaLabel: "VIEW THE INTERNSHIP",
    cover: [{ file: "request.webp", width: 1010, height: 702, alt: "Original signing email and proposed Conga Sign email with Due 7/31 at the start of the subject line." }]
  },
  {
    id: "E12", access: "public", indexRole: "UX Designer", types: ["Service", "Software"],
    organization: "Dental WebSmart", orgLogo: "assets/orgs/dental-websmart.png", kicker: "UX Designer · Purdue", year: "Spring 2021",
    title: "Getting Dental Practices Paid",
    challenge: "Each insurer had its own application for electronic payments. We designed a way for office managers to gather the paperwork once and pick up where they left off.",
    artifactIds: ["P15"], story: "dental-websmart", ctaLabel: "VIEW THE PROJECT",
    cover: [{ file: "carriers.webp", width: 958, height: 846, alt: "Dental WebSmart prototype listing insurance carriers and each application’s status." }]
  }
];
experiences.forEach((item, index) => {
  item.number = String(index + 1).padStart(2, "0");
});
Object.assign(experiences.find(experience => experience.id === "E07"), {
  publicSummary: "Our team interviewed 23 experts and collected 45+ hours of data. My work spanned interviews, coding, and Mars habitat interface concepts.",
  ctaLabel: "EXPLORE NASA RESEARCH"
});
Object.assign(experiences.find(experience => experience.id === "E08"), {
  ctaLabel: "VIEW STUDENT PROJECTS"
});

const studentProjects = [
  {
    id: "mission-control", artifactId: "P02", title: "Mission control knowledge transfer", category: "VR + AI", year: "2025 to 2026",
    problem: "How can future mission teams access operational knowledge when immediate support from Earth is limited?",
    deliverables: "A mission control environment for desktop and Meta Quest 3 with a conversational AI agent, informed by 11 expert interviews.",
    image: "assets/student-projects/nasa-mission-control-poster.jpeg", thumbnail: "assets/previews/nasa-mission-control-poster.webp",
    imageAlt: "Purdue student poster showing the NASA mission control VR environment and virtual agent architecture.",
    imageCaption: "STUDENT PROTOTYPE / DESKTOP + VR", frameClass: "student-visual--poster",
    credit: "Students: Chawin Mingsuwan, Avery Dellinger III, Salvador Ayala, Russell Thomas, Tran Nguyet Anh An, William Cromer, and Ryan Ahn. Sponsors and mentors: Jackson Murray and Wade Lewis.",
    links: [
      { label: "Read the paper", href: "assets/student-projects/nasa-mission-control-paper.pdf" },
      { label: "View the poster", href: "assets/student-projects/nasa-mission-control-poster.jpeg" }
    ]
  },
  {
    id: "ai-footprint", artifactId: "P09", title: "AI environmental transparency", category: "SUSTAINABLE AI", year: "SPRING 2026",
    problem: "AI’s electricity, water, and carbon costs are largely invisible to the people using it.",
    deliverables: "An interactive website, personal impact estimator, short film, and research poster that make those costs tangible.",
    image: "assets/student-projects/ai-footprint-website.png", thumbnail: "assets/previews/student-website.webp",
    imageAlt: "Student environmental AI website with the title Every prompt has a price.",
    imageCaption: "STUDENT WEBSITE / DATA + STORYTELLING", frameClass: "",
    credit: "Purdue UX Experience Studio, Spring 2026: Simon An, Henry Chandler, Matthew Eustace, Keaton Hart, Eric Jon, Kellen McClain, and Terri Xie. Sponsor: Jackson Murray.",
    links: [
      { label: "Explore the website", href: "https://nubelander.github.io/CGT/" },
      { label: "View the estimator", href: "assets/student-projects/ai-footprint-estimator.png" },
      { label: "View the student poster", href: "assets/student-projects/ai-footprint-student-poster.pdf" }
    ],
    gallery: [{ image: "assets/student-projects/ai-footprint-estimator.png", thumbnail: "assets/previews/student-estimator.webp", alt: "Student prototype of a personal AI impact estimator with usage sliders and illustrative estimates.", caption: "STUDENT ESTIMATOR CONCEPT / ILLUSTRATIVE ESTIMATES" }]
  },
  {
    id: "autonomous-transit", title: "Autonomous campus transit", category: "CAMPUS TRANSPORT / 2040", year: "SPRING 2025",
    problem: "Autonomous vehicles need to coexist safely with pedestrians, cyclists, and other campus road users.",
    deliverables: "A 2040 campus ecosystem map, vehicle prototype, design fiction vignette, and phased policy recommendations for autonomous transit.",
    image: "assets/student-projects/autonomous-transit-map.png", thumbnail: "assets/previews/autonomous-transit-map.webp",
    imageAlt: "Student ecosystem map exploring autonomous vehicle passenger awareness, onboarding, usage, and retention in 2040.",
    imageCaption: "STUDENT ECOSYSTEM MAP / CAMPUS TRANSPORT", frameClass: "student-visual--document",
    credit: "Purdue UX Experience Studio, Spring 2025: Max Berent-Spillson, Stephanie Deuschle, Jaden Duong, Miyah Kim, Daniel Lin, Allison Mau, Vipula Shirse, Anderson Tsan, and Mallika Venkatesh. Sponsor: Jackson Murray.",
    links: [
      { label: "View the project", href: "https://drive.google.com/file/d/1OixtsEIMgLa3xHmubrs3fvzP-U0jUG2_/view" }
    ]
  },
  {
    id: "ai-misinformation", artifactId: "P12", title: "AI misinformation on TikTok", category: "SOCIAL MEDIA", year: "FALL 2025",
    problem: "Students struggle to judge convincing videos created with AI while scrolling social media.",
    deliverables: "TikTok interface concepts for reporting deceptive videos, explaining detection results, and accessing educational resources.",
    image: "assets/student-projects/misinformation-concept.png", thumbnail: "assets/previews/misinformation-concept.webp",
    imageAlt: "Student interface concept for reporting potentially misleading videos created with AI within TikTok.",
    imageCaption: "STUDENT INTERFACE CONCEPT / REPORTING FLOW", frameClass: "student-visual--misinformation",
    credit: "Purdue UX Experience Studio, Fall 2025: Emily Clark, Avery Dellinger, Natalie Lam, Anushka Madhavani, and Jeena Roy. Sponsor: Jackson Murray.",
    links: [{ label: "View the concept", href: "assets/student-projects/misinformation-concept.png" }]
  }
];
studentProjects.forEach(project => {
  const artifact = artifacts.find(item => item.id === project.artifactId);
  if (artifact) artifact.storyId = project.id;
});

// The NASA story and research shelf point to the same publications.
const nasaResearch = {
  poster: { href: "assets/research/iss-resilience-poster-2023.pdf" },
  publication: { href: "assets/nasa-research/adaptive-performance.pdf" },
  paperPreview: "assets/nasa-research/adaptive-performance-preview.png"
};

window.PORTFOLIO = Object.freeze({ config: SITE_CONFIG, artifacts, experiences, studentProjects, nasaResearch });

})();
