/* Build only the selected story. Image dimensions reserve space before loading.
   Public case studies. File names are relative to assets/stories/<project>/.
   A chapter with more than one figure gets a simple image switcher. A figure
   can also point to a file from the shared research or experience record. */
(() => {
  const { experiences, nasaResearch } = window.PORTFOLIO;
  const { publication, poster } = nasaResearch;
  const carrierList = experiences.find(item => item.story === "dental-websmart").cover[0];

  window.PROJECT_STORIES = {
    "2048": () => ({
      context: "Everyday Futures · TANG Future World Sprint",
      title: "Welcome to 2048",
      lead: "Someone born in 2026 will be 22 in 2048. By then, they could be serving aboard a ship we’re designing today.",
      challenge: "How do we design for that sailor when our idea of a normal day comes from 2026?",
      caption: "Meet Veronica, a seventh grader in 2048. I designed and built Team Surge’s interactive app so visitors could explore her world.",
      role: "Team Drift lead, graphics and UX/UI development",
      team: "TANG Lab · Three sprint teams",
      timeline: "Sprint · August 3–6, 2026",
      outputs: "Interactive app for Team Surge. Graphic novel in development for Team Drift.",
      chapters: [
        {
          label: "Sprint methodology · Team Drift",
          title: "Would you still go to the game?",
          body: [
            "I led Team Drift during a four-day sprint at the TANG Lab in Columbia, Maryland. We started by imagining six generations living in 2048. Each team then paired two of twelve areas of daily life to build a world.",
            "We paired mobility with sports, entertainment and culture. Imagine putting on a pair of glasses to watch your kid’s game from the sidelines without leaving home. Would your kid say you were there? We built Drifting Together around a family facing choices like that."
          ],
          figures: [
            { label: "In the lab", file: "workshop.webp", width: 1592, height: 1031, alt: "Participants discussing sketches and arranging references on the wall during the TANG sprint.", caption: "Inside the TANG Lab during the sprint, photographed for First Signal." },
            { label: "Sprint framework", file: "framework.webp", width: 1780, height: 1152, alt: "Six generations from Gen X to Gen Gamma and the twelve areas of daily life the teams could pair.", caption: "First Signal lays out the six generations and the twelve starting points for building a world." }
          ]
        },
        {
          label: "Graphic development · Team Surge",
          title: "Five sketches on the wall",
          body: [
            "I led graphic development for the project and took on the UX/UI for Team Surge’s app. The team had paired health care with logistics. They sketched five people for 2048 of Separation, a world where your income shapes which foods, treatments and services reach your door.",
            "I wanted visitors to recognize Veronica even when her portrait shrank to a dot on the map. Her pink hair and soccer jersey carry through from the introduction to her profile and the side-by-side comparisons."
          ],
          figures: [{
            file: "sketches.webp", width: 1190, height: 250,
            alt: "Team Surge’s early pencil sketches of Leo, Catherine, Veronica, Ken and Sophia, in that order.",
            caption: "Team Surge’s sketches in First Signal, paired with the portraits from the app.",
            portraits: [
              { label: "Leo", file: "leo.webp", width: 480, height: 480, alt: "Leo, a trucking company founder, in a blue polo." },
              { label: "Catherine", file: "catherine.webp", width: 480, height: 480, alt: "Catherine, a retired nurse and gardening teacher, holding flowers." },
              { label: "Veronica", file: "veronica.webp", width: 480, height: 480, alt: "Veronica with pink hair, a soccer ball and her number five jersey." },
              { label: "Ken", file: "ken.webp", width: 480, height: 480, alt: "Ken, a Marine and a single father, carrying his son." },
              { label: "Sophia", file: "sophia.webp", width: 480, height: 480, alt: "Sophia, a paramedic in rural Wyoming, with dark hair and a green sweater." }
            ]
          }]
        },
        {
          label: "Interactive app · Team Surge",
          title: "A gardening class connects two lives",
          wide: true,
          body: [
            "Veronica is 12. Catherine is 75. Follow the line between them on the map and you’ll find the online gardening class Catherine teaches. Veronica learns to grow her own food. Catherine gets to know people outside her neighborhood.",
            "I put the story beside the map on desktop and below it on the vertical kiosk. Visitors can compare the pair, ask them questions or build a day of their own through six choices, starting with where they’d like to wake up."
          ],
          action: "Try the interactive app",
          figures: [
            {
              label: "World map", file: "garden.webp", width: 1500, height: 945,
              alt: "The desktop map highlights the connection between Veronica and Catherine, with their online class explained on the right.",
              companion: { file: "garden-kiosk.webp", width: 1080, height: 1920, alt: "The portrait kiosk keeps Veronica and Catherine above the details of their gardening class." },
              caption: "Selecting the gardening class brings its two participants forward on the map."
            },
            {
              label: "Compare people", file: "compare.webp", width: 1500, height: 945,
              alt: "A side-by-side view of Veronica and Catherine comparing income, education, home, care and community.",
              companion: { file: "compare-kiosk.webp", width: 1080, height: 1920, alt: "Veronica and Catherine’s side-by-side comparison on the portrait kiosk." },
              caption: "Compare how Veronica’s family tracks her health with the technology Catherine uses to live independently."
            },
            {
              label: "Your day", file: "your-day.webp", width: 1500, height: 945,
              alt: "The first choice in Create Your Day asks where the visitor would like to wake up and shows six spaces for their answers.",
              companion: { file: "your-day-kiosk.webp", width: 1080, height: 1920, alt: "On the kiosk, the first question sits above the six choices that will make up a visitor’s day." },
              caption: "The visitor’s day takes shape one choice at a time. Each answer leads back to a person or an idea on the map."
            }
          ]
        },
        {
          label: "A workshop prompt · Team Wake",
          title: "Who can afford an afternoon off the record?",
          body: [
            "In Team Wake’s magazine, New DAi 2048, guests pay to spend four hours at an estate where their devices stop recording. They read, peel apples and play cards.",
            "That’s the kind of detail a facilitator can bring into the next Navy workshop. If a sailor grew up in a world where privacy cost extra, what would they expect the Navy to record about them on duty? What about off duty?"
          ],
          figures: [
            { file: "afternoon.webp", width: 1800, height: 1174, alt: "An illustrated magazine article showing guests reading and sitting by the water away from recording devices.", caption: "“The New Status Symbol: An Unrecorded Afternoon” from New DAi 2048, pages 40–41." }
          ],
          publications: [
            { title: "Future World Sprint Primer", file: "primer.webp", width: 380, height: 492, document: "future-world-sprint-primer", detail: "The original brief", size: "789 KB" },
            { title: "First Signal", file: "first-signal.webp", width: 380, height: 492, document: "first-signal", detail: "A first look at all three worlds", size: "1.9 MB" },
            { title: "New DAi 2048", file: "new-dai.webp", width: 380, height: 489, document: "new-dai-2048-magazine", detail: "Team Wake’s magazine", size: "70.6 MB" }
          ]
        }
      ],
      closing: {
        // After publication, add action: "Read the graphic novel" and href with the public URL.
        label: "Graphic novel in development · Team Drift",
        title: "Drifting Together",
        body: [
          "I’m now leading development of the full graphic novel that grew out of Team Drift’s sprint. We’re following one family through a day in 2048, when they can spend time together from hundreds of miles apart.",
          "I keep coming back to that parent on the sidelines. When does it still matter to make the trip? We’ll publish the finished novel on the Welcome to 2048 site."
        ],
        figures: [
          { file: "drift.webp", width: 1776, height: 1150, alt: "The Team Drift spread from First Signal shows family sketches, workshop notes and ideas about transportation and telepresence.", caption: "Team Drift’s original sketches and workshop notes in First Signal, where we introduced the family." }
        ]
      },
      credit: "I led Team Drift during the sprint and am leading its graphic novel. I also led graphic development and designed and built the app for Team Surge. Team Wake developed the world behind New DAi 2048. The sprint photographs, sketches and publications come from the TANG Future World Sprint."
    }),

    zebra: () => ({
      context: "Zebra Technologies · Purdue UX Experience Studio",
      title: "Is there an EKG machine I can use?",
      lead: "Some nurses held on to equipment between patients. When you’ve spent part of a shift hunting for a machine, it’s hard to give it up. Then the next nurse is the one searching.",
      challenge: "How could we help hospital staff find a working, available device without giving nurses another tracking task during patient care?",
      caption: "Three moments on a Zebra handheld. Find a device, check the floor and report damage.",
      role: "UX design lead",
      team: "8 Purdue designers",
      timeline: "Fall 2022 · 16 weeks",
      outputs: "Handheld prototype, journey map and design documentation",
      chapters: [
        {
          label: "Methodology",
          title: "What counts as available?",
          body: [
            "I interviewed an emergency room nurse practitioner, and our team sketched possible solutions with nursing students. We kept coming back to what a nurse would need to know before leaving a patient’s room.",
            "I mapped emergency equipment first. A machine could be right down the hall and still be in use, getting cleaned, due for calibration or waiting on a repair."
          ],
          figures: [
            { label: "Fieldwork", file: "co-design.webp", width: 994, height: 524, alt: "My remote interview with an ER nurse practitioner and a nursing student sketching at a table.", caption: "On the left, my interview with an ER nurse practitioner. On the right, a nursing student working through a possible solution." },
            { label: "Equipment inventory", file: "emergency-equipment.webp", width: 1098, height: 510, alt: "An emergency cart and a map of equipment, users, frustrations and use cases.", caption: "I cataloged the tools a team might need in an emergency, who uses them and what gets in the way." }
          ]
        },
        {
          label: "Journey mapping",
          title: "Getting a machine back into circulation",
          wide: true,
          body: [
            "I mapped more than 14 steps across four stages, from identifying a patient’s need to finding equipment, treating the patient and returning the device. The last step for one nurse determined what the next nurse could find. That’s why reporting a broken machine belonged in the same experience as searching for one."
          ],
          figures: [
            { file: "journey.webp", width: 1986, height: 870, alt: "Four stages of a nurse’s equipment search with decisions, unsuccessful searches and the path back to circulation.", caption: "My journey map follows a nurse through a shift. The branches in the middle show the different paths a search could take." }
          ]
        },
        {
          label: "Design and prototyping",
          title: "Ruling out two floors in one glance",
          body: [
            "In my first sketch, floors three and four were marked unavailable. A nurse could rule out both before leaving the room. Our team built that idea into a mid-fidelity tracking prototype for a Zebra mobile computer.",
            "Nurses could search by category, see the machine on a floor map and message the nurse associated with it. Reporting damage still meant extra work. Scanning the barcode let a nurse identify the machine without typing in its details."
          ],
          figures: [
            { label: "Floor sketch", file: "sketch.webp", width: 560, height: 490, alt: "My handwritten EKG search shows available machines on floors one and two and none on three or four.", caption: "My first pass at answering the question a nurse had before setting off down the hall." },
            { label: "Equipment search", file: "search.webp", width: 358, height: 686, alt: "A handheld screen showing equipment categories including EKGs, IV pumps and wheelchairs.", caption: "The prototype grouped equipment into familiar categories so nurses could start a search without typing." }
          ]
        }
      ],
      closing: {
        label: "Handoff and value",
        title: "What we left with Zebra",
        body: [
          "We gave Zebra the prototype and the journey map, along with a transition document linking the research and working files. A separate design document explained the decisions behind each screen. The next team could trace a feature all the way back to a problem nurses described.",
          "As a lead, I had to learn when to stop polishing. A rough sketch that the team could question together was often the most useful thing I could bring to a meeting."
        ]
      },
      credit: "I worked with Brooke Miller, Caroline Risewick, Kelley McTyer, Olivia Le, Sophie Regele, Thomas Weese and Ruoshui Zhang in Purdue’s UX Experience Studio."
    }),

    conga: () => ({
      context: "Conga · Product design internship",
      title: "A deadline in the subject line",
      lead: "The change I wanted to test most was only eight characters long. “Due 7/31” put the deadline where someone scanning a crowded inbox on their phone could actually see it.",
      challenge: "Conga gave me an open brief to explore electronic signatures. Where did people get stuck between sending a document and signing it, and what would I change first?",
      caption: "The original request is on the left. In my version, the date comes before the sender’s name.",
      role: "UX design intern",
      team: "UX mentor and product owner",
      timeline: "Summer 2022",
      outputs: "Journey map, personas, mobile email concept and design system assets",
      chapters: [
        {
          label: "Methodology",
          title: "Two people, six stages and 22 steps",
          wide: true,
          body: [
            "With no required deliverable, I started by trying Conga Sign as the sender and then as the signer. I drew every new screen, decision and action so I could see exactly where the work changed hands.",
            "With the product owner, I narrowed the people involved to four roles. I built personas for a sales rep, a signer, a legal operations specialist and a Salesforce administrator."
          ],
          figures: [
            { file: "flow.webp", width: 1642, height: 292, alt: "The complete Conga Sign task flow across six stages, with branches for decisions, screens and actions.", caption: "I used diamonds for decisions, squares for screens and circles for actions. A single transaction took 22 steps to map." }
          ]
        },
        {
          label: "Content audit",
          title: "What did the sender actually have to do?",
          body: [
            "The sales rep only needed to add a document and a recipient. The page gave optional transaction details so much space that it was hard to tell when you were done. Pressing Back could take you all the way home.",
            "I annotated the desktop and mobile screens, then compared four competing products. Looking at the order of steps across products made me curious about what the signer saw first."
          ],
          figures: [
            { label: "Original form", file: "create.webp", width: 1088, height: 704, alt: "Desktop form to create a transaction with document and recipient controls above optional details.", caption: "On this screen, everything below the document and recipient could wait." },
            { label: "Personas", file: "personas.webp", width: 1617, height: 606, alt: "Salesforce administrator profile with core needs, frustrations and work habits beside the other three personas.", caption: "I checked the role descriptions against conversations with people at Conga. Each persona gave me a different reason to question a screen." },
            { label: "Competitors", file: "compare.webp", width: 1120, height: 718, alt: "DocuSign, SignNow and Conga Sign mobile dashboards side by side.", caption: "A sample from my comparison. I looked at which action each dashboard made easiest to find." }
          ]
        },
        {
          label: "Design exploration",
          title: "The signer starts in an inbox",
          body: [
            "Of the four people I’d mapped, the signer was the one most likely to be on a phone. I’d spent a lot of time looking at what happened inside Conga Sign. This person might decide whether to act before the product ever opened.",
            "I sketched the signing sequence on a whiteboard and redesigned the request in Figma. My internship ended before usability testing. I’d give someone an inbox full of requests and ask them to find the one due today."
          ],
          figures: [
            { file: "whiteboard.webp", width: 1074, height: 606, alt: "Photographs of whiteboard sketches exploring screens and actions for signing on a phone.", caption: "Working through the mobile sequence on a whiteboard helped me decide where the deadline belonged." }
          ]
        }
      ],
      closing: {
        label: "Outputs and value",
        title: "Which components could we use?",
        body: [
          "Alongside the Sign exploration, I created more than 200 components and 1,200 icons for Conga’s design system.",
          "I also compared our Figma library with Storybook, where developers could see the components in code. I documented which variants were missing or out of date so the team could tell what was ready to use."
        ],
        figures: [
          { label: "Inventory", file: "inventory.webp", width: 1112, height: 377, alt: "Figma component variants compared with the corresponding examples in Storybook.", caption: "One comparison from my inventory. The rows made it easy to spot which variants existed in only one tool." },
          { label: "Icon library", file: "icons.webp", width: 1096, height: 632, alt: "Icon families in Figma organized by size and style.", caption: "A selection of the 1,200+ icons I created for the design system." }
        ]
      },
      credit: "Vincent Plummer was my UX mentor. Amy Reams was the Conga Sign product owner."
    }),

    "dental-websmart": () => ({
      context: "Dental WebSmart · Purdue UX Experience Studio",
      title: "Getting paid while the office is closed",
      lead: "“Paid whether you’re in the office or not.” That’s how one practice manager described the appeal of electronic funds transfer. Getting the first payment meant figuring out a different application for every insurer.",
      challenge: "How could a dental office set up electronic payments for the first time and keep track of unfinished applications across insurance websites?",
      cover: [{ file: "welcome.webp", width: 832, height: 620, alt: "Welcome page listing a W-9, a voided check or bank letter and proof of identity before enrollment." }],
      caption: "We moved the paperwork checklist to the very beginning, before a manager could get halfway through a form.",
      role: "UX designer",
      team: "9 Purdue designers",
      timeline: "Spring 2021",
      outputs: "Clickable web prototype and a record of our design decisions",
      chapters: [
        {
          label: "Methodology",
          title: "“I love EFTs” and “EFT setup is tedious”",
          body: [
            "We heard both sentiments in interviews with four dental practice managers. Dental WebSmart wanted to cut payment turnaround from 30–90 days to 2–7 days through electronic funds transfer (EFT). Our job was to help practices get through enrollment.",
            "We mapped the existing portal and annotated its screens in Miro. The dashboard gave space to charts and invoices, while the details a manager needed for one insurer were split across the Carriers and Applications tabs."
          ],
          figures: [
            { label: "Content audit", file: "audit.webp", width: 911, height: 586, alt: "The old dashboard annotated with notes about who needed the graphs, invoices and provider data.", caption: "Our audit separated the information the sponsor used to run the service from the information a practice needed to enroll." },
            { label: "Site map", file: "site-map.webp", width: 1144, height: 501, alt: "Map of the original portal showing links among carriers, applications, providers and account information.", caption: "Following the links showed us how often someone would have to switch pages to finish one task." }
          ]
        },
        {
          label: "Onboarding",
          title: "Getting the paperwork ready once",
          body: [
            "We walked through the process as Elsa, our office manager persona. Before she started, she could see which documents to gather. A small question mark explained why the service needed something as personal as her driver’s license.",
            "Elsa could enter the practice information once and upload the documents. When an insurer required its own website, a pullout panel kept the practice details ready to copy and the files ready to download."
          ],
          figures: [
            { label: "Upload", file: "upload.webp", width: 1106, height: 1088, alt: "Annotated upload screen showing how to add, review and remove documents.", caption: "We designed one place to gather the paperwork several insurers might request." },
            { label: "Quick access", file: "quick-access.webp", width: 909, height: 1016, alt: "Slide-out panel with copy buttons for practice information and links to saved documents.", caption: "The panel kept frequently requested details close by while Elsa worked through an outside application." }
          ]
        },
        {
          label: "Prototype and testing",
          title: "What did I finish last time?",
          body: [
            "We merged each carrier’s contact details, application link and notes. Because enrollment happened on other sites, the manager marked each application’s status by hand.",
            "We tested the clickable prototype with Purdue students and a dental insurance coordinator, then walked through it with our sponsor. One task was to upload a W-9. We also found places where an icon needed words. Three gray dots became “Not Started.”"
          ],
          figures: [
            { label: "Redesign", ...carrierList, caption: "A manager could check the status of every carrier before picking up an application again." },
            { label: "Original", file: "previous-carriers.webp", width: 1084, height: 826, alt: "The earlier carrier table with filters and small action icons.", caption: "The original list left application progress on a separate page." },
            { label: "Details", file: "carrier-detail.webp", width: 912, height: 808, alt: "Combined page for carrier contacts, notes, documents and enrollment progress.", caption: "We put the carrier’s phone number, the application and the manager’s notes in one place." },
            { label: "Testing", file: "usability.webp", width: 770, height: 624, alt: "Upload task and the change from three gray circles to the text Not Started.", caption: "An example of a test task and the status label we revised after testing." }
          ]
        }
      ],
      closing: {
        label: "Outputs and value",
        title: "What if I manage several offices?",
        body: [
          "We handed Dental WebSmart a mid-fidelity prototype and the reasoning behind the changes. A first-time manager could prepare once, work through carriers over several visits and see where to resume.",
          "This was my first industry project. We’d assumed one manager meant one practice. During testing someone asked about managing several offices from a single account. That question would change everything from the first sign-in to which bank documents appear in the panel."
        ]
      },
      credit: "I worked with Richie Arkanoff, Evan Burr, Janna Johns, Robert Porter, Aidan Sabatino, Alex Schrankel, Qimei Fu and Ryoma Okano. Chris Haines was our project sponsor."
    }),

    nasa: () => ({
      context: "NASA-funded research · Purdue RETH Institute",
      title: "When Mission Control can’t answer right away",
      lead: "One participant recalled seeing about twenty red and yellow lights during an ammonia alarm on the International Space Station. The team on the ground was already looking into it. But was the alarm real?",
      challenge: "On the way to Mars, a crew might have to act before a reply reaches them. What would they need to see to make that call themselves?",
      caption: "We used experiences from the space station to imagine how a crew might work on Mars.",
      role: "Undergraduate researcher",
      team: "Purdue RETH Institute",
      timeline: "2021 to 2024",
      outputs: "Interview analysis, habitat display concepts, a paper and a poster",
      chapters: [
        {
          label: "Methodology",
          title: "Reconstructing a moment on shift",
          body: [
            "We began with research on how people adapt when a system behaves unexpectedly. Then we asked astronauts, flight controllers and engineers to walk us through specific incidents on the International Space Station.",
            "In semi-structured interviews, we used cognitive task analysis to draw out the judgments behind each action. Which display did you look at first? What told you something was off? When did you bring someone else in?",
            "I started by shadowing the lead interviewer and asking follow-up questions. Across the study, our team interviewed 23 experts and collected more than 45 hours of material."
          ],
          figures: [
            { file: "interview.webp", width: 714, height: 561, alt: "A remote interview from the study with the other participants blurred.", caption: "Talking with an astronaut about their experience on the space station." }
          ]
        },
        {
          label: "Interview analysis",
          title: "“There’s too much to watch.”",
          wide: true,
          body: [
            "A former capsule communicator, the person who speaks to the crew from the ground, described using quiet moments to check displays. If a colleague called out a problem, they wanted to know what had just changed.",
            "I coded the same passage for monitoring, anticipation and managing attention. All three were happening before an alarm sounded. That gave us a reason to design for the quiet part of a shift, too."
          ],
          figures: [
            { file: "coding.webp", width: 1639, height: 532, alt: "A highlighted interview excerpt connected to codes for anticipating, monitoring, communication and managing attention.", caption: "One example from my transcript analysis. We compared coded moments across interviews to find patterns in how teams stayed aware." }
          ]
        }
      ],
      closing: {
        label: "Outputs and value",
        title: "What should stay in view?",
        body: [
          "One controller kept plots for a very unlikely failure front and center. Another described using limit lines to judge how close a reading was to trouble. I helped turn accounts like these into scenarios and display concepts for a Mars habitat.",
          "Our SpaceCHI paper explores how to use those adaptations to generate design ideas. I later presented the interview findings at Purdue, where our poster received a first-place Academic Unit Award."
        ],
        figures: [
          { label: "Research poster", file: "resilience.jpg", width: 1314, height: 1700, alt: "Purdue research poster on how NASA flight controllers build resilience in ISS operations.", caption: "The 2023 poster brings together the experiences of people on the ground and in orbit." },
          { label: "Workshop paper", src: nasaResearch.paperPreview, width: 850, height: 1100, alt: "First page of the paper on adaptive performance in extraterrestrial habitats.", caption: "Our SpaceCHI 2022 workshop paper outlines how real adjustments and workarounds can inform future interfaces." }
        ]
      },
      resources: [
        { href: poster.href, label: "ISS resilience poster", info: "2023" },
        { href: publication.href, label: "SpaceCHI workshop paper", info: "2022" }
      ],
      credit: "I worked with Paul Parsons and Zixu Zhang at Purdue University. NASA supported our work through Purdue’s RETH Institute."
    }),

    tesla: () => ({
      context: "Purdue UX capstone · Tesla Model Y",
      title: "What will the car do next?",
      lead: "Your navigation says to turn right. The intersection gets closer, but the car keeps going straight. At what point would you realize it was going to miss the turn?",
      challenge: "For my independent capstone at Purdue, I wanted to find out whether seeing the Model Y’s next move could change a driver’s sense of safety and trust in automation.",
      caption: "The view from the back seat during one of my ride-alongs.",
      role: "UX researcher and designer",
      team: "Independent capstone",
      timeline: "Spring 2024",
      outputs: "Three concept cards, driver survey and design recommendations",
      chapters: [
        {
          label: "Methodology",
          title: "Two hours in the car",
          body: [
            "On two ride-alongs I watched drivers interact with the car and asked about moments that surprised them. Then I took a test drive myself. Missed turns and unexpected braking made me wonder where the driver’s expectations first diverged from the car’s plan.",
            "I reviewed research, spoke with two industry experts and compared six automated systems, from Ford’s BlueCruise to a Boeing 737 autopilot. I narrowed my sketches to three ideas to put in front of drivers."
          ],
          figures: [
            { file: "first-sketch.webp", width: 1006, height: 1526, alt: "Pencil sketch of the road, steering wheel and a car ahead.", caption: "My early sketch of the driver’s view. I wanted to show what would happen a few seconds farther down the road." }
          ]
        },
        {
          label: "Concept testing",
          title: "Would the car give someone changing a tire enough room?",
          body: [
            "In one scenario, a person is changing a tire on the shoulder. A blue line on the windshield bends away from them, showing the car’s intended path. The other concepts limited where automation could be turned on or used exterior lights to tell other road users when it was active.",
            "After a think-aloud pilot, I revised the scenarios and survey. Seventeen Tesla drivers with automation experience rated their current experience and each concept."
          ],
          figures: [
            { label: "Path", file: "path.webp", width: 1247, height: 1342, alt: "Concept card showing a blue path bending around a person changing a tire beside a stopped vehicle.", caption: "The head-up display showed the intended path in the driver’s line of sight." },
            { label: "Zones", file: "zones.webp", width: 1247, height: 1342, alt: "Concept map with roads approved for automation shown in blue.", caption: "Activation zones would limit automation to specific roads." },
            { label: "Lights", file: "lights.webp", width: 1247, height: 1342, alt: "Front and rear drawings of a vehicle with blue signal lights.", caption: "An exterior signal would tell nearby drivers and pedestrians when automation was active." }
          ]
        },
        {
          label: "Survey results",
          title: "Drivers rated the path highest",
          body: [
            "The path concept averaged 8.09 points higher for perceived safety and 8.58 points higher for trust than the drivers’ current experience. Those differences weren’t statistically significant.",
            "The drivers were responding to sketches. The ratings helped me choose what to prototype next. They couldn’t tell me whether anyone would actually drive more safely."
          ],
          table: {
            caption: "Average driver ratings out of 100",
            headings: ["Experience", "Perceived safety", "Trust"],
            rows: [
              ["Current experience", "69.36", "66.91"],
              ["Windshield path", "77.45", "75.49"],
              ["Activation zones", "68.63", "67.65"],
              ["Exterior lights", "71.57", "72.54"]
            ],
            note: "17 drivers · Design documentation, page 24"
          }
        }
      ],
      closing: {
        label: "Recommendations and value",
        title: "Back to that missed turn",
        body: [
          "I recommended first studying the moments when a driver and the car expect different things. For the next prototype, I’d put the path on the windshield and test whether drivers notice a missed turn earlier. If the line goes straight while navigation says right, when do they intervene?",
          "Longer term, I recommended exploring a shared signal for automation. A pedestrian crossing the street shouldn’t have to recognize the make of a car to understand what its lights mean."
        ],
        figures: [
          { file: "recommendation.webp", width: 2048, height: 1360, alt: "Final recommendation showing a projected blue curve on the road and the reasoning behind the design.", caption: "My near-term recommendation for the Model Y, drawn from the three concepts drivers reviewed." }
        ]
      },
      resources: [
        { file: "presentation.pdf", label: "Capstone slides", info: "43 pages" },
        { file: "design-documentation.pdf", label: "Design documentation", info: "44 pages" }
      ]
    })
  };
})();
