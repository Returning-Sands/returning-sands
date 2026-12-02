import type { SiteContent } from "./types";

/**
 * English copy: the source of truth for every user-visible string.
 *
 * Keys named `href`, `src`, `email`, `phone`, `network`, `id`, `key`, `stamp`,
 * `links`, `bank` and `trailerUrl` are not translatable; everything else is.
 * Headings are plain, descriptive strings. No em or en dashes as punctuation.
 */
export const en = {
  brand: {
    name: "Returning Sands",
    arabic: "عودة الرمال",
  },

  pages: {
    home: {
      title: "Returning Sands: A Sudanese Cultural Heritage Campaign and Film",
      description:
        "A campaign and documentary protecting Sudanese cultural heritage, with events in Cairo, London, and New York from November 2026 to February 2027.",
    },
    events: {
      title: "Events · Returning Sands",
      description:
        "Exhibitions, panels, and fundraising events in Cairo, London, and New York, November 2026 to February 2027.",
    },
    about: {
      title: "About · Returning Sands",
      description:
        "Who we are, what we are working toward, the documentary about Ali Nour, and the oral history project.",
    },
    team: {
      title: "Team and partners · Returning Sands",
      description:
        "The producers and core team behind Returning Sands, our partners and supporters, and how to get in touch.",
    },
    gallery: {
      title: "Gallery · Returning Sands",
      description:
        "Returning Sands on Instagram, and the trailer when it is ready.",
    },
    donate: {
      title: "Donate · Returning Sands",
      description:
        "Give through SIMA Studios in the United States (tax-deductible) or directly to Returning Sands CIC by card or bank transfer.",
    },
    privacy: {
      title: "Privacy · Returning Sands",
      description:
        "How Returning Sands CIC handles personal information from the mailing list, donations and this website.",
    },
  },

  meta: {
    ogImageAlt: "Returning Sands: A Sudanese Cultural Heritage Campaign and Film",
  },

  ogImage: {
    kicker: "A Sudanese Cultural Heritage Campaign · 2026 to 2027",
    titleLead: "Returning",
    titleEmphasis: "Sands",
    byline: "A campaign and documentary by Paris Quetzal Sistilli, Yusef Bushara, and Camilla Marchese González",
  },

  nav: {
    links: [
      { key: "home", label: "Home" },
      { key: "events", label: "Events" },
      { key: "about", label: "About" },
      { key: "team", label: "Team" },
      { key: "gallery", label: "Gallery" },
      { key: "donate", label: "Donate" },
    ],
    donate: "Donate",
    sectionsLabel: "Pages",
  },

  langSwitch: {
    toArabic: "عربي",
    toEnglish: "English",
  },

  social: {
    ariaLabel: "Returning Sands on {network}",
    networks: [
      {
        network: "instagram",
        label: "Instagram",
        handle: "@returningsands",
        href: "https://www.instagram.com/returningsands",
      },
      {
        network: "linkedin",
        label: "LinkedIn",
        handle: "Returning Sands",
        href: "https://www.linkedin.com/company/returningsands",
      },
    ],
  },

  /* ------------------------------------------------------------ Home */

  hero: {
    imageAlt: "Sunrise over a bridge in Khartoum",
    kicker: "A Sudanese Cultural Heritage Campaign · 2026 to 2027",
    titleLead: "Returning",
    titleEmphasis: "Sands",
    intro:
      "A campaign and documentary protecting Sudanese cultural heritage during one of the world’s most devastating and underreported wars.",
    donateButton: "Donate",
    eventsButton: "See the events",
    schedule: [
      { label: "Cairo", value: "Dec 2026" },
      { label: "London", value: "Jan 2027" },
      { label: "New York", value: "Nov 2026 to Feb 2027" },
    ],
  },

  stake: {
    kicker: "Context",
    heading: "What’s at stake",
    body:
      "Cultural heritage is a tangible expression of identity. In times of conflict, it becomes a strategic target for those seeking to erode the memory, cohesion, and continuity of a people.\n\nAlthough commonly referred to as a ‘civil war,’ Sudan, since 2023, has actually been in the throes of a counter-revolutionary war. The country has witnessed widespread and irreversible damage to archaeological sites, archives, and museums. Notably, through acts of “deliberate cultural erosion,” 60% of the Sudan National Museum’s holdings have been looted in the last three years.\n\nEven though Sudanese heritage expert Ali Nour notes, “what’s done is done,” an urgency remains to remember despite irrevocable loss. Destruction in Sudan is ongoing, not confined to the past, making immediate documentation and action essential. Fully grasping the scale of loss is critical to informing preventative strategies for the country’s future. At the same time, heritage workers continue to operate under extreme, time-sensitive conditions with limited visibility and support, underscoring the urgent need for greater aid, technical expertise, and protective resources.",
    stats: [
      {
        value: "60%",
        label: "of Sudan National Museum holdings looted during the occupation of Khartoum.",
      },
      {
        value: "12M+",
        label: "people displaced at the height of the war that began in April 2023.",
      },
      {
        value: "20+",
        label: "museums damaged, with looting and trafficking of collections confirmed.",
      },
    ],
    sourcesLabel: "Sources",
  },

  cities: {
    hint: "Tap a city stamp to see its events, or the Returning Sands stamp to donate.",
    alt: "An open passport: the Returning Sands stamp on the left page, and visa stamps for Cairo, NYC and London on the right",
    cairo: "Cairo events",
    london: "London events",
    nyc: "New York events",
    donate: "Donate",
  },

  filmTeaser: {
    kicker: "Documentary",
    heading: "The film",
    logline:
      "From exile in Egypt, Ali Nour coordinates Sudan’s fight to keep heritage alive. With national memory under siege, Ali and his crew of brave volunteers do everything to safeguard Sudan’s future while maintaining its thread to the past.",
    body:
      "Directed by Aicha Cherif, the film follows Ali Nour and a network of displaced Sudanese heritage workers protecting their country’s memory from Cairo.",
    button: "About the film",
  },

  donateBand: {
    heading: "Support the project",
    body:
      "Every contribution goes directly into documenting endangered heritage, supporting Sudanese heritage workers, and finishing the film.",
    button: "Donate",
  },

  galleryTeaser: {
    heading: "Gallery",
    body: "Recent posts from Instagram, and the trailer when it is ready.",
    button: "See the gallery",
    instagramButton: "Follow on Instagram",
  },

  /* ---------------------------------------------------------- Events */

  events: {
    kicker: "2026 to 2027",
    heading: "Events",
    intro:
      "Returning Sands launches with education and art exhibition events in Cairo, New York and London, serving as both visibility platforms and fundraising catalysts for the documentary at the heart of the project.",
    venueTba: "Venue to be announced",
    pastHeading: "Past events",
    pastBadge: "Past event",
    moreSoon: "More dates to be announced.",
    defaultCta: {
      label: "Email us about this event",
      email: "info@returningsands.org",
      subject: "Returning Sands: {event}",
    },
    cities: [
      {
        id: "cairo",
        city: "Cairo",
        when: "Dec 2026",
        body: null,
        items: [
          {
            title: "Educational Panel · AUC",
            stamp: "RS_AU_cairo_white",
            date: "Dec 16, 2026",
            venue: "The American University in Cairo",
            description:
              "On December 16th the American University in Cairo will host a half-day series of discussions in collaboration with Sudanese heritage expert Dr. Amira Ahmed. The first panel will be a moderated conversation between Dr. Ahmed and her focus group of Sudanese refugees, exploring the heritage created by displaced people fleeing Sudan. The second moderated panel will be between heritage experts based in Cairo from renowned institutions such as ICCROM, UNESCO, Blue Shield Sudan and the National Archives.",
            cta: null,
            endsOn: "2026-12-16",
          },
          {
            title: "Returning Sands: An Afterlife",
            stamp: "RS_Access_art_cairo_white",
            date: "Dec 18 to 20, 2026 · Opening night Fri, Dec 18, doors 6pm",
            venue: "Access Art Space, 10 Al Nabrawi, off Champollion St, Cairo",
            description:
              "A group exhibition at Access Art Space, curated by Sudanese visual artist and curator Reem Aljeally, bringing together Sudanese and Egyptian contemporary artists to examine the relationship between displacement, memory, materiality and return. With Mozafar Ramadan, Mahmoud Talaat, Duha Muhammed, Siddig Alhadi, Laila Adam, Ahmed Qabel, Awab Elmisbah, Ahmed Shawky Hassan, Hiba Alamin, Tibian Bahari.",
            cta: { label: "Exhibition details", href: "https://www.instagram.com/p/DgbE0Osx0b_/" },
            endsOn: "2026-12-20",
          },
          {
            title: "Oral History Project",
            date: "Ongoing",
            venue: null,
            description:
              "An oral history project with Cairo’s Sudanese community focused on cultural heritage in exile and personal testimony, with the hope of culminating this research in two formats: an interactive digital repository and museum, and a bilingual Arabic-English coffee-table publication.",
            cta: null,
          },
        ],
      },
      {
        id: "london",
        city: "London",
        when: "Jan 2027",
        body: null,
        items: [
          {
            title: "London Exhibition",
            stamp: "RS_Ruby_cruel_london_white",
            date: "One week in January 2027",
            venue: null,
            description:
              "Meditating on the theme of unlikely kinships, this exhibition features four artists, two Bermudian and two Sudanese, who use their art to imagine what returning (physically, culturally, and psychologically) looks like for their two communities, seldom envisaged as relatives. This activation has been generously sponsored by the Bermuda Arts Council.",
            cta: null,
            endsOn: "2027-01-31",
          },
          {
            title: "Culture House Fireside",
            stamp: "RS_Culture_house_london_white",
            date: "January 2027",
            venue: "Culture House, London",
            description:
              "Founded as an organisation dedicated to preserving Somali cultural heritage, Culture House has extended its circle of care to embrace the rich cultures of its East African neighbours. In January, we’ll be delighted to host a fireside chat on the key themes of the campaign (collective memory, personal testimony, art in conflict, to name a few) with African stakeholders and professionals whose work is rooted in these themes.",
            cta: null,
            endsOn: "2027-01-31",
          },
        ],
      },
      {
        id: "nyc",
        city: "New York",
        when: "Nov 2026 to Feb 2027",
        body: null,
        items: [
          {
            title: "Private Donor Event",
            stamp: "RS_Exclusive_NYC_white",
            date: "Nov 2026",
            venue: null,
            description:
              "Bringing together philanthropists from the arts and culture world, this exclusive event will present the project’s vision and goals, feature our impact trailer, and have words from the co-founders and director. There will also be contemporary Sudanese art on sale via silent auction. Venue undisclosed.",
            cta: null,
          },
          {
            title: "A Night of Sudanese Archives, Sound and Culture",
            stamp: "RS_PN_ABB_NYC_white",
            date: "Sat, Nov 14, 2026 · 6:30 to 9pm",
            venue: "The People’s Forum, 320 W 37th St, New York, NY 10018",
            description: "With Al-Bait Baitkom: live performances by Sudanese artists, community archiving, and a live collage every guest can add to. Tickets are a donation (recommended $10), and all proceeds support the documentary.",
            cta: { label: "RSVP and tickets", href: "https://www.viewcy.com/event/returning_sands" },
            endsOn: "2026-11-14",
            recap:
              "Sold out. Our first community night, hosted with Al-Bait Baitkom: live performances, archival collaging, and an evening celebrating Sudanese cultural heritage. Thank you to Huta and Noon for curating the lineup, and to everyone who came. All donations go to the documentary.",
            photo: {
              src: "/img/nyc-night.jpg",
              alt: "A speaker with a microphone on stage at The People’s Forum, in front of a Returning Sands slide, New York, November 2026",
              credit: "Photo: @isa.velavida",
            },
            recapCta: { label: "See the photos on Instagram", href: "https://www.instagram.com/p/Df1EjEXFIeA/" },
          },
          {
            title: "Exhibition",
            stamp: "RS_Space360_NYC_white",
            date: "Feb 2027",
            venue: null,
            description:
              "In February 2027, we will host an exhibition of several Sudanese artists, curated by Paris Sistilli and Fatma Yasier. This exhibition will explore themes of memory, return, and home.",
            cta: null,
            endsOn: "2027-02-28",
          },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------- About */

  teamPage: {
    heading: "Team and partners",
    intro:
      "The producers and core team behind Returning Sands, the organisations supporting the work, and how to reach us.",
  },

  about: {
    who: {
      kicker: "About",
      heading: "Who we are",
      body:
        "Returning Sands is an international impact collective dedicated to safeguarding Sudanese cultural heritage at a time of profound conflict and displacement.\n\nThrough programming, storytelling, and research, we explore heritage under threat, its power to sustain national identity, and its enduring role in shaping collective memory in various contexts and countries.\n\nAt the heart of the initiative is a documentary film, accompanied by a series of exhibitions and academic panels and an oral history project. Together, these programs will contextualize the film, engage Sudanese and global communities, amplify scholarship and dialogue, and generate support for the documentary’s international rollout.\n\nWith a team rooted in New York City, London, and Cairo, Returning Sands brings together a global network of cultural practitioners, scholars, and community voices to ensure that Sudan’s heritage is not only preserved but seen, understood, and carried forward.",
    },
    goals: {
      heading: "What we’re working toward",
      items: [
        "Support the documentation of endangered heritage and lived memory.",
        "Amplify the work of Sudanese heritage professionals, including emerging efforts tied to Blue Shield Sudan.",
        "Collaborate with Sudanese artists and heritage experts to tackle the issue of futurity in an interdisciplinary fashion.",
        "Enable future pathways to rebuild, recover, and sustain Sudanese cultural heritage, within the country and across its diaspora.",
        "Position culture as a core component of humanitarian and post-conflict response.",
      ],
    },
    film: {
      kicker: "Documentary",
      heading: "The film",
      body:
        "This documentary will follow the story of Ali Nour, a Sudanese heritage professional leading efforts to protect his country’s cultural legacy amid one of the world’s most devastating and underreported conflicts: a war that has displaced over twelve million people and triggered the widespread, deliberate destruction of museums, archives, and historic sites. The film will highlight links between memory, culture, art, and identity during conflict, and trace an urgent emergency response unfolding from Cairo.\n\nThere, Ali and a network of displaced Sudanese experts coordinate high-risk safeguarding operations across Sudan while confronting the collapse of national infrastructure and the limits of international support. Expanding beyond preservation alone, the film also enters the lives of Sudanese artists, musicians, and scholars in exile, capturing the active creation and transmission of cultural heritage within the diaspora. By interweaving frontline protection efforts with stories of cultural resilience and reinvention, the project positions heritage not only as something under threat, but as a living force: central to identity, survival, and the future of Sudan itself.",
      imageAlt: "Archival photograph of a barber at work in Sudan",
      ali: {
        imageAlt: "Ali Nour seated in an armchair in a gallery, paintings on the stone wall behind him",
        name: "Ali Nour",
        role: "Secretary General, Blue Shield Sudan",
        p1: "Ali Nour is a grants-management specialist and cultural-heritage advocate. He serves as Secretary General of Blue Shield Sudan and rapporteur of the Emergency Response Committee under Sudan’s National Corporation for Antiquities and Museums (NCAM).",
        p2: "With a background in strategic fundraising, proposal development, and crisis coordination, he supports regional and international efforts to document, stabilise, and protect heritage in Sudan.",
        quote:
          "“Country is more than territory, it is memory… So if you protect that now, in the middle of this chaos, then we will have a foundation through which we can rebuild.”",
        attribution: "Ali Nour, Blue Shield Sudan",
      },
      director: {
        label: "Director",
        name: "Aicha Cherif",
        role: "Director · 2026 Sundance x Adobe Ignite Fellow",
        quote:
          "“With Returning Sands I venture into thematics of memory and belonging, through my own experience with displacement.”",
      },
    },
    oralHistory: {
      heading: "Oral history project",
      imageAlt: "Archival portrait of a woman with a comb",
      body:
        "With the generous support of the British Council’s Cultural Protection Fund, the oral history project will follow 10 Sudanese artists in Cairo, documenting their experiences of exile, displacement, and cultural loss while collecting personal archives of photographs, documents, artworks, and objects.\n\nCollection and scanning of personal archives and photographs will go beyond the personal archives of the artists highlighted. We hope to collect personal heritage from the Sudanese community in Cairo and abroad, positioning civil society’s archives as key in post-conflict settings.\n\nThese materials will be digitized into a community-led digital archive, positioning civil-society collections as critical resources for post-conflict cultural recovery. The archive will ultimately become a virtual museum, making Sudanese cultural memory accessible to audiences worldwide and preserving these stories and materials for future generations.",
    },
    team: {
      heading: "The team",
      intro:
        "Where possible we work with friends pro bono, so that heritage workers and contributors are paid for their time.",
      producers: [
        {
          name: "Paris Quetzal Sistilli",
          photo: "/team/paris-quetzal-sistilli.jpg",
          role: "Producer · Co-Founder",
          base: "New York",
          email: "paris@returningsands.org",
          linkedin: "https://www.linkedin.com/in/paris-quetzal-sistilli-960b341b2/",
          bio: "A Mexican-American cultural heritage researcher and practitioner focused on heritage protection, cultural policy, and collective memory. She holds BAs in Middle Eastern Politics from Sciences Po Paris and Political Science from Columbia University. Her writing has appeared in the Journal of Art Crime and in art law journals at UC Berkeley and Harvard Law. She is a podcast producer for the Center for Art Law and a researcher with the Cultural Heritage at Risk database.",
        },
        {
          name: "Yusef Bushara",
          photo: "/team/yusef-bushara.jpg",
          role: "Producer · Co-Founder",
          base: "London",
          email: "yusef@returningsands.org",
          linkedin: "https://www.linkedin.com/in/yusefbushara/",
          bio: "A Sudanese-Bermudian editor, writer and researcher specialising in global literatures and publishing. Based in London, he is a non-fiction editorial assistant at Jacaranda Books, and in 2025 he released his debut poetry collection, Good News. Yusef studied Middle Eastern politics at Sciences Po, earned an MA in English Literature from the University of Hong Kong, and holds a master’s in Comparative Literature from SOAS University of London.",
        },
        {
          name: "Camilla Marchese González",
          photo: "/team/camilla-marchese.jpg",
          role: "Producer · Co-Founder",
          base: "New York",
          email: "camilla@returningsands.org",
          linkedin: "https://www.linkedin.com/in/camilla-marchese-gonzalez/",
          bio: "A Guatemalan-Italian writer and filmmaker drawn to global storytelling. She studied English and Film at Barnard College and earned an MFA in Creative Writing from The New School. She co-produced the documentary Si La Isla Quiere (Island Willing), and the short films she has written and produced have screened at DOC NYC, Hamptons International Film Festival, Woodstock Film Festival, Hawaiʻi International Film Festival and Athena Film Festival. She grew up in Antigua Guatemala and is now based in Brooklyn.",
        },
        {
          name: "Basma Khalifa",
          photo: "/team/basma-khalifa.jpg",
          linkedin: "https://www.linkedin.com/in/basma-khalifa-47009830/",
          website: "https://www.basmakhalifa.com/",
          role: "Executive Producer",
          base: "London",
          bio: "A Sudanese creative and the founder of Zola Studios. Her filmmaking centres on character-driven storytelling that foregrounds underrepresented voices and lived experiences. Her debut feature, broadcast on BBC3 and BBC1, reached over 10 million viewers worldwide and earned her a “Newcomer of the Year” nomination at the Edinburgh TV Festival. She has since directed documentaries and short-form films for major outlets and global brands, including the BBC, Channel 4, Meta, Apple, and Netflix.",
        },
        {
          name: "Aicha Cherif",
          photo: "/team/aicha-cherif.jpg",
          linkedin: "https://www.linkedin.com/in/aicha-cherif/",
          website: "https://www.aichacherif.com/",
          role: "Director · Writer",
          base: "New York",
          bio: "A director based in New York City, drawn to storytelling as a means of excavation and the emotional architectures that shape how we belong to one another. Her documentary HEAT screened in Film Forum’s Tenement Stories, a century-spanning New York City retrospective, where she was the youngest director. She is a 2026 Sundance x Adobe Ignite Fellow, a yearlong fellowship supporting emerging filmmakers.",
        },
      ],
      coreTeamHeading: "Core team",
      coreTeam: [
        { name: "Jenna Khalil", photo: "/team/jenna-khalil.jpg", role: "Cairo Impact Coordinator", linkedin: "https://www.linkedin.com/in/jenna-khalil/" },
        { name: "Afra Elagab", photo: "/team/afra-elagab.jpg", role: "Oral Historian" },
        { name: "Anisa Estrada", photo: "/team/anisa-estrada.jpg", role: "Researcher", linkedin: "https://www.linkedin.com/in/anisa-estrada-9a23b22b1/" },
        { name: "Cillian Lavelle", photo: "/team/cillian-lavelle.jpg", role: "Director, Finance and Operations", email: "cillian@returningsands.org", linkedin: "https://www.linkedin.com/in/cillian-lavelle/" },
        { name: "Michael Isaak", photo: "/team/michael-isaak.jpg", role: "Researcher" },
      ],
    },
    partners: {
      heading: "Partners and supporters",
      items: [
        { name: "British Council, Cultural Protection Fund", href: "https://www.britishcouncil.org/arts/culture-development/cultural-protection-fund", logo: "/partners/british-council.png" },
        { name: "SIMA Studios", href: "https://simastudios.org/", logo: "/partners/sima-studios.png" },
        { name: "Sundance Institute", href: "https://www.sundance.org/", logo: "/partners/sundance-institute.png" },
        { name: "Blue Shield International", href: "https://theblueshield.org/", logo: "/partners/blue-shield-international.png" },
        { name: "The Sudanist", href: "https://thesudanist.com/", logo: "/partners/the-sudanist.png" },
        { name: "Bermuda Arts Council", href: "https://culture.bm/contributions-awards/bermuda-arts-council/", logo: "/partners/bermuda-arts-council.png" },
        { name: "The American University in Cairo", href: "https://www.aucegypt.edu/", logo: "/partners/auc.svg" },
        { name: "Culture House", href: "https://culturehouse.org.uk/", logo: "/partners/culture-house.svg" },
        { name: "SUDAAK", href: "https://sudaak.org/", logo: "/partners/sudaak.png" },
        { name: "Sudan Human Rights Hub", href: "https://sudanhrh.org/", logo: "/partners/sudan-human-rights-hub.png" },
        { name: "Kalam Aflam", href: "https://www.instagram.com/kalamaflam.fr/", logo: "/partners/kalam-aflam.png" },
      ],
    },
    contact: {
      heading: "Get in touch",
      bodyLead: "For partnerships, grants, venues, or press, write to",
      email: "info@returningsands.org",
      bodyTail: " or reach a producer directly.",
      mailSubject: "Returning Sands",
      followHeading: "Follow",
      people: [
        {
          role: "Producer",
          name: "Paris Quetzal Sistilli",
          buttonLabel: "Email Paris",
          email: "paris@returningsands.org",
          city: "New York",
          linkedin: "https://www.linkedin.com/in/paris-quetzal-sistilli-960b341b2/",
        },
        {
          role: "Producer",
          name: "Yusef Bushara",
          buttonLabel: "Email Yusef",
          email: "yusef@returningsands.org",
          city: "London",
          linkedin: "https://www.linkedin.com/in/yusefbushara/",
        },
        {
          role: "Producer",
          name: "Camilla Marchese González",
          buttonLabel: "Email Camilla",
          email: "camilla@returningsands.org",
          city: "New York",
          linkedin: "https://www.linkedin.com/in/camilla-marchese-gonzalez/",
        },
      ],
    },
  },

  /* --------------------------------------------------------- Gallery */

  gallery: {
    title: "Gallery",
    intro: "Recent posts from Instagram, and the trailer when it is ready.",
    photosHeading: "Archive",
    photosIntro: "Archival photographs from Sudan used across the campaign.",
    items: [
      {
        src: "/img/bridge.jpg",
        alt: "Sunrise over a bridge in Khartoum",
        caption: "Sunrise over a bridge in Khartoum.",
      },
      {
        src: "/img/meroe.jpg",
        alt: "The pyramids of Meroë in Sudan",
        caption: "The pyramids of Meroë.",
      },
      {
        src: "/img/gateway.jpg",
        alt: "Historic stone gateway with two towers in Sudan",
        caption: "A historic gateway, with a man and a donkey in the foreground.",
      },
      {
        src: "/img/barbers.jpg",
        alt: "Archival photograph of a barber cutting a customer’s hair",
        caption: "A barber at work. Archival photograph.",
      },
      {
        src: "/img/portrait.jpg",
        alt: "Sepia portrait of a woman wearing silver head and nose jewellery",
        caption: "Portrait of a woman in silver jewellery. Archival photograph.",
      },
      {
        src: "/img/woman.jpg",
        alt: "Archival film still of a woman holding a comb",
        caption: "A woman with a comb. Archival film still.",
      },
      {
        src: "/img/ali.jpg",
        alt: "Ali Nour seated in an armchair in a gallery, paintings on the stone wall behind him",
        caption: "Ali Nour, Secretary General of Blue Shield Sudan.",
      },
    ],
    trailerUrl: null as string | null,
    trailerHeading: "Impact Trailer",
    trailerComingSoon: "Impact Trailer coming soon",
    instagramHeading: "Instagram",
    instagramIntro: "Recent posts from @returningsands.",
    instagramButton: "Follow @returningsands",
    instagramPosts: [
      {
        href: "https://www.instagram.com/p/DgbE0Osx0b_/",
        image: "/instagram/DgbE0Osx0b_.jpg",
        alt: "Poster for Returning Sands: An Afterlife at Access Art Space, Cairo, 18 to 20 December 2026, listing ten artists under a black-and-white photograph by Duha Muhammed",
      },
      {
        href: "https://www.instagram.com/p/Df1EjEXFIeA/",
        image: "/instagram/Df1EjEXFIeA.jpg",
        alt: "Returning Sands, New York City, November 2026: a speaker on stage in front of a Returning Sands slide, and a full audience, some holding Sudanese flags",
      },
      {
        href: "https://www.instagram.com/p/De8JX7mEefl/",
        image: "/instagram/De8JX7mEefl.jpg",
        alt: "Poster: Al-Bait Baitkom presents Returning Sands, a night of Sudanese archives, sound and culture, The People’s Forum, New York, Saturday 14 November, 6:30pm",
      },
      {
        href: "https://www.instagram.com/p/Dd67U-WuAT8/",
        image: "/instagram/Dd67U-WuAT8.jpg",
        alt: "A Returning Sands passport tucked in an envelope with a Sudan postage stamp and Cairo, NYC and London stamps",
      },
      {
        href: "https://www.instagram.com/p/Dd67GhUOzIZ/",
        image: "/instagram/Dd67GhUOzIZ.jpg",
        alt: "The Returning Sands stamp logo",
      },
      {
        href: "https://www.instagram.com/p/Dd62y7NRTn_/",
        image: "/instagram/Dd62y7NRTn_.jpg",
        alt: "Collage of a 1970s Sudanese radio, television and theatre magazine cover with a Sudan postage stamp",
      },
    ],
  },

  /* ---------------------------------------------------------- Donate */

  donate: {
    kicker: "Donate",
    heading: "Support the project",
    intro:
      "Every contribution goes directly into documenting endangered heritage, supporting Sudanese heritage workers, and finishing the film.",
    us: {
      kicker: "United States",
      heading: "Give through SIMA Studios",
      tagline:
        "US donations are tax-deductible to the fullest extent of the law via our fiscal sponsor, SIMA Studios (501(c)(3)).",
      paypalButton: "Donate via SIMA",
      sponsorButton: "Our SIMA page",
      links: {
        sponsorPage: "https://simastudios.org/fiscal-sponsorship/returning-sands/",
        paypal: "https://www.paypal.com/donate/?hosted_button_id=CU7JMGF3GWH2J",
      },
    },
    // UK / rest of world: Stripe Payment Link (donor chooses amount) + Co-op bank transfer.
    uk: {
      kicker: "United Kingdom and elsewhere",
      heading: "Give directly to Returning Sands CIC",
      body: "Give by card, Apple Pay or Google Pay in any amount and currency, or send a bank transfer using the details below, with your name as the reference so we can thank you.",
      cardButton: "Donate by card",
      bankLabels: {
        accountName: "Account name",
        sortCode: "Sort code",
        accountNumber: "Account number",
        iban: "IBAN",
        bic: "BIC",
      },
      fallback: {
        bodyLead:
          "Card payments in GBP and bank transfer details are coming shortly. In the meantime, email",
        bodyTail: "and we’ll send you the details directly.",
        button: "Email the donations team",
        mailSubject: "Donation to Returning Sands",
      },
      links: {
        stripe: "https://donate.stripe.com/bJeaEW9qC7Kudizgvw8EM00" as string | null,
        donationsEmail: "donations@returningsands.org",
      },
      bank: {
        accountName: "Returning Sands Community Interest Company",
        sortCode: "08-92-99",
        accountNumber: "67540396",
        iban: "GB83 CPBK 0892 9967 5403 96",
        bic: "CPBKGB22",
      } as {
        accountName: string;
        sortCode: string;
        accountNumber: string;
        iban?: string;
        bic?: string;
      } | null,
    },
    note: "Returning Sands CIC is entirely not-for-profit; all funds are reinvested in the mission.",
  },

  thanks: {
    heading: "Thank you.",
    body: "Your donation has gone through and a receipt is on its way to your inbox. Every gift goes directly into documenting endangered heritage and finishing the film.",
  },

  mailingList: {
    label: "Join the mailing list",
    placeholder: "you@example.com",
    join: "Join",
    joining: "Joining…",
    consent:
      "Yes, email me occasionally about events, the film and how donations are used. Unsubscribe any time.",
    consentSuffix: "Returning Sands Community Interest Company, no. 17311689.",
    success:
      "You’re on the list. Thank you, we’ll be in touch about events, the film and how donations are being used.",
    errorLead: "Something went wrong. Please try again, or email",
    errorTail: ".",
  },

  /* ---------------------------------------------------------- Footer */

  footer: {
    blurb: "A Sudanese cultural heritage campaign and documentary.",
    navigateKicker: "Pages",
    links: [
      { key: "home", label: "Home" },
      { key: "events", label: "Events" },
      { key: "about", label: "About" },
      { key: "team", label: "Team" },
      { key: "gallery", label: "Gallery" },
      { key: "donate", label: "Donate" },
    ],
    copyrightPrefix: "©",
    copyrightSuffix: "Returning Sands CIC",
    cities: "New York · London · Cairo · Khartoum",
    legal:
      "Returning Sands Community Interest Company, registered in England and Wales, no. 17311689. Registered office: 5 Brayford Square, London E1 0SG.",
    privacyLabel: "Privacy",
  },

  /* --------------------------------------------------------- Privacy */

  privacy: {
    heading: "Privacy",
    intro: "How Returning Sands CIC handles the small amount of personal information this website collects.",
    updated: "Last updated October 2026.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          "Returning Sands Community Interest Company (company no. 17311689, registered office 5 Brayford Square, London E1 0SG) runs this website and is the data controller for the information described here.",
        ],
      },
      {
        heading: "What we collect and why",
        paragraphs: [
          "Mailing list: if you join, we keep your email address and the date and wording of your consent so we can send occasional updates about events, the film and how donations are used. The form is processed by Web3Forms, which forwards your submission to our inbox. You can unsubscribe at any time by replying to any email or writing to the address below.",
          "Donations: card payments are handled by Stripe and US donations by PayPal on behalf of our fiscal sponsor, SIMA Studios. We receive your name, email address, donation amount and, if you choose, your mailing list preference. We do not see or store card details. Stripe and PayPal process your data under their own privacy policies.",
          "Bank transfers: if you donate by bank transfer we see the name and reference that your bank sends with the payment.",
          "Email: if you write to us, we keep the correspondence for as long as needed to deal with it.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "This site uses Vercel Analytics, which counts visits without cookies or personal identifiers. Links to Instagram and LinkedIn take you to those sites, which have their own privacy policies. No other tracking is used.",
        ],
      },
      {
        heading: "Legal basis and retention",
        paragraphs: [
          "We rely on your consent for the mailing list, on our legitimate interests in running the organisation for donation records and correspondence, and on legal obligation for financial records, which we keep for six years as required by UK law. Mailing list data is deleted when you unsubscribe.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under UK GDPR you can ask to see, correct or delete the personal information we hold about you, and object to or restrict how we use it. You can also complain to the Information Commissioner's Office at ico.org.uk.",
        ],
      },
    ],
    contactLead: "Questions about this notice, or to exercise any of these rights, email",
    contactEmail: "info@returningsands.org",
  },
} as const satisfies SiteContent;
