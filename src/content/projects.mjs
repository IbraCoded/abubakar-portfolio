/**
 * PROJECTS
 * --------
 * Each project below becomes a page at /work/<slug>/ and a card on the Work page.
 * The order of this list is the order projects appear on the site.
 * Set `featured: true` to show a project on the home page (the first four featured are used).
 *
 * Images are referenced as "<folder>/<name>", which points to
 *   public/images/projects/<folder>/<name>.webp      (large)
 *   public/images/projects/<folder>/<name>-sm.webp   (small, optional)
 * Use tools/optimize-images.mjs to create both from your original files.
 *
 * Optional `award` (e.g. "First runner-up") shows a badge on the project's card and lists it under Awards on the CV;
 * `awardDetail` names the competition there.
 *
 * Page content is a list of `blocks`. Available block types:
 *   { type: "text", heading, body: ["paragraph", ...], list: ["item", ...] }
 *   { type: "image", image: {src, alt, caption}, size: "full" | "wide" | "medium" | "narrow" }
 *   { type: "gallery", images: [{src, alt, caption}, ...], columns: 2 | 3 }
 *   { type: "split", heading, body: [...], list: [...], image: {...}, reverse: true|false }
 *   { type: "key", heading, items: ["Entrance", "Reception", ...] }   — numbered drawing legend
 *   { type: "parts", heading, items: [{ title, text }, ...] }          — numbered component list
 *   { type: "materials", heading, body: [...], swatches: [{src, label}], list: [...] }
 */

export const categories = {
  housing: "Housing",
  cultural: "Cultural & public",
  interior: "Interiors",
  competition: "Competitions",
  practice: "Professional practice",
  sketches: "Sketches",
};

/**
 * A single freehand sketch with one image. The image is public/images/projects/sketches/<image>.webp
 * (defaults to the slug). `year` and `text` are optional — add them when you have them.
 */
function sketch({ number, slug, title, subtitle, medium, alt, image = slug, year = "", text = "" }) {
  return {
    slug,
    number,
    title,
    subtitle,
    categories: ["sketches"],
    featured: false,
    year,
    location: "",
    summary: `${subtitle}: ${alt.charAt(0).toLowerCase()}${alt.slice(1)}.`,
    cover: { src: `sketches/${image}`, alt },
    hero: { src: `sketches/${image}`, alt },
    meta: [["Type", `Freehand sketch · ${subtitle.toLowerCase()}`], ["Medium", medium], ...(year ? [["Year", year]] : [])],
    blocks: text ? [{ type: "text", heading: "About this sketch", body: [text] }] : [],
  };
}

export const projects = [
  {
    slug: "mosalasi",
    number: "01",
    title: "Mọ́ṣáláṣí",
    plainTitle: "Mosalasi",
    subtitle: "House of Prayer",
    categories: ["cultural", "practice"],
    featured: false,
    year: "2025–2026",
    location: "Ilorin, Kwara State, Nigeria",
    summary:
      "The refurbishment of a neighbourhood mosque in Ilorin — replanned around proper prayer halls and ablution, and finished in textured render, green arches and a new minaret. Designed, drawn and seen through to completion.",
    cover: {
      src: "mosalasi/arched-facade",
      position: "50% 45%",
      alt: "The completed mosque: a two-storey block in pale textured render with tall green arched recesses, two dark doors and green-framed square panels above",
    },
    hero: {
      src: "mosalasi/minaret",
      alt: "The new minaret against a clear blue sky: a green textured drum and cap with a copper crescent-and-star finial, standing on a pale square shaft with a green cornice above the parapet",
    },
    meta: [
      ["Type", "Mosque refurbishment"],
      ["Context", "Professional practice — completed"],
      ["Location", "Ilorin, Kwara State, Nigeria"],
      ["Construction", "2025–2026"],
      ["Status", "Built"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "Mọ́ṣáláṣí — Yoruba for mosque — is the refurbishment of a small neighbourhood mosque in Ilorin. The building already stood and was already in use, but it had grown piecemeal: one lobby doing too many jobs, prayer spaces that were hard to tell apart, and only two bathrooms for everyone who came to pray.",
          "The brief was to keep what worked, give the building the dignity of a place of prayer, and make it work properly for men and women alike. I took it from measured drawings of the existing building, through the redesign, to the finished mosque.",
        ],
      },
      {
        type: "split",
        heading: "Where it started",
        body: [
          "The existing plan was simple: a lobby beside the stair, a male section and a female section, and a male and a female bathroom squeezed onto one side. Everything passed through the same lobby, and ablution — the washing that comes before every prayer — had nowhere of its own.",
          "The one thing worth holding onto was the mihrab, the curved niche on the qibla wall that shows the direction of prayer. The new plan is organised around keeping it.",
        ],
        image: {
          src: "mosalasi/existing-floor-plan",
          alt: "Existing floor plan drawing, sheet A104, showing a lobby with a stair, a male section with the curved mihrab niche, a female section, and male and female bathrooms",
          caption: "Existing floor plan · A104 · 1:75",
        },
      },
      {
        type: "split",
        heading: "Replanning around prayer",
        reverse: true,
        body: [
          "The redesign gives each part of the ritual its own place. The male prayer hall opens up to 48 m² in front of the mihrab, and the female prayer hall of 28 m² sits behind it, separated by a 1200 mm dwarf wall — divided, but within the same room and facing the same direction.",
          "The old bathrooms become male and female ablution areas, each with its own toilet. A new wing on the far side adds two lobbies, a further ablution room and rows of WC cubicles, so worshippers can wash and enter the halls without crossing each other’s paths. New windows run along both long walls for light and cross-ventilation.",
        ],
        image: {
          src: "mosalasi/proposed-floor-plan",
          alt: "Proposed floor plan drawing, sheet A105, with a 48 square metre male prayer section and 28 square metre female prayer section separated by a dwarf wall, male and female ablution areas with toilets, a new ablution wing with lobbies and WC cubicles, and the mihrab retained",
          caption: "Proposed floor plan · A105 · 1:75",
        },
      },
      {
        type: "text",
        heading: "On site",
        body: [
          "Construction went up the way most buildings in Ilorin do: sandcrete blockwork, timber formwork for the roof slab, and bamboo scaffolding lashed around the walls. The arched recesses were formed in the blockwork before render, and the minaret was built up in stages above the parapet.",
          "Once the shell was closed, the whole building was finished in a hand-applied textured render — the same finish on walls, minaret and recesses, so the old building and the new wing read as one.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "mosalasi/progress-photos-1", alt: "Progress photos: timber formwork for the roof slab over new blockwork walls, bamboo scaffolding around the arched front, and the white-rendered entrance taking shape", caption: "Progress — structure and first render" },
          { src: "mosalasi/progress-photos-2", alt: "Progress photos: the minaret rising inside bamboo scaffolding, the long elevation with its recessed panels, and the rendered side wall with arched window recesses", caption: "Progress — minaret and finishes" },
        ],
      },
      {
        type: "split",
        heading: "Arches, green and texture",
        body: [
          "The finished mosque speaks a simple language. Tall arched recesses frame the doors and windows, picked out in green against pale, textured walls; square recessed panels sit above them on the upper storey. Green is the colour most closely tied to Islam, and here it is used sparingly — in the recesses, the cornices and the copings — so that it reads as a frame rather than a coat of paint.",
          "Between the mosque and its neighbour, the new wing opens onto a narrow passage of steps and arched doorways that leads worshippers from the street to the ablution areas.",
        ],
        image: {
          src: "mosalasi/arched-facade",
          alt: "The completed mosque: tall green arched recesses around two dark doors, square green panels above, and steps leading to a further arched entrance in the new wing",
          caption: "The arched front",
        },
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "mosalasi/courtyard-passage", alt: "The passage beside the mosque, with arched recesses and doors on one side, green-painted ablution plinths on the other, and Abubakar standing on the paved floor", caption: "The passage to the ablution wing" },
          { src: "mosalasi/render-detail-doorway", alt: "Close-up of the textured render on a wall corner beside a green recess, with a figure leaning in a doorway out of focus beyond", caption: "Render and recess" },
        ],
      },
      {
        type: "text",
        heading: "A minaret for the street",
        body: [
          "The minaret is new. It rises from the parapet as a square shaft with a projecting green cornice, then a rounded green drum and cap, finished with a copper crescent and star. It is modest in height, but it marks the mosque from the surrounding rooftops and gives the building a clear identity on its street.",
          "Even the render carries meaning up close: on the minaret it is worked in swirling patterns, while on the walls it is dragged into long horizontal strokes, so the texture changes as you look up.",
        ],
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "mosalasi/textured-render",
          alt: "Close-up of the pale green textured render, dragged into long horizontal grooves",
          caption: "The textured render",
        },
      },
      {
        type: "text",
        heading: "Inside",
        body: [
          "Inside, the mood changes. The mihrab is lined in marble-effect tiles to dado height, with a single barred window at its head that lets light fall onto the place where the imam stands. Below, the floor is covered in a green prayer carpet woven with rows of arches — each one a place for a single worshipper, and an echo of the arches on the walls outside.",
          "A house of prayer should be calm, clear and easy to use, five times a day. That was the measure for every decision here.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "mosalasi/prayer-at-the-mihrab", alt: "A man kneeling in prayer at the mihrab, lined in marble-effect tiles beneath a barred window, seen from low across the green prayer carpet", caption: "Prayer at the mihrab" },
          { src: "mosalasi/prayer-carpet", alt: "The green prayer carpet, woven with rows of ornate arches, one for each worshipper", caption: "The prayer carpet" },
        ],
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "mosalasi/title-board",
          alt: "Presentation board titled Mọ́ṣáláṣí, House of Prayer, over a photograph of the minaret, with a white line drawing of the plan labelled Refurbishment, Ilorin",
          caption: "Presentation board",
        },
      },
    ],
  },

  {
    slug: "makarantar-ji",
    number: "02",
    title: "Makarantar Ji",
    subtitle: "A school for blind and sighted students",
    categories: ["cultural", "competition"],
    featured: true,
    award: "Second runner-up",
    awardDetail: "AMIGO Design Competition 2026 — Designing for Dignity, Independence & Inclusion",
    year: "2026",
    location: "Kaduna, Nigeria",
    summary:
      "An inclusive secondary school you can hear, touch and smell, for blind and sighted students together — second runner-up in the AMIGO Design Competition 2026.",
    cover: {
      src: "makarantar-ji/central-spine",
      alt: "Visualisation of the school’s central spine: a curving corridor under a long skylight, with a tactile guide path, a textured handrail on a curved earth wall and students walking together",
    },
    hero: {
      src: "makarantar-ji/entrance",
      video: "makarantar-ji/entrance-film",
      poster: "makarantar-ji/entrance-film-poster",
      alt: "Visualisation of the school entrance: a paved forecourt with a yellow tactile path leading to glazed doors between curved terracotta walls, a water feature by the door, and a student with a white cane walking with a friend",
    },
    meta: [
      ["Type", "Inclusive secondary school"],
      ["Award", "Second runner-up"],
      ["Context", "AMIGO Design Competition 2026 — Designing for Dignity, Independence & Inclusion"],
      ["Location", "Kaduna, Nigeria"],
      ["Year", "2026"],
      ["Role", "Designer and visualiser"],
      ["Site", "1.58 hectares"],
      ["Students", "550 — 11 classes of 50, JSS1 to SS3"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "Makarantar Ji is an inclusive secondary school you can hear, touch and smell, designed for blind and sighted students together. It was my entry to the AMIGO Design Competition 2026, themed Designing for Dignity, Independence & Inclusion, where it placed third as second runner-up.",
          "The brief asked how architecture could create a secondary school where students with and without disabilities learn, move, participate and socialise independently, safely and with dignity. The challenge was not to design a school for disability, but one that enables every student to learn, participate and belong.",
        ],
      },
      {
        type: "text",
        heading: "Designing for Amina",
        body: [
          "The school was designed around one student. Amina is 15 and in SS1. She has been blind since she was seven, and she uses a long cane, braille and a screen reader. She wants to move around the school on her own and be one of the girls.",
        ],
        list: ["Independence", "Dignity", "Safety", "Learning", "Belonging"],
      },
      {
        type: "split",
        heading: "Hear, walk, touch, feel, smell",
        body: [
          "Find the spine by sound, follow it by touch, know where you are by scent.",
          "A single route, the spine, links everything. The academic wing holds eleven classrooms, the labs, ICT, library, art room and staff rooms. Around it are the social spaces — the hall, dining, lounge, sport and eleven courtyards — and the support spaces: sick bay, toilets and stores.",
        ],
        image: {
          src: "makarantar-ji/programme-diagram",
          alt: "Programme diagram of the S-shaped school, with the academic and social blocks in grey and the central spine highlighted in yellow running through them",
          caption: "Programme and the spine",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "makarantar-ji/site-analysis",
          alt: "Site analysis plan of the S-shaped school on its plot, with the sun path from east to west, the south-west monsoon breeze, the north-east harmattan, traffic noise from the major roads, vehicle and pedestrian entries, parking, the playground and the farm",
          caption: "Site analysis",
        },
      },
      {
        type: "text",
        heading: "Reading the site",
        body: [
          "The 1.58-hectare site in Kaduna falls gently by 3 metres and has two busy road frontages. From November to February the harmattan blows in dry and dusty from the north-east. Each condition shaped a decision.",
        ],
        list: [
          "Noisy roads — parking and trees act as a buffer",
          "Strong sun — every class has its own shaded courtyard",
          "South-west breeze — the wings are cross-ventilated",
          "Harmattan — staff and service spaces shield the north-east",
          "Busy junction — drop-off happens inside the site",
          "A 3-metre fall — the whole ground floor is step-free",
        ],
      },
      {
        type: "text",
        heading: "How blindness feels, and how the building answers",
        list: [
          "“I want to get there on my own.” — one continuous spine",
          "“Where am I now?” — a texture and a scent for every zone",
          "“Don’t make me different.” — no separate routes",
          "“Noise makes me lost.” — acoustic finishes",
          "“I’m scared of surprises.” — a repeating rhythm",
          "“I want to play sports.” — blind football",
          "“I want to be with my friends.” — shared social spaces",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { video: "makarantar-ji/handrail-film", poster: "makarantar-ji/handrail-film-poster", alt: "Film of a student’s hand running along the spine’s timber handrail, feeling the ribbed texture change to raised dots beside a braille sign on a curved earth wall", caption: "Central spine guide" },
          { src: "makarantar-ji/central-spine", alt: "The central spine: a curving corridor under a long skylight, with a tactile guide path, a sound beacon, a textured handrail on a curved earth wall and a courtyard opening off one side", caption: "The spine: main corridor" },
        ],
      },
      {
        type: "text",
        heading: "Touch, scent and sound",
        body: [
          "Six textures run along the spine’s handrail, one for each zone: A, entrance and admin; B, assembly and dining; C, classrooms; D, labs; E, lounge; F, library. Each of the eleven courtyards is planted with its own scent — jasmine, tuberose, lemongrass, scent leaf, mint, lemon, gardenia, ylang-ylang, curry leaf, orange and lime. Water and sound beacons mark every decision point.",
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "makarantar-ji/tactile-textures-diagram",
          alt: "Six texture swatches for the spine, from fine vertical lines for the entrance and admin to bold diagonals for the library",
          caption: "Six textures along the spine",
        },
      },
      {
        type: "split",
        heading: "Materials",
        body: [
          "Terrazzo, tactile paving, timber and cork, laterite earth, aluminium roofing, low-E glass, sage jali blocks and acoustic panels. The building is layered from the entrance and the ground-floor spine, through the jali-block screens, up to a lower brick roof ceiling and an upper roof shell.",
        ],
        image: {
          src: "makarantar-ji/exploded-axonometric",
          alt: "Exploded axonometric of the S-shaped building, separating the entrance and ground-floor spine, the jali-block courtyard screens, the lower brick roof ceiling and the upper roof shell",
          caption: "Exploded axonometric",
        },
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { video: "makarantar-ji/classroom-film", poster: "makarantar-ji/classroom-film-poster", alt: "Film moving from a classroom through open folding doors into a round courtyard enclosed by sage jali blocks, with a citrus tree, a circular bench and students talking", caption: "Classroom and courtyard" },
          { video: "makarantar-ji/blind-football-film", poster: "makarantar-ji/blind-football-film-poster", alt: "Film of students playing five-a-side blind football on a walled pitch beside the school, with friends watching from a bench", caption: "Five-a-side blind football" },
        ],
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "makarantar-ji/ground-floor-plan",
          alt: "Ground floor plan of the S-shaped school with numbered spaces along a continuous textured spine, classrooms opening onto round courtyards, the assembly hall and staff rooms at the north end, and the dining hall, labs, art lab and library at the south",
          caption: "Ground floor plan",
        },
      },
      {
        type: "key",
        heading: "Ground floor plan",
        items: ["Entrance", "Staff rooms", "Male toilet", "Female toilet", "Assembly hall", "Reception", "Sick bay", "Classrooms", "Student lounge", "Dining hall", "Laboratories", "Art lab", "Library", "Store"],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "makarantar-ji/accessibility-overlay-plan", alt: "Accessibility overlay plan, with the accessible route highlighted along the spine, the tactile path from the entrance and sound beacons at junctions", caption: "Accessibility overlay" },
          { src: "makarantar-ji/section", alt: "Section through two classrooms and the spine, showing the raised roof over the skylit corridor, air moving through jali screens and out at the ridge, and courtyards on either side", caption: "Section" },
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "makarantar-ji/front-elevation",
          alt: "Front elevation of the long, low brick school with its glazed entrance, curved planter walls and a light roof shell above",
          caption: "Front elevation",
        },
      },
      {
        type: "video",
        size: "wide",
        video: {
          video: "makarantar-ji/closing-film",
          poster: "makarantar-ji/closing-film-poster",
          alt: "Closing film: a slow view over the school and its blind football pitch, ending on the title Makarantar Ji, the school of hearing and sensing",
          caption: "Makarantar Ji — the school of hearing and sensing",
        },
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "makarantar-ji/board-01", alt: "Competition board 1 of 4, Introduction and brief: the entrance visualisation, the concept, the user Amina, aims and programme", caption: "Board 01 — Introduction and brief" },
          { src: "makarantar-ji/board-02", alt: "Competition board 2 of 4, Context and analysis: the site analysis plan, location map of Kaduna and site conditions", caption: "Board 02 — Context and analysis" },
          { src: "makarantar-ji/board-03", alt: "Competition board 3 of 4, Psychological and material study: the spine guide, textures, scents, materials and exploded axonometric", caption: "Board 03 — Psychological and material study" },
          { src: "makarantar-ji/board-04", alt: "Competition board 4 of 4, Presentation drawings: ground floor plan, the spine, accessibility overlay, section and front elevation", caption: "Board 04 — Presentation drawings" },
        ],
      },
    ],
  },

  {
    slug: "gidan-birji",
    number: "03",
    title: "Gidan Birji",
    subtitle: "An earth-block home built one month at a time",
    categories: ["housing", "competition"],
    featured: true,
    award: "First runner-up",
    awardDetail: "FutureForms Africa × Dachspace Studios Student Design Competition 2026",
    year: "2026",
    location: "Kano, Nigeria",
    summary:
      "An earth-block home that a Kano family builds on one salary, one month at a time — first runner-up in the FutureForms Africa × Dachspace Studios Student Design Competition.",
    cover: {
      src: "gidan-birji/exterior-view",
      alt: "Corner view of a single-storey earth-block house with a band of vent blocks under an overhanging metal roof and a verandah where a woman sits",
    },
    hero: {
      src: "gidan-birji/exterior-hero",
      alt: "Visualisation of Gidan Birji: a single-storey home of laterite earth blocks with a row of vent blocks beneath a low metal roof, a raised verandah where a woman sits, a man in a kaftan crossing the yard and children playing by a shade tree and vegetable beds",
    },
    meta: [
      ["Type", "Affordable family home"],
      ["Award", "First runner-up"],
      ["Context", "FutureForms Africa × Dachspace Studios Student Design Competition"],
      ["Location", "Kano, Nigeria"],
      ["Year", "2026"],
      ["Role", "Designer and visualiser"],
      ["Site", "18 × 18 m half plot"],
      ["Floor area", "51.4 m², sleeps 4–5"],
      ["Budget", "₦3,000,000 — ₦125,000 a month for 24 months"],
      ["Team", "D.A.D.A Design Team: Abubakar Adeshina and Abdulraheem Bukola Durosinlorun"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "Gidan Birji is an earth-block home that a Kano family builds on one salary, one month at a time. It was our entry to the 2026 FutureForms Africa × Dachspace Studios Student Design Competition, where it placed second.",
          "The brief started from a hard number. With an average home in Nigeria costing ₦20–40 million, most families cannot dream of building one. The challenge was to design a home that a family of four or five earning ₦250,000 a month could build by saving half of their income for two years: ₦3 million in total.",
        ],
      },
      {
        type: "text",
        heading: "A promise of home",
        body: [
          "For Mr Sanni Abubakar, owning a home is a dream shaped by a difficult childhood. Growing up as an Almajiri in Kaduna, he experienced hunger, uncertainty and the hardship of not having a permanent place to call home. As a teenager, he was taken in by the father of the woman who would later become his wife. Recognising his potential, the older man gave him an opportunity to build a better life.",
          "Today, Mr Sanni is a teacher in a private school, while his wife, Mrs Sanni Aisha, earns a living selling fruits in a popular market. Together, they are raising two boys, aged 10 and 12, with the hope of giving them a more secure childhood than the one their father experienced.",
          "Their journey took an unexpected turn when Aisha’s father became seriously ill. The couple exhausted their accumulated savings towards his medical treatment, but sadly, he passed away. Before his death, he revealed that he had willed a piece of land to them and asked Mr Sanni to develop it within 24 months.",
          "Now, with their savings depleted, the Sannis face the challenge of building a functional family home with a budget of ₦3 million.",
          "For Mr Sanni, this is more than an opportunity to own a house. It is a chance to honour the man who once gave him shelter, fulfil a promise made on his deathbed and ensure his children grow up with something he never had: a place to belong.",
          "A promise fulfilled. A legacy continued. A home built for the next generation.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "gidan-birji/site-plan",
            alt: "Site plan of the walled 18 by 18 metre plot, numbered: 1 entrance, 2 parking, 3 mosque, 4 farm, 5 outdoor eating under a tree, 6 water tank, 7 main building",
            caption: "Site plan · 1:200",
          },
          {
            src: "gidan-birji/ground-floor-plan",
            alt: "Ground floor plan, numbered: 1 verandah, 2 living room, 3 kitchen, 4 toilet and shower, 5 children’s room, 6 main bedroom",
            caption: "Ground floor plan · 1:100",
          },
        ],
      },
      {
        type: "text",
        heading: "Sun, rain and air",
        list: [
          "Sun and heat — thick Birji walls soak up the day’s heat and give it back at night. Roof overhangs shade the walls, and the house is set on a north-west axis.",
          "Heavy rain — a raised plinth and damp-proof course keep the earth walls dry at the base, and wide overhangs throw rain clear of the wall faces.",
          "Cross-ventilation — windows on opposite walls pull air through every room, and high-level vent blocks let hot air out of the wet areas.",
        ],
      },
      {
        type: "gallery",
        columns: 3,
        images: [
          { src: "gidan-birji/climate-diagram-sun", alt: "Section diagram of sun striking the roof while air moves through the rooms and hot air escapes at the ridge", caption: "Sun and heat" },
          { src: "gidan-birji/climate-diagram-rain", alt: "Section diagram of heavy rain shed off the overhanging roof and away from the raised plinth", caption: "Heavy rain" },
          { src: "gidan-birji/climate-diagram-air", alt: "Section diagram of cross-breezes passing through windows on opposite walls and hot air leaving through high vents", caption: "Cross-ventilation" },
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "gidan-birji/side-elevation", alt: "Elevation of the long side of the house: three windows below a band of vent blocks, with the verandah at one end", caption: "Side elevation" },
          { src: "gidan-birji/long-elevation", alt: "Elevation of the opposite long side, with a door, four windows and a band of vent blocks beneath the roof", caption: "Elevation" },
          { src: "gidan-birji/section-a-a", alt: "Cut-away section showing the timber roof trusses, earth-block walls, two bedroom doors, a sink and a seating area", caption: "Section A–A" },
          { src: "gidan-birji/section-living-room", alt: "Cut-away section through the living room, with timber rafters, vent blocks high in the wall, two windows, a television and timber seating", caption: "Section through the living room" },
        ],
      },
      {
        type: "text",
        heading: "Inside",
        body: [
          "Birji walls, one concrete ring beam and an open roof on hardwood purlins. The parents’ wardrobe is built into the wall shared with the children’s room, which fits bunk beds and a trundle for a third child. The kitchen has a cast concrete worktop on block piers and a back door to the yard, and the WC and shower are in separate rooms so two people can use them at once.",
        ],
      },
      {
        type: "gallery",
        columns: 3,
        images: [
          { src: "gidan-birji/living-room", alt: "Living room with exposed earth-block walls, timber armchairs and sofa around a low table, barred windows and a corrugated roof on timber purlins", caption: "Living room" },
          { src: "gidan-birji/parents-room", alt: "Parents’ bedroom with a timber bed under a mosquito net, a built-in timber wardrobe and two barred windows", caption: "Parents’ room" },
          { src: "gidan-birji/kitchen", alt: "Kitchen with a concrete worktop on earth-block piers, curtained shelves, a gas stove and an open back door to the yard", caption: "Kitchen" },
        ],
      },
      {
        type: "text",
        heading: "Built one month at a time",
        body: [
          "The house is planned around ₦125,000 released every month. Each month buys a clear step: set-out and foundations first, then Birji walls up to the ring beam, the roof frame and sheets, doors and windows, pipes and wiring, the floor, finishes and fittings. By month 14 the house is roofed, by month 16 it can be locked, and in month 24 the family moves in.",
        ],
        list: [
          "Substructure — ₦420,000",
          "Walling and structural works — ₦660,000",
          "Roofing works — ₦520,000",
          "Doors and windows — ₦280,000",
          "Flooring — ₦300,000",
          "Plumbing and sanitary — ₦300,000",
          "Electrical installation — ₦130,000",
          "Wall finishing and painting — ₦160,000",
          "Preliminaries, transport and sundries — ₦50,000",
          "Contingency — ₦180,000",
          "Total — ₦3,000,000, at Kano rates",
        ],
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "gidan-birji/build-sequence-diagram",
          alt: "Bar chart of the 24-month build sequence, with spending rising by ₦125,000 each month to ₦3 million and milestones marked at foundation, ring beam, roofed, lockable and habitable",
          caption: "24-month build sequence",
        },
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "gidan-birji/exterior-view",
          alt: "Corner view of the earth-block house with its vent-block band, overhanging metal roof and verandah where a woman sits",
          caption: "Exterior view",
        },
      },
      {
        type: "text",
        heading: "The award",
        body: [
          "Gidan Birji placed second, as first runner-up, in the 2026 FutureForms Africa × Dachspace Studios Student Design Competition. The award was presented by Hon. Idris Aregbe, Special Adviser to the Governor of Lagos State on Tourism, Arts and Culture.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "gidan-birji/presenting", alt: "Presenting Gidan Birji on stage, with the competition board shown on a large screen behind", caption: "Presenting Gidan Birji" },
          { src: "gidan-birji/award-presentation", alt: "Hon. Idris Aregbe, Abubakar Adeshina and Abdulraheem Bukola Durosinlorun holding the FutureForms Africa 2026 first runner-up award in front of a colourful painting of Lagos traffic", caption: "Receiving the award from Hon. Idris Aregbe. From left: Hon. Idris Aregbe, Abubakar Adeshina and Abdulraheem Bukola Durosinlorun" },
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "gidan-birji/board-01", alt: "Competition board 1 of 2, The Home: the main visualisation, the 300-word statement, the site and ground floor plans and the climate diagrams", caption: "Competition board 01 — The home" },
          { src: "gidan-birji/board-02", alt: "Competition board 2 of 2, Building It: elevations, sections, interior views, the 24-month build sequence, the cost plan and materials", caption: "Competition board 02 — Building it" },
        ],
      },
    ],
  },

  {
    slug: "ile-akekoo",
    number: "04",
    title: "Ilé Akẹ́kọ̀ọ́",
    plainTitle: "Ile Akekoo",
    subtitle: "Sustainable student residence",
    categories: ["housing", "competition"],
    featured: true,
    year: "2026",
    location: "Ile-Ife, Osun State, Nigeria",
    summary:
      "A courtyard residence for more than 50 students at Obafemi Awolowo University, cooled by passive design and organised around the Yoruba agbo ilé.",
    cover: {
      src: "ile-akekoo/courtyard-view",
      alt: "Rendered view of the residence courtyard, with students seated on concrete benches around a central tree beneath open access galleries",
    },
    hero: {
      src: "ile-akekoo/exterior-render",
      alt: "Rendered exterior of the three-storey residence, with curved roofs, white walls carved with geometric patterns and a brick-clad ground floor",
    },
    meta: [
      ["Type", "Student housing"],
      ["Context", "Open student competition"],
      ["Location", "Ile-Ife, Osun State, Nigeria"],
      ["Year", "2026"],
      ["Site", "2,475 m²"],
      ["Role", "Sole author — design and visualisation"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "Ilé Akẹ́kọ̀ọ́ reimagines student accommodation as a climate-responsive, community-centred residence for Obafemi Awolowo University. The proposal houses more than 50 students and relies on passive design strategies suited to the warm tropical climate of Ile-Ife.",
          "The building is conceived as more than a place to sleep: a residence where learning continues beyond the classroom, and where shared spaces encourage interaction, collaboration and a strong sense of community.",
        ],
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "ile-akekoo/facade-concept-painting",
          alt: "Painted concept sketch of the residence facade in soft blue, white and ochre, with a figure in the foreground",
          caption: "Oil-painted facade concept",
        },
      },
      {
        type: "text",
        heading: "A courtyard at the centre",
        body: [
          "The form begins as a simple rectangular block. Its centre is removed to create a courtyard in the manner of the Yoruba agbo ilé, the compound house arranged around a shared open space. The front and back are then chamfered to arrive at the final mass.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "ile-akekoo/location-plan",
            alt: "Location plan showing the residence among neighbouring campus buildings and roads",
            caption: "Location plan · 1:1000",
          },
          {
            src: "ile-akekoo/site-plan",
            alt: "Site plan showing the two residential wings around the courtyard, gazebos, storage tanks, parking and the student garden",
            caption: "Site plan · 1:500",
          },
        ],
      },
      {
        type: "text",
        heading: "Plans",
        body: [
          "The ground floor is the public zone, with the reception, common room, shared kitchen and study spaces. The first and second floors hold the student rooms, arranged as four-bed, two-bed and one-bed units around the open courtyard.",
        ],
      },
      {
        type: "gallery",
        columns: 3,
        images: [
          {
            src: "ile-akekoo/ground-floor-plan",
            alt: "Ground floor plan with entrance, reception, minimart, kitchens, library and laundry around the courtyard",
            caption: "Ground floor · 1:350",
          },
          {
            src: "ile-akekoo/first-floor-plan",
            alt: "First floor plan with four-bed, two-bed and one-bed rooms on either side of the courtyard void",
            caption: "First floor · 1:350",
          },
          {
            src: "ile-akekoo/second-floor-plan",
            alt: "Second floor plan, repeating the room layout of the first floor",
            caption: "Second floor · 1:350",
          },
        ],
      },
      {
        type: "key",
        heading: "Plan key",
        items: [
          "Entrance",
          "Reception",
          "Minimart",
          "Security",
          "Manager’s office",
          "Courtyard",
          "Store / control room",
          "Kitchen",
          "Library & study",
          "Laundry",
          "Balcony & gallery",
          "Four-bed room",
          "Two-bed room",
          "One-bed room",
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "ile-akekoo/four-bed-room-interior",
          alt: "Rendered interior of a four-bed room with timber bunk beds, a shared desk and a slatted window",
          caption: "Four-bed room interior",
        },
      },
      {
        type: "split",
        heading: "Designed for the climate",
        list: [
          "The central courtyard lets air move through the building and keeps heat from becoming trapped.",
          "Large windows face north and south and are deeply recessed, so direct sunlight does not enter the rooms.",
          "A double-skin brick facade uses the stack effect to draw warm air away and lower room temperatures.",
          "Wide gable vents in the parapet walls prevent heat and moisture from building up under the roof.",
        ],
        image: {
          src: "ile-akekoo/room-section-climate",
          alt: "Room section showing sunlight blocked by the brick screen and air rising through the cavity between the screen and the bedroom wall",
          caption: "Room section: airflow, sunlight, brick facade and bedroom wall",
        },
        reverse: true,
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "ile-akekoo/section-perspective",
          alt: "Section perspective through both wings and the courtyard stair, with arrows showing cool air rising and leaving through the roof",
          caption: "Section perspective showing airflow through the courtyard",
        },
      },
      {
        type: "materials",
        heading: "Materials",
        body: ["The building draws on vernacular materials and vegetation native to Nigeria."],
        list: ["Rammed earth walls", "Brick facade", "Bamboo wall skin", "Ceramic roof tiles", "African baobab trees"],
        swatches: [
          { src: "ile-akekoo/swatch-red-brick", label: "Red brick" },
          { src: "ile-akekoo/swatch-bamboo", label: "Bamboo" },
          { src: "ile-akekoo/swatch-white-stucco", label: "White stucco" },
          { src: "ile-akekoo/swatch-grey-concrete", label: "Light grey concrete" },
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "ile-akekoo/brick-screen-facade",
            alt: "Rendered long elevation with perforated red brick screens between white floor bands",
            caption: "Brick screen facade",
          },
          {
            src: "ile-akekoo/courtyard-view",
            alt: "Rendered courtyard with students seated around a central tree beneath open galleries",
            caption: "Courtyard view",
          },
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "ile-akekoo/exploded-axonometric",
          alt: "Exploded axonometric separating the curved roof sheets, steel trusses, brick screens, aluminium bars, art walls, rammed earth walls and concrete supports",
          caption: "Exploded axonometric",
        },
      },
      {
        type: "parts",
        heading: "Building components",
        items: [
          { title: "Roofing sheet", text: "Galvanised corrugated steel sheets: a lightweight, easily replaceable roof covering." },
          { title: "Steel trusses", text: "Galvanised RHS steel truss members, bolted with a steel seat plate on wall ties." },
          { title: "Brick facade skin", text: "Exterior brick facade (225 × 65 mm) protecting the inner walls from direct sunlight." },
          { title: "Vertical aluminium bars", text: "Anodised aluminium bars at 200 mm centres, finished with acrylic latex paint." },
          { title: "Contemporary African art wall", text: "Cement board depicting contemporary African art, with a termite-treated timber finish." },
          { title: "Rammed earth walls", text: "Compacted rammed earth base walls, stabilised with Portland cement." },
          { title: "RC wall supports", text: "Reinforced concrete base wall supports at 300 mm centres." },
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "ile-akekoo/physical-model",
          alt: "Grey card physical model of the residence showing the curved roofs and patterned facade panels",
          caption: "Physical model",
        },
      },
      {
        type: "gallery",
        columns: 3,
        images: [
          { src: "ile-akekoo/model-process-1", alt: "Model parts laid over printed plans on a cutting mat", caption: "Model-making process" },
          { src: "ile-akekoo/model-process-2", alt: "Hand holding cut card facade pieces beside a craft knife and pencil", caption: "Cutting the facade panels" },
          { src: "ile-akekoo/model-process-3", alt: "Hand holding an assembled card facade strip beside a scale rule", caption: "Assembling the facade" },
        ],
      },
    ],
  },

  {
    slug: "earth-in-motion",
    number: "05",
    title: "Earth in Motion",
    subtitle: "A circular innovation and experience centre",
    categories: ["cultural", "competition"],
    featured: true,
    year: "2026",
    location: "Lagos, Nigeria",
    summary:
      "A three-building centre for sustainable innovation, planned as a continuous flow of energy between people, climate, material and experience.",
    cover: {
      src: "earth-in-motion/entrance-plaza-render",
      alt: "Rendered entrance plaza in evening light, with the curved terracotta screens of the Discovery building, a concrete entrance portal and a terracotta lattice facade",
    },
    hero: {
      src: "earth-in-motion/aerial-view",
      alt: "Rendered aerial view of the three buildings, with pitched terracotta roofs, a curved timber-clad block and a figure-of-eight pavilion",
    },
    meta: [
      ["Type", "Innovation and experience centre"],
      ["Context", "International competition"],
      ["Location", "Lagos, Nigeria"],
      ["Year", "2026"],
      ["Site", "15,000 m²"],
      ["Role", "Team leader, designer and visualiser"],
      ["Team", "With Afolabi Abdulmuiz and Olaniyi Nasirudeen"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "Earth in Motion responds to the need for more sustainable and energy-efficient buildings in Nigeria by bringing innovation, community and cultural identity together in one shared place.",
          "The project is shaped around the idea of continuous energy flow, guiding visitors through a smooth sequence of different experiences.",
        ],
      },
      {
        type: "split",
        heading: "First sketch",
        body: [
          "The preliminary concept sketch already sets out the circular arrival point, the energy beacon and the sweep of buildings that wrap around it.",
        ],
        image: {
          src: "earth-in-motion/concept-sketch",
          alt: "Loose ink concept sketch of the site plan, showing a circular centrepiece linking rectangular buildings, annotated ‘Energy beacon’ and ‘Parking’",
          caption: "Preliminary concept sketch",
        },
      },
      {
        type: "split",
        heading: "Reading the site",
        body: [
          "The 15,000 m² site is bounded by Logbo Road, James Williams Road and Highbridge Road. Its sloping topography and exposure called for careful shading, easy access, proper drainage and an efficient use of land.",
        ],
        image: {
          src: "earth-in-motion/existing-site",
          alt: "Existing site plan with contour lines, the site boundary, main and service access points and the three surrounding roads",
          caption: "Existing site · 1:2000",
        },
        reverse: true,
      },
      {
        type: "key",
        heading: "Site key",
        items: ["Site area", "Main access", "Service access", "Logbo Road", "James Williams Road", "Highbridge Road"],
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "earth-in-motion/site-analysis-1",
          alt: "Two site diagrams: arrows showing surface water draining to low points, and the sun path with prevailing winds",
          caption: "Topography and drainage · Sun and prevailing winds",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "earth-in-motion/site-analysis-2",
          alt: "Three site diagrams showing vehicle arrival, pedestrian routes between nodes, and service vehicle access to parking",
          caption: "Access and arrival · Pedestrian movement · Vehicular service",
        },
      },
      {
        type: "split",
        heading: "Concept and massing",
        body: [
          "The concept reimagines energy architecture as a continuous flow between people, climate, material and experience. The layout comprises three buildings: the Discovery building, the Education building and the Administration building.",
          "The massing was developed by creating and removing volumes from a continuous form, then wrapping the result in exterior shading.",
        ],
        image: {
          src: "earth-in-motion/massing-studies",
          alt: "Four axonometric massing diagrams: existing massing flow, creating and deleting volumes, exterior shading strategies and final massing",
          caption: "Massing studies",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "earth-in-motion/aerial-view",
          alt: "Rendered aerial view of the complex and its landscaped plaza within the surrounding neighbourhood",
          caption: "Aerial view",
        },
      },
      {
        type: "materials",
        heading: "Materials",
        body: ["Earthy, sustainable and readily available materials were selected for the project."],
        list: [
          "Terracotta clay for fins, frames and other shading devices",
          "White stucco for the primary walls",
          "Natural timber for screens, louvres and soffits",
          "Exposed concrete for the entrance facade walls",
        ],
        swatches: [
          { src: "earth-in-motion/swatch-terracotta", label: "Terracotta" },
          { src: "earth-in-motion/swatch-white-stucco", label: "White stucco" },
          { src: "earth-in-motion/swatch-lumber", label: "Timber" },
          { src: "earth-in-motion/swatch-exposed-concrete", label: "Exposed concrete" },
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "earth-in-motion/terracotta-screen-walls",
            alt: "Close-up render of curved terracotta screen panels between white floor slabs",
            caption: "Screen walls",
          },
          {
            src: "earth-in-motion/entrance-fins",
            alt: "Close-up render of a terracotta lattice facade beside tall vertical timber fins at the entrance",
            caption: "Entrance fins",
          },
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "earth-in-motion/discovery-ground-floor-plan",
          alt: "Ground floor plan of the Discovery building, a curved block of laboratories and workshops wrapped around an exhibition hallway",
          caption: "Discovery building, ground floor · 1:1000",
        },
      },
      {
        type: "key",
        heading: "Plan key",
        items: [
          "Reception",
          "Ticketing",
          "Exhibition gallery",
          "Hallway",
          "Cafe",
          "Collaboration zone",
          "Lounge & servery",
          "Restrooms",
          "Laboratories",
          "Storage & maintenance",
          "Testing room",
          "Raw material store",
          "Workshops",
          "Stairs & elevator",
          "Energy farm",
        ],
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "earth-in-motion/discovery-approach-elevation",
          alt: "Approach elevation of the Discovery building, with a lattice-screened block beside a long facade of vertical fins",
          caption: "Discovery building, approach elevation · 1:1000",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "earth-in-motion/discovery-section-perspective",
          alt: "Section perspective through the Discovery building showing double-height spaces, stairs and figures for scale",
          caption: "Discovery building, section perspective",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "earth-in-motion/entrance-plaza-render",
          alt: "Rendered entrance plaza in evening light: the Discovery building with curved terracotta screens on the left, a concrete entrance portal, a terracotta lattice facade with vertical fins, and the spherical energy beacon sculpture on the right",
          caption: "Discovery building, entrance plaza and energy beacon",
        },
      },
    ],
  },

  {
    slug: "thirteen-670",
    number: "06",
    title: "Thirteen / 670",
    subtitle: "Semi-detached terrace apartments",
    categories: ["housing", "practice"],
    featured: true,
    year: "2026",
    location: "Okun Ajah, Lagos, Nigeria",
    summary:
      "Thirteen four-bedroom terrace homes on a 670 m² waterfront plot in Lagos — designed, documented and now under construction.",
    cover: {
      src: "thirteen-670/site-photo-facade",
      alt: "Site photograph of the rendered four-storey terrace block with dark balcony bands, scaffolding and concrete columns in the foreground",
    },
    hero: {
      src: "thirteen-670/site-photo-facade",
      alt: "Site photograph of the terrace block under construction, with scaffolding along one end and recessed balconies",
    },
    meta: [
      ["Type", "Residential terrace, 13 units"],
      ["Status", "Under construction"],
      ["Location", "Okun Ajah waterfront, Coastal Road, Lagos"],
      ["Year", "2026"],
      ["Site", "670 m²"],
      ["Duration", "12–18 months"],
      ["Role", "Lead designer, drafter and site supervisor"],
      ["Practice", "A.T.O Architects Ltd"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "The client asked for a terrace development that put privacy, comfort, sustainability and aesthetic quality first, while making full use of a 670 m² plot.",
          "The design answer is thirteen four-bedroom, semi-detached terrace apartments in suburban Okun Ajah, on the waterfront along Coastal Road in Lagos.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "thirteen-670/survey-plan",
            alt: "Survey plan of plot 5 among neighbouring plots, with a table of survey beacon bearings and distances",
            caption: "Survey plan · 1:2000",
          },
          {
            src: "thirteen-670/site-plan",
            alt: "Site plan showing two terrace blocks facing each other across a central drive, with parking along the boundary",
            caption: "Site plan · 1:500",
          },
        ],
      },
      {
        type: "split",
        heading: "Order of programme",
        body: ["Each unit rises over three floors, separated into zones by privacy and access."],
        list: [
          "Ground floor — car parking, boys’ quarters and kitchen",
          "First floor — foyer, living room, dining and an en-suite guest bedroom",
          "Second floor — en-suite master bedroom with closet, a second en-suite bedroom and two balconies",
        ],
        image: {
          src: "thirteen-670/unit-distribution-axonometric",
          alt: "Exploded axonometric of the terrace floors, with a single unit highlighted in blue through all three levels",
          caption: "Axonometric unit distribution diagram",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "thirteen-670/long-section",
          alt: "Long section through eight terrace units showing ground, first and second floors under a flat roof",
          caption: "Section · 1:350",
        },
      },
      {
        type: "gallery",
        columns: 3,
        images: [
          {
            src: "thirteen-670/typical-ground-floor",
            alt: "Typical ground floor plan with two parking bays, boys’ quarters, kitchen and staircase",
            caption: "Typical ground floor · 1:150",
          },
          {
            src: "thirteen-670/typical-first-floor",
            alt: "Typical first floor plan with entrance, foyer, open living and dining room, guest bedroom and staircase",
            caption: "Typical first floor · 1:150",
          },
          {
            src: "thirteen-670/typical-second-floor",
            alt: "Typical second floor plan with master bedroom, closet, master bathroom, second bedroom and staircase",
            caption: "Typical second floor · 1:150",
          },
        ],
      },
      {
        type: "split",
        heading: "Construction details",
        body: [
          "The detail set resolves how the building is put together, from the strip foundation to the roof edge.",
        ],
        list: [
          "Ceiling detail — 230 mm blockwork, aluminium facade panels, timber struts and roof noggins at 600 mm centres, 80 mm rockwool insulation and a suspended POP ceiling",
          "Facade joinery — 230 mm R.C. beam and 300 mm lintel, aluminium facade panel, 4 mm glass panel, frameless glass balustrade and aluminium handrail",
          "Foundation — 230 mm blockwork on a foundation wall and footing over blinding, with a 230 mm R.C. slab on hardcore",
        ],
        image: {
          src: "thirteen-670/construction-details",
          alt: "Detail sheet with a 1:50 transverse section and enlarged 1:20 details of the ceiling, facade joinery and foundation",
          caption: "Transverse section 1:50 and details 1:20",
        },
        reverse: true,
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "thirteen-670/site-photo-columns",
            alt: "Site photograph of column reinforcement and timber formwork in front of the completed block",
            caption: "Site photograph",
          },
          {
            src: "thirteen-670/site-photo-formwork",
            alt: "Site photograph of steel props supporting slab formwork, with a worker on a ladder and stacked clay blocks",
            caption: "Site photograph",
          },
        ],
      },
    ],
  },

  {
    slug: "digital-commons",
    number: "07",
    title: "Digital Commons",
    subtitle: "Tech hub interior redesign",
    categories: ["interior", "practice"],
    featured: true,
    year: "2026",
    location: "Jibowu and Ikeja, Lagos, Nigeria",
    summary:
      "The upgrade of two working tech-hub offices in Lagos — desks, lighting, acoustics, bathrooms and reception — planned without disrupting daily work.",
    cover: {
      src: "digital-commons/proposed-design",
      alt: "Rendered proposal for the training room, with white desks, mesh task chairs, a coffered ceiling, plants and illustrated feature walls",
    },
    hero: {
      src: "digital-commons/training-room-render",
      alt: "Rendered view of the redesigned training room facing a whiteboard and projection screen, with rows of white desks, mesh chairs, timber wall panels and tall plants",
    },
    meta: [
      ["Type", "Office interior redesign"],
      ["Context", "Interior design competition"],
      ["Location", "Jibowu and Ikeja, Lagos"],
      ["Year", "2026"],
      ["Role", "Site visits, design and visualisation"],
      ["Practice", "A.T.O Architects Ltd"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "The project covers a complete upgrade of two active offices in Jibowu and Ikeja, Lagos, carried out without disrupting daily work. It began with site visits to map out improvements to desks, lighting, acoustics, bathrooms and reception areas.",
        ],
      },
      {
        type: "split",
        heading: "Process",
        body: [
          "Site assessments and stakeholder consultations defined the interventions: workstation ergonomics, high-traffic flooring, acoustic window treatments, modern bathrooms, layered lighting and redesigned reception areas.",
          "Realistic 3D renderings then let stakeholders review and approve the new look before construction started. During the build, the team managed budgets and visited the sites twice a week to keep contractors on track.",
        ],
        image: {
          src: "digital-commons/workstation-room-left-wing",
          alt: "Photograph of the existing workstation room, with rows of timber desks, black office chairs and a glazed partition",
          caption: "Existing workstation room, left wing",
        },
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "digital-commons/retrofitting-works",
            alt: "Photograph of patched floor tiles where new cable trunking has been laid beneath desks",
            caption: "Retrofitting works",
          },
          {
            src: "digital-commons/sketching-as-built-plans",
            alt: "A designer in a high-visibility vest sketching an as-built floor plan by hand on site",
            caption: "Sketching as-built floor plans",
          },
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "digital-commons/existing-plan",
          alt: "Existing floor plan with workstation wings on either side of the central stair hall and reception",
          caption: "Existing plan · 1:300",
        },
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "digital-commons/demolition-and-new-plan",
          alt: "Demolition and new-work plan, with removed walls dashed in red and new walls drawn in blue",
          caption: "Demolition and new work · 1:300 — demolished elements dashed in red, new work in blue",
        },
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "digital-commons/proposed-plan",
          alt: "Proposed floor plan with reorganised workstations, a huddle room, IT office, meeting room and new bathrooms",
          caption: "Proposed plan · 1:300",
        },
      },
      {
        type: "key",
        heading: "Proposed plan key",
        items: [
          "Elevator & stair hall",
          "Reception",
          "Workstations (left wing)",
          "Workstations (right wing)",
          "Huddle room",
          "IT office",
          "Meeting room",
          "Store",
          "Female bathroom",
          "Lobby",
          "Inverter room",
          "Male bathroom",
          "Escape staircase",
          "Battery room",
          "Store",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "digital-commons/existing-design",
            alt: "Photograph of the existing training room with long timber desks and fluorescent ceiling panels",
            caption: "Existing",
          },
          {
            src: "digital-commons/proposed-design",
            alt: "Rendered proposal for the same room with white desks, ergonomic chairs, carpet and a warmer ceiling",
            caption: "Proposed",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- SKETCHES
  // Each sketch is its own entry on the Work page (filter: "Sketches").
  // Rename a sketch by changing its `title`; change its web address with `slug`.
  // Newest first.

  {
    slug: "fila-ati-gele",
    number: "08",
    title: "Fìlà àti Gèlè",
    plainTitle: "Fila ati Gele",
    subtitle: "The Cap and the Headwrap",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "Osun State, Nigeria",
    summary:
      "A family compound in Osun State with homes shaped by what Yoruba men and women wear on their heads — the fìlà and the gèlè — in 3D-printed earth.",
    cover: {
      src: "sketches/fila-ati-gele-dusk",
      position: "50% 55%", // frame the card on the two houses
      alt: "Dusk visualisation of two round white earth houses, one under a dark folded cap-like roof and one under a layered copper roof, joined by a bamboo walkway, with a family seated under a tree",
    },
    hero: {
      src: "sketches/fila-ati-gele-dusk",
      alt: "Dusk visualisation of Fìlà àti Gèlè: a round white 3D-printed earth house under a dark shingled roof with one lit fold, beside a smaller house under layered copper roofs with daylight glowing between the layers, both with oval windows and patterned screen blocks around arched doors, joined by a bamboo solar walkway, with a family seated on a bench under a tree",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Series", "Sketch Week 23"],
      ["Programme", "Family compound"],
      ["Location", "Osun State, Nigeria"],
      ["Medium", "Pen on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "Form from headwear",
        body: [
          "This week I sketched a family compound in Osun State, with homes shaped by what Yoruba men and women wear on their heads.",
          "The man’s house takes the fìlà: a soft dome with one fold, opened up to let light in and heat out. The woman’s house takes the gèlè: layers wrapped around each other, with daylight between them.",
        ],
        image: {
          src: "sketches/fila-ati-gele-sketch",
          alt: "Pen sketch of two round thatched houses with oval window eyes and arched doors, one with a folded roof and one with layered roofs, either side of a tree, with a pen above and glasses below",
          caption: "Original pen sketch",
        },
      },
      {
        type: "text",
        heading: "Houses with faces",
        body: [
          "The door is the mouth and the windows are the eyes, so each home resembles its owner. The walls are white (funfun). Yoruba patterns rise to the height of the door, dark (dudu) for him and red (pupa) for her.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "sketches/fila-ati-gele-gate", alt: "A man’s house seen through the open compound gate: a white printed-earth drum under a dark domed roof, with oval windows above an arched timber door and bands of dark patterned screen blocks, and two men greeting on the path", caption: "The fìlà house by the gate" },
          { src: "sketches/fila-ati-gele-courtyard", alt: "Three women’s houses under layered copper gèlè roofs around a sandy courtyard, with red patterned bands, a curved earth bench under a large tree, children playing football and adults talking", caption: "The gèlè houses around the courtyard" },
        ],
      },
      {
        type: "split",
        heading: "One family, one compound",
        reverse: true,
        body: [
          "The father and his grown sons live near the gate. The wives and young children live behind, around a shared courtyard. Shaded solar bridges link every home.",
          "The walls are still earth, but now 3D-printed. The patterns are still ours, but now they let in the breeze. We remember our history, and we develop from it.",
          "Remember the past. Build beyond it.",
        ],
        image: {
          src: "sketches/fila-ati-gele-aerial",
          alt: "Aerial view of the walled circular compound: three dark-roofed houses near the gate and three copper-roofed houses behind, around a courtyard with a central tree, linked by curved solar-panel walkways",
          caption: "The compound from above",
        },
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "sketches/fila-ati-gele-walkway",
          alt: "A man walking along a shaded walkway of bundled bamboo arches roofed with solar panels, beside the dark patterned screen blocks of a house, towards a copper-roofed house",
          caption: "The solar bridge",
        },
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "sketches/fila-ati-gele-board", alt: "Presentation board titled Fìlà àti Gèlè, The Cap and the Headwrap, over a visualisation of a couple in traditional dress walking between the two houses, with a small white drawing of the sketch labelled Sketch Week 23", caption: "Presentation board" },
          { src: "sketches/fila-ati-gele-statement", alt: "Statement board for Fìlà àti Gèlè with the design description over a blurred view of the houses", caption: "Statement board" },
        ],
      },
    ],
  },

  {
    slug: "tashar-dagi",
    number: "09",
    title: "Tashar Dagi",
    subtitle: "The Knot Station",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "Sokoto, Nigeria",
    summary:
      "A railway station for Sokoto shaped by the Arewa knot — its loops become walls, arches and roof, and the star at its heart becomes a window. The knot that ties Sokoto together.",
    cover: {
      src: "sketches/tashar-dagi-render",
      position: "50% 60%", // frame the card on the station rather than the sky
      alt: "Visualisation of a railway station with a row of rising pointed roofs and broad arches edged in patterned bands, with travellers crossing a paved forecourt beside the tracks",
    },
    hero: {
      src: "sketches/tashar-dagi-render",
      alt: "Visualisation of Tashar Dagi at dusk: a line of pointed, knot-shaped roofs that rise in height towards a tall glazed gable, carried on broad white arches edged in red, blue and ochre geometric bands, with families and travellers with luggage crossing the paved forecourt, a train at the platform on the left, yellow tricycles and a flowering tree on the right",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Series", "Sketch Week 22"],
      ["Programme", "Railway station"],
      ["Location", "Sokoto, Nigeria"],
      ["Medium", "Pen on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "The knot",
        body: [
          "The Arewa knot has long lived on palace walls and in the embroidery of the babban riga.",
          "Sir Ahmadu Bello, Sardauna of Sokoto, made it the emblem of the North: many peoples, one knot.",
          "Tashar Dagi brings it home, a railway station connecting the places of Sokoto to one another.",
        ],
        image: {
          src: "sketches/tashar-dagi-sketch",
          alt: "Pen sketch in a spiral notebook of a row of rising, star-centred pointed roofs over hatched arches, drawn above a cross-hatched forecourt, with a pen above and glasses below",
          caption: "Original pen sketch",
        },
      },
      {
        type: "text",
        heading: "From knot to building",
        body: [
          "The star at the knot’s heart becomes a window, set deep in the wall for shade.",
          "Its loops become walls, arches and roof, rising and falling like a thread being pulled through.",
          "Every line is a thread. Every journey pulls it a little tighter.",
          "The Knot that ties Sokoto together.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "sketches/tashar-dagi-board", alt: "Presentation board titled Tashar Dagi, The Knot Station, over the visualisation, with a small white drawing of the sketch labelled Sketch Week 22", caption: "Presentation board" },
          { src: "sketches/tashar-dagi-statement", alt: "Statement board for Tashar Dagi with six short notes — the symbol, the emblem, the station, the stars, the curves and the idea — over a blurred view of the station", caption: "Statement board" },
        ],
      },
    ],
  },

  {
    slug: "ufok-ibok",
    number: "10",
    title: "Ufọk Ibọk",
    plainTitle: "Ufok Ibok",
    subtitle: "House of Medicine",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "Akwa Ibom, Nigeria",
    summary:
      "A hospital for semi-urban Akwa Ibom, made to represent the Ibibio people — capsule-shaped windows, a palette taken from the purple-spotted pit viper, and a building that steps down to suit its town.",
    cover: {
      src: "sketches/ufok-ibok-render",
      position: "50% 70%", // frame the card on the building rather than the sky
      alt: "Visualisation of a white-painted brick hospital that steps down from four storeys to two, with tall capsule-shaped windows in purple frames, set in grass beside a red earth path",
    },
    hero: {
      src: "sketches/ufok-ibok-render",
      alt: "Visualisation of Ufọk Ibọk hospital: white-painted brick blocks stepping down from four storeys to two, with columns of capsule-shaped windows in deep purple sun-shading frames, green panels between the blocks, a dark grey plinth carved with nsibidi symbols, and a canopy over the entrance where a nurse and a mother and child walk up a red earth path, with a yellow tricycle parked by the door",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Series", "Sketch Week 21"],
      ["Programme", "Hospital"],
      ["Location", "Semi-urban Akwa Ibom, Nigeria"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "This week I sketched a hospital for semi-urban Akwa Ibom, made to represent the Ibibio people.",
        ],
      },
      {
        type: "text",
        heading: "Form from function",
        body: [
          "The windows take the shape of drug capsules, set in vertical columns on white-painted brick walls. Each capsule sits behind a deep concrete sun-shading profile. In a hot, humid climate, that profile cuts glare and heat gain on the wards while giving the facade its identity.",
        ],
      },
      {
        type: "text",
        heading: "Colour with meaning",
        body: [
          "The palette comes from the purple-spotted pit viper. Viper green is the primary colour and dark grey the secondary. Purple is the accent, kept only for the parapet coping, the mullions and the sun-shading profiles. I chose a snake because across many cultures, from the Rod of Asclepius to the present day, the serpent stands for healing.",
        ],
      },
      {
        type: "text",
        heading: "Rooted in place",
        body: [
          "The building steps down from four storeys to two so it doesn’t overpower its semi-urban surroundings. At the base, nsibidi symbols (the ideographic script of the Ekpe society) are carved into the plinth. The entrance canopy is lined with raffia weaving in the Ikot Ekpene tradition, a craft the region is known for.",
          "A hospital should feel like it belongs to the people it heals, not like a foreign object dropped into their town.",
          "Inspired by nature. Rooted in function.",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          { src: "sketches/ufok-ibok-board", alt: "Presentation board titled Ufọk Ibọk, House of Medicine, over the visualisation, with a small white line drawing of the sketch labelled Sketch Week 21", caption: "Presentation board" },
          { src: "sketches/ufok-ibok-statement", alt: "Statement board for Ufọk Ibọk with the design description over a blurred view of the hospital", caption: "Statement board" },
        ],
      },
    ],
  },

  {
    slug: "ile-osa",
    number: "11",
    title: "Ilé Ọ̀sà",
    plainTitle: "Ile Osa",
    subtitle: "House of the lagoon",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "",
    summary:
      "Three pavilions on braced hardwood stilts, linked by a meandering timber boardwalk across the lagoon and built to let the flood pass underneath.",
    cover: {
      src: "sketches/ile-osa-render",
      alt: "Aerial visualisation of three thatched pavilions on stilts in a lagoon, linked by a timber boardwalk, with two round garden islands and canoes moored alongside",
    },
    hero: {
      src: "sketches/ile-osa-render",
      alt: "Aerial visualisation of Ilé Ọ̀sà: three square pavilions with raffia thatch roofs and white limewashed walls with red accents, raised on braced stilts over the lagoon, joined by a meandering timber boardwalk that opens onto two round garden islands with shade trees and curved benches, with canoes moored at the landing stages and mangroves and palms along the banks",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Series", "Sketch Week 20"],
      ["Medium", "Pen on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "Built on water",
        body: [
          "In the creeks of the Delta and the waterfronts of the Lagos Lagoon, people have always built on water, not against it. Ijaw and Ilaje communities raised their homes on stilts and let the tide move freely underneath. When the flood came, it passed through.",
          "Ilé Ọ̀sà builds on that inheritance.",
          "It is three square pavilions linked by a timber boardwalk that meanders across the lagoon. The pavilions are scattered along it the way a person might wander across open ground. Each stands on braced hardwood stilts, and the space beneath them is meant to flood. The water rises, moves under the buildings and falls again without doing any damage.",
        ],
        image: {
          src: "sketches/ile-osa-sketch",
          alt: "Black pen plan sketch of three rotated square pavilions with hatched roofs, linked by a curving path past two round garden islands, inside a wavy outline of the water’s edge, on paper taped to a wooden table with glasses above and a pen below",
          caption: "Original pen sketch",
        },
      },
      {
        type: "text",
        heading: "Standing, not floating",
        body: [
          "The NLÉ Makoko Floating School was an important reference, both for its ambition and for its collapse. It showed how strongly architecture on water can speak, and also how quickly that architecture fails when it isn’t built to last. Ilé Ọ̀sà doesn’t float. It stands on fixed, braced stilts.",
        ],
      },
      {
        type: "text",
        heading: "Places to rest, water to keep",
        body: [
          "Where the boardwalk meets two pavilions, it opens onto a small garden island with a shade tree, a curved bench and the water all around. These are places to stop and rest.",
          "Rain is collected from the start, an idea that goes back to the impluvium. Split-bamboo gutters along the deep 1200 mm eaves feed cisterns beside each pavilion, so the roof that shelters you also stores water.",
          "The materials come from the place itself: raffia palm for the thatch and the sliding doors, bamboo for the angled struts, and limewashed timber in white with red accents.",
          "Ilé Amọ̀ was a house of earth. Ilé Ọ̀sà is a house of water. It’s the same hand at work, learning to read a different ground.",
          "Built on water. Not against it.",
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "sketches/ile-osa-board",
          alt: "Presentation board titled Ilé Ọ̀sà, House of the lagoon, over the aerial visualisation, with a small white drawing of the plan sketch labelled Sketch Week 20",
          caption: "Presentation board",
        },
      },
    ],
  },

  {
    slug: "makarantar-inuwa",
    number: "12",
    title: "Makarantar Inuwa",
    subtitle: "The school of shade",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "The Sahel",
    summary:
      "A school for the Sahel that answers the sun with architecture rather than air conditioning, beneath a double roof inspired by a spider’s web.",
    cover: {
      src: "sketches/makarantar-inuwa-render",
      position: "50% 55%", // frame the card on the building rather than the sky
      alt: "Visualisation of an earth-walled school beneath a sweeping, upswept double roof, with pupils in the paved yard",
    },
    hero: {
      src: "sketches/makarantar-inuwa-render",
      alt: "Visualisation of the school seen from its corner: a roof rising to a central peak and sweeping up at the edges, held on steel trusses above a lower ceiling, earthen walls and a shaded veranda, with pupils walking across the paved yard between trees",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Series", "Sketch Week 19"],
      ["Programme", "School"],
      ["Location", "The Sahel"],
      ["Medium", "Pen on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "The school of shade",
        body: [
          "In the Sahel, the sun is the biggest challenge a classroom faces. Makarantar Inuwa, Hausa for “the school of shade”, answers it with architecture rather than air conditioning.",
          "The building is covered by two roofs. The upper roof takes the full force of the sun, casting deep shade over the classrooms and the veranda around them. Between it and the lower ceiling is an open air gap. Hot air rises into this gap and escapes at the edges, carrying heat away before it reaches the children below. Steel trusses span the gap, holding both layers together.",
        ],
        image: {
          src: "sketches/makarantar-inuwa-sketch",
          alt: "Black pen sketch of the school from its corner, with a crosshatched roof sweeping up to a central peak, on paper taped to a wooden table with glasses above and a pen below",
          caption: "Original pen sketch",
        },
      },
      {
        type: "text",
        heading: "A roof like a web",
        body: [
          "The roof’s form is inspired by a spider’s web. Its surfaces stretch from a single central apex and sweep upward at the edges, like silk pulled taut between anchor points. The upswept edges also open the gap to the breeze.",
          "Below, earthen walls made from local soil absorb the daytime heat. Tall louvred openings let cross-breezes move through every classroom. The materials are simple and local, so the school can be built and maintained by the community it serves.",
          "The project is inspired by the work of Francis Kéré, whose schools in Burkina Faso showed that the most sustainable building in a hot climate is one that breathes.",
          "A school where learning happens in the shade.",
        ],
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "sketches/makarantar-inuwa-board",
          alt: "Presentation board titled Makarantar Inuwa, The school of shade, over the visualisation, with a small drawing of the sketch labelled Sketch Week 19",
          caption: "Presentation board",
        },
      },
    ],
  },

  {
    slug: "ogba-pupa",
    number: "13",
    title: "Ọgbà Pupa",
    plainTitle: "Ogba Pupa",
    subtitle: "The Red Garden",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "Ikeja, Lagos, Nigeria",
    summary:
      "A five-storey office building that brings a garden into the busy streets of Ikeja, with rows of curved rust-red planters spilling greenery down its facade.",
    cover: {
      src: "sketches/ogba-pupa-render",
      position: "50% 55%", // frame the card on the building rather than the sky
      alt: "Visualisation of a five-storey cream office building on a Lagos street corner, its main facade lined with staggered rust-red curved planters spilling greenery",
    },
    hero: {
      src: "sketches/ogba-pupa-render",
      alt: "Visualisation of the five-storey office building on a Lagos street corner: a solid cream wall scored into large panels, and a main facade of staggered rust-red curved planters overflowing with plants, above red boundary railings, with a yellow danfo bus parked outside",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Programme", "Five-storey office building"],
      ["Location", "Ikeja, Lagos, Nigeria"],
      ["Medium", "Ballpoint on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "A garden on the street",
        body: [
          "Ọgbà Pupa is a five-storey office building that brings a garden into the busy streets of Ikeja. Its shell is a solid, quiet mass of cream Tyrolean render, scored into large panels. Against it, the main facade opens up into rows of curved planters clad in rust-red metal. They catch the Lagos sun and spill greenery down the face of the building.",
          "The design takes a familiar idea, the potted plants that line Lagos balconies and verandas, and builds it into the architecture. The planters are staggered from floor to floor, so no two levels read the same. Their soft, rounded forms play against the hard grid of the floor slabs. The same red metal returns in the roof coping and the boundary railings, tying the building and its compound together.",
        ],
        image: {
          src: "sketches/ogba-pupa-sketch",
          alt: "Blue ballpoint perspective sketch of a tall block with one heavily hatched solid wall and a facade of staggered rounded planters, with glasses above and a pen below on the paper",
          caption: "Original ballpoint sketch",
        },
      },
      {
        type: "text",
        heading: "Shade, cool air and something growing",
        body: [
          "The building also responds to the climate. Its west wall is left solid, so a thick, unbroken shell stands between the interior and the harsh afternoon sun, and the offices stay cooler without relying on air conditioning alone. On the main facade, the planting shades the walls, cools the air around the windows and softens the glare of the street. The greenery also gives the people working inside a view of something growing, in a part of the city where green space is scarce.",
          "Ọgbà Pupa argues that a city building doesn’t have to choose between density and nature. In Lagos, the garden can grow upwards.",
        ],
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "sketches/ogba-pupa-board",
          alt: "Presentation board with the title Ọgbà Pupa, The Red Garden, over the visualisation of the building, with a small white line drawing of the sketch in the corner",
          caption: "Presentation board",
        },
      },
    ],
  },

  {
    slug: "learning-threshold",
    number: "14",
    title: "The Learning Threshold",
    subtitle: "An African contemporary educational hub",
    categories: ["sketches"],
    featured: false,
    year: "",
    location: "Nigeria",
    summary:
      "A conceptual design for a university learning facility inspired by the climate-responsive and culturally grounded architecture of Francis Kéré.",
    cover: {
      src: "sketches/learning-threshold-cover",
      position: "50% 70%", // frame the card on the tower and passage rather than the sky
      alt: "Visualisation of a travertine tower raised on concrete columns over a passage lined with an Adire mural, beside a sandstone academic wing and a mature tree, with the original sketch drawn in the sky",
    },
    hero: {
      src: "sketches/learning-threshold-cover",
      alt: "Visualisation of the learning hub: an ivory travertine tower on concrete columns over a pedestrian passage lined with a blue and earth-toned Adire mural, beside a long sandstone academic wing, with students on stone paving under a tree and the original ink sketch drawn in the sky above",
    },
    meta: [
      ["Type", "Concept sketch and visualisation"],
      ["Programme", "University learning facility"],
      ["Location", "Nigerian university campus"],
      ["Medium", "Ink on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Overview",
        body: [
          "A conceptual design for a university learning facility inspired by the climate-responsive and culturally grounded architecture of Francis Kéré.",
        ],
      },
      {
        type: "split",
        heading: "Philosophy",
        body: [
          "The architecture is anchored by a solid ivory travertine tower that contrasts with a warm earth-brown sandstone academic wing, creating a clear hierarchy of forms and materials. The focal point of the design is a welcoming pedestrian corridor that cuts through the building, functioning as both a circulation spine and a social space. Lined with smooth rammed-earth walls and enriched by a contemporary Adire-inspired Yoruba mural, the passage transforms movement through the building into a cultural experience.",
          "Exposed concrete columns elevate portions of the structure, while deep concrete roof overhangs and timber soffits provide shade and climatic comfort. Reflective glazing framed in black aluminium introduces natural light while maintaining a strong architectural presence.",
        ],
        image: {
          src: "sketches/tower-and-hall",
          alt: "Ink elevation sketch of a square tower raised over an entrance passage beside a long, low hall with a row of high windows",
          caption: "Concept sketch",
        },
      },
      {
        type: "image",
        size: "medium",
        image: {
          src: "sketches/learning-threshold-render",
          alt: "Visualisation of the travertine tower over the mural-lined passage and the sandstone academic wing, with students walking through and sitting beneath a tree",
          caption: "Visualisation",
        },
      },
      {
        type: "text",
        heading: "Rooted in place",
        body: [
          "Set within a Nigerian university campus, the building is surrounded by an African contemporary landscape featuring mature African mahogany trees, shaded seating areas, and random-cut natural stone paving. The design balances architecture and landscape, creating spaces where students can gather, study, and connect.",
          "Strong daylight, crisp shadows, natural materials, and cultural storytelling combine to create an educational environment that is both modern and deeply rooted in place — an expression of African contemporary architecture where learning, community, and identity converge.",
        ],
      },
    ],
  },

  {
    slug: "woven-opera-house",
    number: "15",
    title: "The Woven Opera House",
    subtitle: "A 1,000-seat opera house woven like a basket",
    categories: ["sketches", "cultural"],
    featured: false,
    year: "",
    location: "Accra, Ghana",
    summary:
      "A conceptual 1,000-seat opera house inspired by Yoruba basket weaving and Ghana’s Bolga baskets — a woven steel shell that rises out of the landscape.",
    cover: {
      src: "sketches/woven-opera-house-day",
      alt: "Visualisation of the opera house by day: a woven steel shell over a glazed hall, with crowds walking up a curving path past baobab trees and the original pen sketch drawn in the sky",
    },
    hero: {
      src: "sketches/woven-opera-house-day",
      alt: "Visualisation of the opera house by day: a woven steel shell over a glazed hall, with a family and crowds walking up curving paths past baobab trees, and the original pen sketch drawn in the sky above",
    },
    meta: [
      ["Type", "Concept sketch and visualisation"],
      ["Location", "Accra, Ghana"],
      ["Capacity", "1,000 seats"],
      ["Floors", "3 above ground, 1 basement"],
      ["Climate", "Tropical savannah"],
      ["Medium", "Ink on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "Carrying the past forward",
        body: [
          "Architecture is often seen as a reflection of its time. But I believe the most meaningful architecture doesn’t leave the past behind — it carries it forward. When developing this concept, I kept asking myself one question: how can African architecture embrace the future without losing touch with its roots? The answer wasn’t found in copying traditional buildings. It was found in understanding the thinking behind them.",
          "For centuries, master artisans across West Africa have transformed simple strands into woven baskets — objects that are elegant, durable, protective, and deeply embedded in everyday life. Every weave tells a story of craftsmanship, patience, and cultural identity. That became the starting point.",
        ],
        image: {
          src: "sketches/woven-opera-house-sketch",
          alt: "Black ink concept sketch of a long woven dome rising out of the landscape, with a path curving up into it, a pen above and glasses below on the paper",
          caption: "Concept sketch",
        },
      },
      {
        type: "text",
        heading: "A basket at architectural scale",
        body: [
          "Inspired by Yoruba basket weaving and Ghana’s iconic Bolga baskets, this conceptual 1,000-seat opera house reimagines that tradition at an architectural scale. The woven steel shell becomes more than a façade — it filters light, creates shade, protects the glazed interior, and gives the building its unmistakable identity. Even the arrival experience continues the narrative. The approach path appears as though a single strand has been pulled from the basket itself, gradually unravelling from the landscape before rising into the architecture. Rather than sitting on the site, the building feels as though it has grown from the earth.",
        ],
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "sketches/woven-opera-house-night",
          alt: "Night visualisation of the opera house glowing warm gold beneath its woven shell, with lit paths, crowds arriving and the sketch drawn in white in the starry sky",
          caption: "The opera house at night",
        },
      },
      {
        type: "image",
        size: "full",
        image: {
          src: "sketches/woven-opera-house-exploded-axonometric",
          alt: "Exploded axonometric separating the building into the woven steel shell, the glass envelope, the auditorium level, the public level, the entrance level and the basement, with material callouts",
          caption: "Exploded axonometric",
        },
      },
      {
        type: "parts",
        heading: "From shell to basement",
        items: [
          { title: "Woven shell", text: "Protective woven skin inspired by traditional African basketry." },
          { title: "Glass envelope", text: "Encases the public spaces and auditorium while keeping a visual connection to the surroundings." },
          { title: "Third floor — auditorium level", text: "The main 1,000-seat opera auditorium, with balcony, choir rooms and orchestra tuning space." },
          { title: "Second floor — public level", text: "Grand lobby, indoor amphitheatre, art gallery and exhibition spaces open to the public. A central courtyard brings in light." },
          { title: "Ground floor — entrance level", text: "Main entrance lobby, café, ticketing, retail and access to the courtyard." },
          { title: "Basement", text: "Back-of-house spaces: parking, loading bay, mechanical rooms, workshops, dressing rooms and storage." },
        ],
      },
      {
        type: "text",
        heading: "Materials and climate",
        list: [
          "Woven steel shell — handcrafted steel mullions inspired by Yoruba and Bolga basket weaving, denser in some areas like a real basket",
          "Pigmented concrete shell — 600 mm thick, smooth, with a subtle patina of water streaks and iron stains beneath the steel",
          "Tinted glass envelope — greyish-blue glass, 40% reflective, allowing views out while revealing the warm interior lighting",
          "Carved from the earth — the base is carved and sculpted from the landscape, so the building appears to grow from the ground",
          "Sustainable design — solar panels on the roof surfaces, natural ventilation through the courtyard, daylighting, rainwater harvesting and shading from the woven shell",
        ],
      },
      {
        type: "gallery",
        columns: 2,
        images: [
          {
            src: "sketches/woven-opera-house-shell-detail",
            alt: "Close-up at dusk of the textured steel strands of the woven shell crossing in front of the glowing glazed facade",
            caption: "The woven steel shell",
          },
          {
            src: "sketches/woven-opera-house-auditorium",
            alt: "The auditorium during a concert: an orchestra on a timber stage surrounded by flowing balconies, with the woven shell and city lights visible through the glazing",
            caption: "The auditorium",
          },
        ],
      },
      {
        type: "text",
        heading: "Seeing tradition through a new lens",
        body: [
          "The goal was never simply to design an opera house. It was to explore what contemporary African architecture could become when it draws confidence from its own heritage instead of borrowing its identity from elsewhere. To me, architecture is at its strongest when people don’t just admire the building — they recognise themselves in it.",
          "Africa has never lacked design intelligence. We’ve simply spent too little time translating it into contemporary architecture. Perhaps the future of African architecture isn’t about inventing something entirely new. Perhaps it’s about seeing our traditions through a new lens.",
        ],
      },
    ],
  },

  {
    slug: "ile-amo",
    number: "16",
    title: "Ilé Amọ̀",
    plainTitle: "Ile Amo",
    subtitle: "The House of Clay",
    categories: ["sketches"],
    featured: false,
    year: "2026",
    location: "Ibadan, Oyo State, Nigeria",
    summary:
      "A rammed-earth house drawn from the ground Ibadan was built from — a sweeping tiled roof, a Yoruba courtyard and walls compacted from local soil.",
    cover: {
      src: "sketches/ile-amo-cover",
      position: "50% 0%", // which part of the image the cropped card shows (left-right, top-bottom)
      alt: "The original pen sketch floating in the sky above a visualisation of the rammed-earth house with its brown-tiled roof sloping to the ground",
    },
    hero: {
      src: "sketches/ile-amo-cover",
      alt: "The original blue pen sketch drawn in the sky above the finished visualisation: a rammed-earth house with layered ochre walls, a tiled roof sweeping to the ground, an arched entrance and scattered square openings",
    },
    meta: [
      ["Type", "Sketch and visualisation"],
      ["Location", "Ibadan, Oyo State, Nigeria"],
      ["Year", "2026"],
      ["Medium", "Ballpoint on paper; digital visualisation"],
    ],
    blocks: [
      {
        type: "split",
        heading: "The House of Clay",
        body: [
          "Ile Amo goes back to the ground Ibadan was built from. Its rammed-earth walls are compacted layer by layer from local soil, and the strata of laterite red, ochre and sienna stay visible on the surface. A brown-tiled roof sweeps all the way down to the ground, recalling the rust-brown roofscape that has defined the city’s skyline for generations.",
          "The design takes its cues from the traditional Yoruba compound: thick, cool walls, soft rounded corners, and a courtyard at the centre of the home, entered through a carved timber arch. It sets these in a contemporary language. Deep-set square openings scatter across the walls, shading the interior and letting air move through the house. A band of Adire-inspired relief is pressed into the earth, and planting is allowed to climb and settle into the walls.",
        ],
        image: {
          src: "sketches/ile-amo-sketch",
          alt: "Blue ballpoint sketch of a house with a steep tiled roof sweeping to the ground, an arched entrance and a rounded block pierced with small square openings, with glasses and a pen on the paper",
          caption: "Original ballpoint sketch",
        },
      },
      {
        type: "text",
        heading: "Built from its own soil",
        body: [
          "The building also responds to the climate. The mass of its earth walls absorbs the heat of the day and releases it slowly, keeping the interior comfortable with less need for mechanical cooling. The roof and a raised stone plinth protect the walls from tropical rain. Because the walls are built from soil dug close to the site, the house has a far smaller carbon footprint than one built of cement block, and the craft of building it stays in local hands.",
          "Ile Amo argues that Nigerian architecture doesn’t need to borrow from elsewhere to be modern. The answer has always been in our own soil.",
        ],
      },
      {
        type: "image",
        size: "wide",
        image: {
          src: "sketches/ile-amo-render",
          alt: "Visualisation of the house in rammed earth with layered ochre walls, a brown-tiled roof sloping to the ground, an arched glazed entrance to a courtyard, climbing plants and a band of Adire-patterned relief",
          caption: "Visualisation",
        },
      },
    ],
  },

  sketch({ number: "17", slug: "curved-wall-house", title: "Curved Wall House", subtitle: "Form study", medium: "Ballpoint on paper",
    alt: "Blue ballpoint sketch of a building with a tall curved wall sweeping down to the ground beside a tree" }),

  sketch({ number: "18", slug: "arched-facade", title: "Arched Facade", subtitle: "Facade study", medium: "Ballpoint on paper",
    alt: "Blue ballpoint sketch of a building with three tall arched windows beside a gridded block, drawn above hatched ground" }),

  sketch({ number: "19", slug: "earth-sheltered-forms", title: "Earth-Sheltered Forms", subtitle: "Landscape study", medium: "Pen on paper",
    alt: "Sketch of rounded window forms set into a sloping hillside" }),

  sketch({ number: "20", slug: "radial-plan", title: "Radial Plan", subtitle: "Plan study", medium: "Pencil on paper",
    alt: "Pencil sketch of a circular radial plan divided into wedge-shaped rooms" }),

  sketch({ number: "21", slug: "folded-form", title: "Folded Form", subtitle: "Form study", medium: "Pen on paper",
    alt: "Sketch of an S-shaped folded building form with textured surfaces" }),

  sketch({ number: "22", slug: "sail-roofs", title: "Sail Roofs", subtitle: "Roof study", medium: "Pen on paper",
    alt: "Sketch of a row of sail-like curved roof shells" }),

  sketch({ number: "23", slug: "stacked-tower", title: "Stacked Tower", subtitle: "Tower study", medium: "Pen on paper",
    alt: "Sketch of a tower of stacked, staggered floor plates" }),

  sketch({ number: "24", slug: "twisting-tower", title: "Twisting Tower", subtitle: "Tower study", medium: "Pen on paper",
    alt: "Small sketch of a tower with twisting, wave-like floor edges" }),

  sketch({ number: "25", slug: "ribbed-pod", title: "Ribbed Pod", subtitle: "Tower study", medium: "Pen on paper",
    alt: "Sketch of a tall ribbed, pod-shaped tower" }),

  sketch({ number: "26", slug: "corner-building", title: "Corner Building", subtitle: "Massing study", medium: "Pen on paper",
    alt: "Sketch of an angular corner building with annotations" }),
];
