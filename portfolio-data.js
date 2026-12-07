/* Portfolio content. Update research href and pdfUrl fields as files become available. */
(() => {
const SITE_CONFIG = {
  contactEmail: "jackson.murray@jhuapl.edu",
  photographyUrl: "https://incandescent-valkyrie-5f6126.netlify.app",
  introStorageKey: "jm-lab-intro-seen-v7",
  professionalHeadshot: "assets/professional-headshot.jpg",
  soundEnabledKey: "jm-lab-sound-enabled-v7",
  musicProgressKey: "jm-lab-home-music-progress",
  homeMusicFile: "assets/audio/dig-dis.mp3",
  callSoundFile: "assets/audio/iphone-call.mp3",
  talkingSoundFile: "assets/audio/jackson-talking.mp3"
};

const artifacts = [
  { id: "P01", title: "Future Mars Habitat Research", experience: "E07", x: 95, y: 250, w: 320, h: 225, asset: "P01_ISS_Operations_Research.png" },
  { id: "P02", title: "XR Mission Control + AI", experience: "E08", x: 200, y: 25, w: 200, h: 215, asset: "P02_Deep_Space_Mission_Design.png" },
  { id: "P03", title: "Watch Floor Experience", experience: "E06", x: 420, y: 55, w: 535, h: 310, asset: "P03_Watch_Floor_Experience.png" },
  { id: "P04", title: "Nuclear Reactor Control Room", experience: "E06", x: 1060, y: 655, w: 265, h: 205, asset: "P04_Reactor_Control_Room.png" },
  { id: "P05", title: "Cockpit Experience", experience: "E05", x: 975, y: 25, w: 295, h: 360, asset: "P05_Cockpit_Experience.png" },
  { id: "P06", title: "Maintenance Documentation", experience: "E04", x: 65, y: 685, w: 410, h: 280, asset: "P06_Maintenance_Documentation.png" },
  { id: "P07", title: "Welcome to 2048", experience: "E03", x: 1295, y: 195, w: 180, h: 305, asset: "P07_Welcome_to_2048.png" },
  { id: "P08", title: "AI Process Optimization", experience: "E02", x: 325, y: 495, w: 125, h: 155, asset: "P08_AI_Process_Optimization.png" },
  { id: "P09", title: "Sustainable AI", experience: "E08", x: 1355, y: 640, w: 181, h: 260, asset: "P09_Sustainable_AI.png" },
  { id: "P10", title: "Autonomous Vehicle Trust", experience: "E08", x: 385, y: 375, w: 190, h: 115, asset: "P10_Autonomous_Vehicle_Trust.png" },
  { id: "P11", title: "Mission Planning", experience: "E01", x: 455, y: 690, w: 555, h: 265, asset: "P11_Mission_Planning.png" },
  { id: "P12", title: "AI Misinformation", experience: "E08", x: 1395, y: 500, w: 115, h: 125, asset: "P12_AI_Misinformation.png" }
];

const experiences = [
  {
    id: "E01", number: "01", organization: "U.S. Navy", orgLogo: "assets/orgs/navy.png", kicker: "Design Strategist · Current Practice", year: "2026",
    title: "Supporting Mission Planning",
    challenge: "Mapped planning workflows and partnered with developers in weekly usability reviews to align fleet software with operators’ needs and mental models.",
    role: "Design Strategist", domain: "Mission Systems", collaboration: "Multidisciplinary team", timeframe: "Project overview",
    methods: ["Field Research", "Systems Mapping", "Prototyping", "Decision Support"],
    artifactIds: ["P11"], preview: "P11_Mission_Planning.png"
  },
  {
    id: "E02", number: "02", organization: "U.S. Navy", orgLogo: "assets/orgs/navy.png", kicker: "Design Strategist · Current Practice", year: "2026",
    title: "AI Process Optimization",
    challenge: "Translated officer interviews into workflows and user needs, then partnered with developers on AI assisted querying and visualization across siloed data.",
    role: "Design Strategist", domain: "Process + AI", collaboration: "Cross-functional", timeframe: "Project overview",
    methods: ["Workflow Research", "System Modeling", "AI Concepting", "Service Design"],
    artifactIds: ["P08"], preview: "P08_AI_Process_Optimization.png"
  },
  {
    id: "E03", number: "03", organization: "U.S. Navy", orgLogo: "assets/orgs/navy.png", kicker: "Design Strategist · Futures", year: "2026",
    title: "Future World Sprint: Welcome to 2048",
    challenge: "Using futures methods to make distant changes in mobility, culture, sports, and entertainment concrete enough to shape decisions today.",
    role: "Sprint Lead", domain: "Futures", collaboration: "Design + technical teams", timeframe: "Project overview",
    methods: ["Futures", "Scenario Design", "Facilitation", "Artifact Prototyping"],
    artifactIds: ["P07"], preview: "P07_Welcome_to_2048.png"
  },
  {
    id: "E04", number: "04", organization: "U.S. Navy", orgLogo: "assets/orgs/navy.png", kicker: "Design Strategist · Current Practice", year: "2025–2026",
    title: "Reducing Maintenance Delays",
    challenge: "Led design for maintenance modernization, mapping the process and creating transition materials to align stakeholders and guide implementation.",
    role: "Design Strategist", domain: "Maintenance", collaboration: "Operators + engineers", timeframe: "Project overview",
    methods: ["Contextual Inquiry", "Process Mapping", "Prototyping", "Service Design"],
    artifactIds: ["P06"], preview: "P06_Maintenance_Documentation.png"
  },
  {
    id: "E05", number: "05", organization: "U.S. Navy", orgLogo: "assets/orgs/navy.png", kicker: "Design Strategist · Human Systems", year: "2025",
    title: "Enhancing the Cockpit Experience",
    challenge: "Led cockpit design activities with pilots and engineers, turning operator needs into concepts for a complex control environment.",
    role: "Design Strategist", domain: "Aviation", collaboration: "Engineering + operators", timeframe: "Project overview",
    methods: ["Human Factors", "Interface Research", "Concept Testing", "Systems Design"],
    artifactIds: ["P05"], preview: "P05_Cockpit_Experience.png"
  },
  {
    id: "E06", number: "06", organization: "U.S. Navy", orgLogo: "assets/orgs/navy.png", kicker: "Design Strategist · Control Environments", year: "2024–2025",
    title: "Designing Future Control Rooms",
    challenge: "Brought operator research, resilience framing, storyboards, and concept cards into design sprints for future watch floors and control rooms.",
    role: "Design Strategist", domain: "Control Rooms", collaboration: "Operators + technical SMEs", timeframe: "Project overview",
    methods: ["Observation", "Interviewing", "Environment Mapping", "Experience Concepting"],
    artifactIds: ["P03", "P04"], preview: "P03_Watch_Floor_Experience.png"
  },
  {
    id: "E07", number: "07", organization: "NASA", orgLogo: "assets/orgs/nasa.png", kicker: "Undergraduate Researcher · NASA Funded", year: "2021 to 2024",
    title: "Imagining Futuristic Mars Habitats",
    challenge: "Exploring how astronauts can recognize and respond to anomalies when Mission Control cannot provide immediate support.",
    role: "Undergraduate Researcher / Designer", domain: "Space Habitats", collaboration: "Purdue RETH Institute", timeframe: "Three years of research",
    methods: ["Expert Interviews", "Qualitative Coding", "Scenario Design", "Interface Concepts"],
    artifactIds: ["P01"], preview: "P01_ISS_Operations_Research.png"
  },
  {
    id: "E08", number: "08", organization: "Purdue", orgLogo: "assets/orgs/purdue.png", kicker: "Sponsor + Mentor · Student Research", year: "2025 to 2026",
    title: "Purdue Student Projects",
    challenge: "Sponsored projects in mission control, sustainable AI, autonomous transit, and misinformation.",
    role: "Sponsor / Mentor", domain: "Emerging Technology", collaboration: "Purdue student research teams", timeframe: "Academic projects",
    methods: ["Research Framing", "Mentorship", "Critique", "Concept Development"],
    artifactIds: ["P02", "P09", "P10", "P12"], preview: "P02_Deep_Space_Mission_Design.png"
  }
];


// Disclosure applies to the sidebar, scene hotspots, and direct project routes.
experiences.forEach(experience => {
  experience.access = ["E03", "E07", "E08"].includes(experience.id) ? "public" :
    experience.organization === "U.S. Navy" ? "controlled" : "pending";
});
experiences.find(experience => experience.id === "E03").projectUrl = "https://jgmurr09.github.io/welcome-to-2048/";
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
    image: "assets/student-projects/nasa-mission-control-poster.jpeg",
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
    image: "assets/student-projects/ai-footprint-website.png",
    imageAlt: "Student environmental AI website with the title Every prompt has a price.",
    imageCaption: "STUDENT WEBSITE / DATA + STORYTELLING", frameClass: "",
    credit: "Purdue UX Experience Studio, Spring 2026: Simon An, Henry Chandler, Matthew Eustace, Keaton Hart, Eric Jon, Kellen McClain, and Terri Xie. Sponsor: Jackson Murray.",
    links: [
      { label: "Explore the website", href: "https://nubelander.github.io/CGT/" },
      { label: "View the estimator", href: "assets/student-projects/ai-footprint-estimator.png" },
      { label: "View the student poster", href: "assets/student-projects/ai-footprint-student-poster.pdf" }
    ],
    gallery: [{ image: "assets/student-projects/ai-footprint-estimator.png", alt: "Student prototype of a personal AI impact estimator with usage sliders and illustrative estimates.", caption: "STUDENT ESTIMATOR CONCEPT / ILLUSTRATIVE ESTIMATES" }]
  },
  {
    id: "autonomous-transit", artifactId: "P10", title: "Autonomous campus transit", category: "CAMPUS TRANSPORT / 2040", year: "SPRING 2025",
    problem: "Autonomous vehicles need to coexist safely with pedestrians, cyclists, and other campus road users.",
    deliverables: "A 2040 campus ecosystem map, vehicle prototype, design fiction vignette, and phased policy recommendations for autonomous transit.",
    image: "assets/student-projects/autonomous-transit-map.png",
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
    image: "assets/student-projects/misinformation-concept.png",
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
    "href": "assets/research/iss-resilience-poster-2023.pdf",
    "pdfUrl": "assets/research/iss-resilience-poster-2023.pdf",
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
    "href": "assets/nasa-research/adaptive-performance.pdf",
    "pdfUrl": "assets/nasa-research/adaptive-performance.pdf",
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

const nasaResearch = {
  studyLabel: "Team interview study",
  studySummary: "Our team studied how astronauts and ISS flight controllers use displays, maintain awareness, and adapt when anomalies occur.",
  metrics: [
    { value: "23", label: "expert participants" },
    { value: "45+", label: "hours of interview data" }
  ],
  contribution: "I interviewed experts, coded research data, and helped translate findings into anomaly scenarios and habitat interface concepts.",
  designExploration: "We used insights from ISS operations to explore future Mars displays and crew experiences.",
  themes: ["Resilience", "Awareness", "Robotics"],
  reflection: "This work shaped how I approach complex systems and strengthened my interest in deeper research.",
  publication: research.find(item => item.id === "R07"),
  paperPreview: "assets/nasa-research/adaptive-performance-preview.png"
};

window.PORTFOLIO = Object.freeze({ config: SITE_CONFIG, artifacts, experiences, research, studentProjects, nasaResearch });

})();
