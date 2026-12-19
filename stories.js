/* The first image(s) for each project live in portfolio-data.js so the lab and
   project page share the same preview. The remaining files are in assets/stories/<story>/.
   Replace any capture in place to keep the image order, captions and links. */
window.PROJECT_STORIES = {
  tesla: {
    context: "Purdue UX capstone · Spring 2024",
    title: "What will the car do next?",
    intro: [
      "The navigation says to turn right, but the car keeps going straight. What could have tipped you off before you reached the intersection?",
      "Across two ride-alongs and a test drive, I saw how unsettling a missed turn or unexpected braking could be. For my independent capstone at Purdue, I explored how the Tesla Model Y could show drivers what it was about to do."
    ],
    caption: "The view from the back seat during one of my ride-alongs.",
    heading: "A blue line on the windshield",
    body: [
      "I sketched 20 ideas and took three to drivers. One was a head-up display that would trace the car’s intended path on the windshield. If the blue line continued straight through the intersection, you’d see the missed turn coming.",
      "Seventeen Tesla drivers who had used automation rated the concepts. The path scored highest. Compared with their current experience, average ratings rose about eight points out of 100 for both trust and perceived safety.",
      "I recommended the display for further development. The differences weren’t statistically significant, and the drivers were rating sketches. I’d test whether they could actually spot a missed turn sooner."
    ],
    figures: [
      { file: "recommendation.webp", alt: "Concept drawing of a blue curve over the road ahead and a description of the head-up display.", caption: "My recommendation for the Model Y. The line changes as the car’s plan changes." },
      { file: "first-sketch.webp", alt: "Early pencil sketch of the road and a car from the driver’s seat.", caption: "An early pencil sketch of the view through the windshield." },
      { file: "path.webp", alt: "Survey concept card showing a path that steers clear of a person next to a stopped vehicle.", caption: "The concept drivers saw in the survey. Someone is changing a tire by the road." },
      { file: "zones.webp", alt: "Concept map with approved roads marked in blue.", caption: "A second concept would limit where a driver could turn automation on." },
      { file: "lights.webp", alt: "Front and back views of a car with blue signal lights.", caption: "The third concept gave other road users a way to tell when automation was active." }
    ],
    resources: [
      { file: "presentation.pdf", label: "Capstone slides", info: "43 pages" },
      { file: "design-documentation.pdf", label: "Design documentation", info: "44 pages" }
    ],
    next: "E10"
  },
  zebra: {
    context: "Zebra Technologies · Purdue UX design lead · Fall 2022",
    title: "Is there an EKG machine I can use?",
    intro: [
      "Some nurses held on to equipment between patients because they didn’t know when they’d find another one. That made the next nurse’s search even harder.",
      "I interviewed an emergency room nurse practitioner and mapped the trip from needing a piece of equipment to returning it. Even if you knew exactly where a machine was, it might be in use, out for repair or waiting to be cleaned."
    ],
    caption: "Our prototype on a Zebra handheld. Nurses could find equipment, check the floor map and flag a damaged device.",
    heading: "Checking the floor before making the trip",
    body: [
      "I sketched a list of floors and marked each one “available” or “unavailable.” In the example, a nurse looking for an EKG machine could rule out two floors without leaving the room.",
      "After sketching with nursing students, our team brought that idea into the prototype. The map paired each device with a location and a person to contact. A nurse who found a broken machine could scan its barcode to report it.",
      "At the end of our 16 weeks, we handed Zebra the prototype, the journey map and the reasoning behind the design."
    ],
    figures: [
      { file: "sketch.webp", alt: "Hand-drawn EKG machine search with floors one and two available and floors three and four unavailable.", caption: "My sketch of availability by floor." },
      { file: "journey.webp", alt: "Map of a nurse’s search, from identifying a patient need through treatment and equipment return.", caption: "I mapped more than 14 steps, including where the search could stall and how equipment got back into circulation." },
      { file: "emergency-equipment.webp", alt: "Equipment inventory grouped by what emergency teams need it for.", caption: "I started with emergency equipment because so many different tools can be needed at once." },
      { file: "search.webp", alt: "Zebra search by equipment category, including IV pumps, EKGs and wheelchairs.", caption: "Category shortcuts offered another way to find a device without typing its name." }
    ],
    credit: "I worked with Brooke Miller, Caroline Risewick, Kelley McTyer, Olivia Le, Sophie Regele, Thomas Weese and Ruoshui Zhang in Purdue’s UX Experience Studio.",
    next: "E11"
  },
  conga: {
    context: "Conga · UX design intern · Summer 2022",
    title: "A deadline in the subject line",
    intro: [
      "“Due 7/31” was one of the smallest changes I proposed during my summer at Conga. I wanted someone scanning their inbox to be able to spot an urgent signature request without opening the email.",
      "My internship was exploratory. I started with the person sending a document on a desktop and ended up designing for the person opening it on a phone."
    ],
    caption: "The original signing request on the left and my Conga Sign concept on the right.",
    heading: "How I got from 22 steps to one email",
    body: [
      "I mapped six stages and 22 steps in Conga Sign. The sender needed just a document and a recipient, but the screen made optional fields look important. Hitting Back could take you all the way home.",
      "The signer was the person most likely to be on a phone. Their first encounter with Conga Sign might be a single line of text in their inbox. I sketched the exchange and put the date ahead of the sender’s name.",
      "My internship ended before I could test the concept. I’d still like to hand someone a phone and see how quickly they can find the request that’s due today."
    ],
    figures: [
      { file: "whiteboard.webp", alt: "Photographs of whiteboard sketches for a mobile signing flow.", caption: "I worked through the mobile screens on a whiteboard before drawing the email in Figma." },
      { file: "flow.webp", alt: "Conga Sign journey diagram with linked stages for sending and signing a document.", caption: "The full journey showed where the work changed hands." },
      { file: "create.webp", alt: "Original desktop form for creating a Conga Sign transaction.", caption: "Only a document and a recipient were required to start a transaction." },
      { file: "icons.webp", alt: "Figma icon families with size and style variations.", caption: "A few of the 1,200+ icons I created for Conga’s design system." }
    ],
    credit: "Vincent Plummer was my UX mentor and Amy Reams was the product owner. I also worked on Conga’s design system, creating over 200 components and 1,200 icons and checking Figma against Storybook.",
    next: "E12"
  },
  "dental-websmart": {
    context: "Dental WebSmart · Purdue UX team · Spring 2021",
    title: "Getting paid while the office is closed",
    intro: [
      "“Paid whether you’re in the office or not.” That was the appeal of electronic funds transfer for a dental practice. Getting set up was another story.",
      "Our team interviewed four practice managers. Each insurer had its own application, often on a different website. On my first industry project at Purdue, we redesigned Dental WebSmart to help staff get ready once and keep track of every application."
    ],
    caption: "Our redesigned carrier list. An office manager could mark each application incomplete, in progress or complete.",
    heading: "Before the first form",
    body: [
      "It’s frustrating to get halfway through a form and learn you need a voided check. We moved the list of documents to the beginning and explained why the practice needed each one.",
      "Our clickable prototype let managers upload the paperwork in one place. They could go straight to an insurer’s application, record the status themselves and leave notes for the next time they signed in.",
      "We assumed each manager worked at a single practice. During testing, someone asked about managing several offices from one account. That’s where I’d start the next round."
    ],
    figures: [
      { file: "welcome.webp", alt: "The welcome screen lists a W-9, a voided check or bank letter and identity documents before the user starts.", caption: "The checklist we put at the front of onboarding." },
      { file: "previous-carriers.webp", alt: "Earlier carrier table with a filters panel and small action icons.", caption: "The earlier carrier list gave staff little indication of which applications still needed work." },
      { file: "upload.webp", alt: "Annotated design for uploading, reviewing and removing practice documents.", caption: "A practice could collect the documents it would need for multiple insurers." },
      { file: "carrier-detail.webp", alt: "Carrier page showing application status, contacts, notes and links to the practice documents.", caption: "We brought the application and carrier details together so staff could resume work in one place." }
    ],
    credit: "I worked with Richie Arkanoff, Evan Burr, Janna Johns, Robert Porter, Aidan Sabatino, Alex Schrankel, Qimei Fu and Ryoma Okano on the web prototype and design documentation.",
    next: "E09"
  }
};
