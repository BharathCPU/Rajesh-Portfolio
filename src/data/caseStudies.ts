export interface CaseStudyData {
  slug: string;
  index: string;
  title: string;
  summary: string;
  metaHtml: string;
  heroImage: string;
  heroAlt: string;
  figFit: boolean;
  facts: { className: string; label: string; valueHtml: string }[];
  chapters: {
    className: string;
    heading: string;
    copy: string;
    figureClass: string;
    image: string;
    alt: string;
    tags: { href: string; label: string }[];
  }[];
  result: { num: string; unit: string; heading: string; copy: string };
  next: { slug: string; title: string } | null;
}

export const CASE_STUDIES: Record<string, CaseStudyData> = {
  "samay": {
    "slug": "samay",
    "index": "15 / 46",
    "title": "Samay",
    "summary": "An iOS app that helps people in India book the right doctor and skip the waiting room.",
    "metaHtml": "Healthcare<br />Case study · 40 screens",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/samay/hero.webp",
    "heroAlt": "The Samay app on three phones",
    "figFit": true,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Samay<span>Healthcare app</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Solo UX/UI designer<span>Research, flows, visual design, prototype</span>"
      },
      {
        "className": "",
        "label": "Discipline",
        "valueHtml": "UI/UX design · Figma"
      },
      {
        "className": "",
        "label": "Screens",
        "valueHtml": "40+"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "iOS · English &amp; Hindi<span>2026</span>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "The brief was to design an iOS app for booking and accessing doctor consultations in an innovative way, with a high-fidelity clickable prototype for one prioritised flow. Focusing on users in India, two moments kept coming up: not knowing which doctor to see, and losing hours at the clinic even with a booking.",
        "figureClass": "ch-im img-fit rv",
        "image": "/wp-content/themes/ashish/assets/img/w/samay/thumb.webp",
        "alt": "Samay app screens",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "Research, app store reviews and three personas pointed to one idea: describe how you feel, get the right doctor, don’t wait at the clinic. People speak or type their symptoms in English or Hindi and get a suggested specialist with a reason, never a diagnosis. A live visit card shows the doctor’s delay, your token and when to leave home, a ₹200 refundable booking fee replaces full prepayment, and warning signs route straight to emergency help on 112.",
        "figureClass": "ch-im img-fit rv",
        "image": "/wp-content/themes/ashish/assets/img/w/samay/cs-14-design-decisions.webp",
        "alt": "Samay: design decisions",
        "tags": [
          {
            "href": "/services/#brand-motion",
            "label": "UI/UX"
          },
          {
            "href": "/works/",
            "label": "Figma"
          }
        ]
      }
    ],
    "result": {
      "num": "40",
      "unit": "screens, in English and Hindi",
      "heading": "The result",
      "copy": ""
    },
    "next": null
  },
  "orvel": {
    "slug": "orvel",
    "index": "16 / 46",
    "title": "Orvel",
    "summary": "An independent brand and digital studio wanted a site that behaves like its work.",
    "metaHtml": "Agency<br />Custom code · 6 pages",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/orvel/hero.webp",
    "heroAlt": "The Orvel website on a laptop and a phone",
    "figFit": false,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Orvel<span>Agency website</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Design and development<span>Web design, UI/UX</span>"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "Custom code"
      },
      {
        "className": "",
        "label": "Pages",
        "valueHtml": "6"
      },
      {
        "className": "",
        "label": "Live site",
        "valueHtml": "<a class=\"tl\" href=\"https://orvel.visuvate.com/\" target=\"_blank\" rel=\"noopener\">orvel.visuvate.com</a>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "Founders and marketing teams needed to see real projects, what the studio makes, who is on the floor in two cities and how to start, without the usual wall of agency adjectives or a template that could belong to anyone.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "Let the work lead and keep the page quiet. The hero is a close-up portrait that responds like liquid under the pointer, the studio reel opens out of the statement, and sixteen projects sit in a pinned deck with each client name set in its own typeface. Services turn on a capability drum, the journal is a magazine that turns its pages, and the two cities share one split scene with live clocks.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": [
          {
            "href": "/services/#websites",
            "label": "Web design"
          },
          {
            "href": "/services/#redesign",
            "label": "Development"
          },
          {
            "href": "/works/",
            "label": "Custom code"
          }
        ]
      }
    ],
    "result": {
      "num": "6",
      "unit": "pages, designed and built",
      "heading": "The result",
      "copy": ""
    },
    "next": null
  },
  "averleigh": {
    "slug": "averleigh",
    "index": "17 / 46",
    "title": "Averleigh",
    "summary": "",
    "metaHtml": "Sports<br />Framer · 7 pages",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/averleigh/hero.webp",
    "heroAlt": "The Averleigh website on a laptop and a phone",
    "figFit": false,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Averleigh<span>Sports website</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Design and development<span>Web design, UI/UX</span>"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "Framer"
      },
      {
        "className": "",
        "label": "Pages",
        "valueHtml": "7"
      },
      {
        "className": "",
        "label": "Live site",
        "valueHtml": "<a class=\"tl\" href=\"https://averleigh.visuvate.com/\" target=\"_blank\" rel=\"noopener\">averleigh.visuvate.com</a>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "It had to feel current and calm, never like an old club brochure.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "I set General Sans large and tight on a light stone page, with cinematic photography and hairline detail. An estate-plan hole viewer opens each of the eighteen holes, visiting and membership run as short enquiries, and the House, the Golf Studio and contact each get a page of their own.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": [
          {
            "href": "/services/#websites",
            "label": "Web design"
          },
          {
            "href": "/services/#redesign",
            "label": "Development"
          },
          {
            "href": "/works/",
            "label": "Framer"
          }
        ]
      }
    ],
    "result": {
      "num": "7",
      "unit": "pages, designed and built",
      "heading": "The result",
      "copy": ""
    },
    "next": null
  },
  "norholm-freight": {
    "slug": "norholm-freight",
    "index": "18 / 46",
    "title": "Norholm Freight",
    "summary": "A Felixstowe freight forwarder running containers since 1974 had a site that said little about price or progress.",
    "metaHtml": "Corporate<br />Framer · 7 pages",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/norholm-freight/hero.webp",
    "heroAlt": "The Norholm Freight website on a laptop and a phone",
    "figFit": false,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Norholm Freight<span>Corporate website</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Design and development<span>Web design, UI/UX</span>"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "Framer"
      },
      {
        "className": "",
        "label": "Pages",
        "valueHtml": "7"
      },
      {
        "className": "",
        "label": "Live site",
        "valueHtml": "<a class=\"tl\" href=\"https://norholm.visuvate.com/\" target=\"_blank\" rel=\"noopener\">norholm.visuvate.com</a>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "Importers wanted a rate they could trust, sailing cut-offs they could plan around and a way to follow a box without phoning the desk, all from one team and not a queue.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "The hero is a live sentence: pick a container, a load port and a destination and the rate and next cut-off update in place over aerial terminal photography. Services, a filterable sailings table, a three-step rate request and a container tracker sit behind it in a calm, large-type layout.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": [
          {
            "href": "/services/#websites",
            "label": "Web design"
          },
          {
            "href": "/services/#redesign",
            "label": "Development"
          },
          {
            "href": "/works/",
            "label": "Framer"
          }
        ]
      }
    ],
    "result": {
      "num": "7",
      "unit": "pages, designed and built",
      "heading": "The result",
      "copy": ""
    },
    "next": null
  },
  "upwell": {
    "slug": "upwell",
    "index": "19 / 46",
    "title": "Upwell",
    "summary": "A growth agency that makes the creative and buys the media wanted a site that proves both at once.",
    "metaHtml": "Agency<br />Astro · 5 pages",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/upwell/hero.webp",
    "heroAlt": "The Upwell website on a laptop and a phone",
    "figFit": false,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Upwell<span>Agency website</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Design and development<span>Web design, UI/UX</span>"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "Astro"
      },
      {
        "className": "",
        "label": "Pages",
        "valueHtml": "5"
      },
      {
        "className": "",
        "label": "Live site",
        "valueHtml": "<a class=\"tl\" href=\"https://upwell.visuvate.com/\" target=\"_blank\" rel=\"noopener\">upwell.visuvate.com</a>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "Buyers spending £50k to £1.5m a month needed to see real ads, the result each one produced, what the work costs and who does it, without wading through an agency template of logos and adjectives.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "Show the work as the ad. The hero is a story player with the headline crossing it, case studies open on the ad formats with the result in mono, the studio line resolves from a knockout that reads one room, and a pinned scene cuts forty-two hooks to the three that won. Services run as one plan with a bar sized by price, the fee is a slider that prices a month of spend, and the contact form is a sentence that finishes itself.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": [
          {
            "href": "/services/#websites",
            "label": "Web design"
          },
          {
            "href": "/services/#redesign",
            "label": "Development"
          },
          {
            "href": "/works/",
            "label": "Astro"
          }
        ]
      }
    ],
    "result": {
      "num": "5",
      "unit": "pages, designed and built",
      "heading": "The result",
      "copy": ""
    },
    "next": null
  },
  "stillroom": {
    "slug": "stillroom",
    "index": "21 / 46",
    "title": "Stillroom",
    "summary": "Stillroom is a website for a therapy practice in Stockbridge, Edinburgh.",
    "metaHtml": "Healthcare<br />Framer · 8 pages",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/stillroom/hero.webp",
    "heroAlt": "The Stillroom website on a laptop and a phone",
    "figFit": false,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Stillroom<span>Healthcare website</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Design and development<span>Web design, UI/UX</span>"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "Framer"
      },
      {
        "className": "",
        "label": "Pages",
        "valueHtml": "8"
      },
      {
        "className": "",
        "label": "Live site",
        "valueHtml": "<a class=\"tl\" href=\"https://stillroom.visuvate.com/\" target=\"_blank\" rel=\"noopener\">stillroom.visuvate.com</a>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "People looking for therapy are often overwhelmed before they begin. The brief: make the practice feel calm and human, show who the therapists are and what a session costs, and make the first step a short, free call.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "I built it bright and quiet: paper, moss and sky with one sorrel accent, one family of type with an italic reserved for a few words, and a photographic set shot in open air and sunlit rooms. Motion follows a slow breath, and every section answers one question a new client asks. Built in Framer.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": [
          {
            "href": "/services/#websites",
            "label": "Web design"
          },
          {
            "href": "/services/#redesign",
            "label": "Development"
          },
          {
            "href": "/works/",
            "label": "Framer"
          }
        ]
      }
    ],
    "result": {
      "num": "8",
      "unit": "pages, designed and built",
      "heading": "The site",
      "copy": ""
    },
    "next": null
  },
  "tubwell": {
    "slug": "tubwell",
    "index": "25 / 46",
    "title": "Tubwell",
    "summary": "",
    "metaHtml": "eCommerce<br />WordPress · 5 pages",
    "heroImage": "/wp-content/themes/ashish/assets/img/w/tubwell/hero.webp",
    "heroAlt": "The Tubwell website on a laptop and a phone",
    "figFit": false,
    "facts": [
      {
        "className": "brief",
        "label": "Project",
        "valueHtml": "Tubwell<span>E-commerce website</span>"
      },
      {
        "className": "",
        "label": "Role",
        "valueHtml": "Design and development<span>Web design, UI/UX</span>"
      },
      {
        "className": "",
        "label": "Platform",
        "valueHtml": "WordPress"
      },
      {
        "className": "",
        "label": "Pages",
        "valueHtml": "5"
      },
      {
        "className": "",
        "label": "Live site",
        "valueHtml": "<a class=\"tl\" href=\"https://tubwell.visuvate.com/\" target=\"_blank\" rel=\"noopener\">tubwell.visuvate.com</a>"
      }
    ],
    "chapters": [
      {
        "className": "ch ch-a",
        "heading": "The brief",
        "copy": "Most grooming sites hide prices behind stock photos, so the brief was a cheerful, honest site that shows both.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": []
      },
      {
        "className": "ch ch-b2",
        "heading": "My approach",
        "copy": "I built Tubwell around price tags, a groom card and house rules. Prices hang on tags by dog size, every pet gets a card with its coat, cut and notes, and a soft pastel palette with hand-lettered touches keeps the tone playful. It runs on WordPress with Elementor, so the team can edit it.",
        "figureClass": "",
        "image": "",
        "alt": "",
        "tags": [
          {
            "href": "/services/#websites",
            "label": "Web design"
          },
          {
            "href": "/services/#redesign",
            "label": "Development"
          },
          {
            "href": "/works/",
            "label": "WordPress"
          }
        ]
      }
    ],
    "result": {
      "num": "5",
      "unit": "pages, designed and built",
      "heading": "The result",
      "copy": ""
    },
    "next": null
  }
};
