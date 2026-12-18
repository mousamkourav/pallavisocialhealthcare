/**
 * Single source of truth for every editable block of the website.
 *
 * - `settingsSchema` / `pageSchemas` describe the fields the admin CMS shows (the admin builds its
 *   forms from these, so adding a field here makes it editable with no other admin change).
 * - `defaultSettings` / `defaultPages` are the starting content (migrated from the Wix site). The API
 *   deep-merges saved content over these defaults, so new fields always have a value.
 *
 * Field types: text, textarea, richtext, image, video, url, select, list (repeatable group), strings
 * (repeatable single line).
 */

const IMG = "/images";

/* ----------------------------------------------------------------------------- site settings */

export const settingsSchema = [
  {
    key: "brand",
    label: "Brand & SEO",
    fields: [
      { name: "siteName", label: "Organisation name", type: "text" },
      { name: "logo", label: "Logo (header & footer)", type: "image" },
      { name: "seoTitle", label: "Default browser title", type: "text" },
      { name: "seoDescription", label: "Default search description", type: "textarea" },
      { name: "ogImage", label: "Default share image (1200×630)", type: "image" },
    ],
  },
  {
    key: "announcement",
    label: "Top announcement bar",
    fields: [
      { name: "enabled", label: "Show the bar", type: "select", options: ["yes", "no"] },
      { name: "text", label: "Text", type: "text" },
      { name: "linkLabel", label: "Link label", type: "text" },
      { name: "linkHref", label: "Link URL", type: "url" },
    ],
  },
  {
    key: "nav",
    label: "Main menu",
    fields: [
      {
        name: "items",
        label: "Menu items",
        type: "list",
        itemLabel: "label",
        fields: [
          { name: "label", label: "Label", type: "text" },
          { name: "href", label: "Link URL", type: "url" },
          {
            name: "children",
            label: "Dropdown items (optional)",
            type: "list",
            itemLabel: "label",
            fields: [
              { name: "label", label: "Label", type: "text" },
              { name: "href", label: "Link URL", type: "url" },
            ],
          },
        ],
      },
      { name: "donateLabel", label: "Button label", type: "text" },
      { name: "donateHref", label: "Button link", type: "url" },
    ],
  },
  {
    key: "contact",
    label: "Contact details",
    fields: [
      { name: "email", label: "Email (footer)", type: "text" },
      { name: "supportEmail", label: "Email (Contact page)", type: "text" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "whatsapp", label: "WhatsApp number (optional, digits with country code, e.g. 919958783620)", type: "text" },
      { name: "address", label: "Address", type: "textarea" },
      { name: "mapEmbedUrl", label: "Google Maps embed URL (optional)", type: "url" },
    ],
  },
  {
    key: "social",
    label: "Social media",
    fields: [
      {
        name: "links",
        label: "Profiles",
        type: "list",
        itemLabel: "platform",
        fields: [
          { name: "platform", label: "Platform", type: "select", options: ["Facebook", "Instagram", "YouTube", "LinkedIn", "X", "WhatsApp"] },
          { name: "url", label: "Profile URL", type: "url" },
        ],
      },
    ],
  },
  {
    key: "volunteer",
    label: "Volunteer band & newsletter (above footer)",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "body", label: "Text", type: "textarea" },
      { name: "emailLabel", label: "Email field label", type: "text" },
      { name: "consentLabel", label: "Checkbox label", type: "text" },
      { name: "buttonLabel", label: "Button label", type: "text" },
      { name: "successMessage", label: "Thank-you message", type: "text" },
    ],
  },
  {
    key: "footer",
    label: "Footer",
    fields: [
      { name: "about", label: "About text", type: "textarea" },
      { name: "quickLinksHeading", label: "Quick links heading", type: "text" },
      { name: "policiesHeading", label: "Policies heading", type: "text" },
      {
        name: "policyLinks",
        label: "Policy links",
        type: "list",
        itemLabel: "label",
        help: "Create the policy pages under Pages → Custom pages, then link them here (e.g. /privacy-policy).",
        fields: [
          { name: "label", label: "Label", type: "text" },
          { name: "href", label: "Link URL", type: "url" },
        ],
      },
      { name: "contactHeading", label: "Contact heading", type: "text" },
      { name: "copyright", label: "Copyright line", type: "text" },
      { name: "credit", label: "Developer credit (optional)", type: "text" },
      { name: "creditHref", label: "Developer credit link", type: "url" },
    ],
  },
];

export const defaultSettings = {
  brand: {
    siteName: "Pallavi Social Health Care Society",
    logo: `${IMG}/brand/logo.png`,
    seoTitle: "Pallavi Social Health Care Society | Cancer Care, Awareness & Support in Bhopal",
    seoDescription:
      "Pallavi Social Health Care Society is a nonprofit in Bhopal dedicated to improving the lives of individuals affected by cancer through early detection, awareness, nutritional aid, emotional support and research collaboration.",
    ogImage: `${IMG}/brand/og-image.png`,
  },
  announcement: {
    enabled: "yes",
    text: "Be a part of the family",
    linkLabel: "Support Us",
    linkHref: "/contact-us#enquiry",
  },
  nav: {
    items: [
      { label: "Home", href: "/", children: [] },
      { label: "About Us", href: "/about-us", children: [] },
      {
        label: "Resources",
        href: "/latest-events",
        children: [
          { label: "Events", href: "/latest-events" },
          { label: "Gallery", href: "/gallery" },
          { label: "News", href: "/blogs" },
        ],
      },
      { label: "Contact Us", href: "/contact-us", children: [] },
    ],
    donateLabel: "Donate Now",
    donateHref: "/contact-us#enquiry",
  },
  contact: {
    email: "info@pallavihealthcare.in",
    supportEmail: "support@pallavisocialhealth.org",
    phone: "+91 9958783620",
    whatsapp: "",
    address: "D-63 Vishnu High Tech Society,\nBawadia Kala, Bhopal",
    mapEmbedUrl: "",
  },
  social: { links: [] },
  volunteer: {
    heading: "Want to Attend or Volunteer at an Event?",
    body: "We regularly organize medical camps, food drives, educational sessions, and research panels. Stay informed and get involved.",
    emailLabel: "Enter your email here",
    consentLabel: "Yes, subscribe me to your newsletter.",
    buttonLabel: "Subscribe",
    successMessage: "Thanks for subscribing! We’ll keep you posted about upcoming events.",
  },
  footer: {
    about:
      "We are on a mission to ensure that no one faces cancer alone. Through early diagnosis, food support, research collaboration, and awareness — we bring hope where it’s needed most.",
    quickLinksHeading: "Quick Links",
    policiesHeading: "Terms and Conditions",
    policyLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Refund Policy", href: "/refund-policy" },
      { label: "Accessibility Statement", href: "/accessibility-statement" },
    ],
    contactHeading: "Contact Us",
    copyright: "© 2025 by Pallavi Social Health Care Society.",
    credit: "Built by Vyomedge",
    creditHref: "",
  },
};

/* ----------------------------------------------------------------------------- pages */

const heroFields = [
  { name: "title", label: "Title", type: "text" },
  { name: "subtitle", label: "Subtitle", type: "text" },
  { name: "image", label: "Background image", type: "image" },
];

const seoSection = {
  key: "seo",
  label: "Search & sharing",
  fields: [
    { name: "title", label: "Browser title", type: "text" },
    { name: "description", label: "Search description", type: "textarea" },
    { name: "image", label: "Share image", type: "image" },
  ],
};

const blockWithButton = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "body", label: "Text", type: "textarea" },
  { name: "buttonLabel", label: "Button label", type: "text" },
  { name: "buttonHref", label: "Button link", type: "url" },
];

export const pageSchemas = {
  home: {
    label: "Home",
    path: "/",
    sections: [
      {
        key: "hero",
        label: "Hero (top banner)",
        fields: [
          { name: "titleLine1", label: "Title line 1", type: "text" },
          { name: "titleLine2", label: "Title line 2", type: "text" },
          { name: "tagline", label: "Tagline", type: "text" },
          { name: "body", label: "Paragraph", type: "textarea" },
          { name: "image", label: "Background image (shown while video loads)", type: "image" },
          { name: "video", label: "Background video (optional, MP4)", type: "video" },
        ],
      },
      {
        key: "stats",
        label: "Impact numbers",
        fields: [
          {
            name: "items",
            label: "Numbers",
            type: "list",
            itemLabel: "value",
            fields: [
              { name: "value", label: "Number", type: "text" },
              { name: "label", label: "Label", type: "text" },
            ],
          },
        ],
      },
      { key: "whoWeAre", label: "Who We Are (black block)", fields: blockWithButton },
      { key: "photos", label: "Mosaic photos", fields: [
        { name: "photo1", label: "Photo 1 (top middle)", type: "image" },
        { name: "photo1Alt", label: "Photo 1 description", type: "text" },
        { name: "photo2", label: "Photo 2 (left, behind Our Mission)", type: "image" },
        { name: "photo2Alt", label: "Photo 2 description", type: "text" },
        { name: "photo3", label: "Photo 3 (bottom right)", type: "image" },
        { name: "photo3Alt", label: "Photo 3 description", type: "text" },
      ] },
      {
        key: "partner",
        label: "Partner With Us (navy block)",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "intro", label: "Intro line", type: "text" },
          { name: "body", label: "Text", type: "textarea" },
          { name: "buttonLabel", label: "Button label", type: "text" },
          { name: "buttonHref", label: "Button link", type: "url" },
        ],
      },
      { key: "mission", label: "Our Mission (blue block)", fields: blockWithButton },
      {
        key: "help",
        label: "How You Can Help (green block)",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "items", label: "Bullet points", type: "strings" },
        ],
      },
      { key: "vision", label: "Our Vision (black block)", fields: blockWithButton },
      {
        key: "feature",
        label: "Feature video",
        fields: [
          { name: "titleLine1", label: "Title line 1", type: "text" },
          { name: "titleLine2", label: "Title line 2 (green)", type: "text" },
          { name: "video", label: "Video (MP4 upload or YouTube link)", type: "video" },
          { name: "poster", label: "Video cover image", type: "image" },
          { name: "caption", label: "Caption", type: "text" },
        ],
      },
      {
        key: "programs",
        label: "Upcoming Programs",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          {
            name: "items",
            label: "Program cards",
            type: "list",
            itemLabel: "title",
            fields: [
              { name: "title", label: "Title", type: "text" },
              { name: "body", label: "Description", type: "textarea" },
              { name: "icon", label: "Icon", type: "select", options: ["village", "ribbon", "care", "school", "heart", "food"] },
              { name: "accent", label: "Colour", type: "select", options: ["green", "blue", "navy"] },
              { name: "href", label: "Link (optional)", type: "url" },
            ],
          },
        ],
      },
      {
        key: "blogs",
        label: "Latest blogs",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "count", label: "How many posts to show", type: "select", options: ["3", "6"] },
          { name: "buttonLabel", label: "‘View all’ label", type: "text" },
        ],
      },
      {
        key: "events",
        label: "Latest events strip",
        fields: [
          { name: "show", label: "Show recent events on the home page", type: "select", options: ["yes", "no"] },
          { name: "heading", label: "Heading", type: "text" },
        ],
      },
      seoSection,
    ],
  },

  about: {
    label: "About Us",
    path: "/about-us",
    sections: [
      { key: "hero", label: "Hero", fields: heroFields },
      {
        key: "missionHistory",
        label: "Mission & History",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "body", label: "Text", type: "richtext" },
        ],
      },
      {
        key: "photoStrip",
        label: "Photo strip",
        fields: [
          {
            name: "items",
            label: "Photos",
            type: "list",
            itemLabel: "alt",
            fields: [
              { name: "image", label: "Photo", type: "image" },
              { name: "alt", label: "Description", type: "text" },
            ],
          },
        ],
      },
      {
        key: "whatWeDo",
        label: "What We Do",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "image", label: "Photo", type: "image" },
          {
            name: "items",
            label: "Items",
            type: "list",
            itemLabel: "title",
            fields: [
              { name: "emoji", label: "Emoji", type: "text" },
              { name: "title", label: "Title", type: "text" },
              { name: "body", label: "Text", type: "textarea" },
            ],
          },
        ],
      },
      {
        key: "coreValues",
        label: "Our Core Values",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "image", label: "Photo", type: "image" },
          {
            name: "items",
            label: "Values",
            type: "list",
            itemLabel: "title",
            fields: [
              { name: "title", label: "Title", type: "text" },
              { name: "body", label: "Text", type: "textarea" },
            ],
          },
        ],
      },
      {
        key: "team",
        label: "Team (optional)",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          {
            name: "members",
            label: "Members",
            type: "list",
            itemLabel: "name",
            fields: [
              { name: "photo", label: "Photo", type: "image" },
              { name: "name", label: "Name", type: "text" },
              { name: "role", label: "Role", type: "text" },
            ],
          },
        ],
      },
      {
        key: "partners",
        label: "Partners",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "body", label: "Text", type: "textarea" },
          {
            name: "logos",
            label: "Partner logos",
            type: "list",
            itemLabel: "name",
            fields: [
              { name: "image", label: "Logo", type: "image" },
              { name: "name", label: "Name", type: "text" },
              { name: "href", label: "Website (optional)", type: "url" },
            ],
          },
        ],
      },
      seoSection,
    ],
  },

  events: {
    label: "Events",
    path: "/latest-events",
    sections: [
      { key: "hero", label: "Hero", fields: heroFields },
      {
        key: "listing",
        label: "Event listing",
        fields: [
          { name: "upcomingHeading", label: "Upcoming heading", type: "text" },
          { name: "pastHeading", label: "Past heading", type: "text" },
          { name: "emptyText", label: "Text when no upcoming events", type: "textarea" },
        ],
      },
      {
        key: "programs",
        label: "Program sections (below events)",
        fields: [
          {
            name: "items",
            label: "Programs",
            type: "list",
            itemLabel: "heading",
            fields: [
              { name: "heading", label: "Heading", type: "text" },
              { name: "intro", label: "Intro", type: "textarea" },
              { name: "listHeading", label: "List heading", type: "text" },
              { name: "bullets", label: "Bullet points", type: "strings" },
              {
                name: "images",
                label: "Photos",
                type: "list",
                itemLabel: "alt",
                fields: [
                  { name: "image", label: "Photo", type: "image" },
                  { name: "alt", label: "Description", type: "text" },
                ],
              },
            ],
          },
        ],
      },
      seoSection,
    ],
  },

  gallery: {
    label: "Gallery",
    path: "/gallery",
    sections: [
      { key: "hero", label: "Hero", fields: heroFields },
      {
        key: "intro",
        label: "Intro",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "body", label: "Text (optional)", type: "textarea" },
          { name: "allLabel", label: "‘All photos’ filter label", type: "text" },
        ],
      },
      seoSection,
    ],
  },

  blogs: {
    label: "News / Blogs",
    path: "/blogs",
    sections: [
      { key: "hero", label: "Hero", fields: heroFields },
      {
        key: "intro",
        label: "Intro",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "body", label: "Text", type: "textarea" },
        ],
      },
      seoSection,
    ],
  },

  contact: {
    label: "Contact Us",
    path: "/contact-us",
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          { name: "title", label: "Title (first word)", type: "text" },
          { name: "titleAccent", label: "Title (green word)", type: "text" },
          { name: "subtitle", label: "Subtitle", type: "text" },
          { name: "image", label: "Background image", type: "image" },
        ],
      },
      {
        key: "enquiry",
        label: "Enquiry form",
        fields: [
          { name: "heading", label: "Heading", type: "text" },
          { name: "body", label: "Text", type: "textarea" },
          { name: "buttonLabel", label: "Button label", type: "text" },
          { name: "successMessage", label: "Thank-you message", type: "text" },
        ],
      },
      seoSection,
    ],
  },
};

/* ----------------------------------------------------------------------------- default page content */

export const defaultPages = {
  home: {
    hero: {
      titleLine1: "Social Healthcare",
      titleLine2: "Society",
      tagline: "Fighting Cancer with Compassion, Care & Community",
      body: "Pallavi Social Health Care Society is a nonprofit organization dedicated to improving the lives of individuals affected by cancer — supporting patients, raising awareness, encouraging research, and restoring dignity in the fight against cancer.",
      image: `${IMG}/hero/home-hero-meal-distribution.jpg`,
      video: "/media/home-hero-loop.mp4",
    },
    stats: {
      items: [
        { value: "500+", label: "Cancer Screening Camps Conducted" },
        { value: "50K+", label: "Nutritional Meals Provided to Patients" },
        { value: "12+", label: "Volunteer Oncologists and Health Experts Engaged" },
        { value: "200", label: "Villages Reached with Awareness & Support" },
      ],
    },
    whoWeAre: {
      heading: "Who We Are",
      body: "Pallavi Social Health Care Society is a nonprofit organization working to bridge the gap in cancer care and awareness — through screening camps, patient support, research collaboration and public education, especially in rural and underserved communities.",
      buttonLabel: "Read More",
      buttonHref: "/about-us",
    },
    photos: {
      photo1: `${IMG}/home/inaugural-ceremony-stage.jpg`,
      photo1Alt: "Guests on stage at the inaugural ceremony of a cancer research conference",
      photo2: `${IMG}/home/conference-team-group.jpg`,
      photo2Alt: "Doctors and volunteers posing together at a cancer conference",
      photo3: `${IMG}/home/meal-service-shelter.jpg`,
      photo3Alt: "Volunteers serving meals under the community kitchen shelter",
    },
    partner: {
      heading: "Partner With Us",
      intro: "Let’s create a cancer-free future — together.",
      body: "We welcome partnerships with hospitals, diagnostic centers, researchers, CSR programs, and public health institutions to co-host campaigns and drives.",
      buttonLabel: "Support Us",
      buttonHref: "/contact-us#enquiry",
    },
    mission: {
      heading: "Our Mission",
      body: "To ensure equitable cancer care for all by bridging gaps in early detection, treatment support, food security, awareness and medical research — especially in underserved communities.",
      buttonLabel: "Read More",
      buttonHref: "/about-us",
    },
    help: {
      heading: "How You Can Help",
      items: [
        "Become a Volunteer in our cancer awareness drives",
        "Sponsor meals or medicines for patients undergoing treatment",
        "Donate to fund mobile screening camps and research projects",
        "Spread the word and advocate for early detection",
      ],
    },
    vision: {
      heading: "Our Vision",
      body: "A world where no one suffers or dies needlessly from cancer due to lack of access, awareness, or affordability.",
      buttonLabel: "Read More",
      buttonHref: "/about-us",
    },
    feature: {
      titleLine1: "Social Healthcare",
      titleLine2: "Society",
      video: "/media/community-meal-programme.mp4",
      poster: "/media/community-meal-programme-poster.jpg",
      caption: "Volunteers serving meals to patients and families at one of our community meal programmes.",
    },
    programs: {
      heading: "Upcoming Programs",
      items: [
        { title: "Rural Health Outreach", body: "Mobile cancer screening vans and awareness camps in rural villages with no diagnostic infrastructure.", icon: "village", accent: "green", href: "" },
        { title: "Women’s Cancer Wellness Program", body: "Focus on breast and cervical cancer education, screenings, and nutrition support for women.", icon: "ribbon", accent: "blue", href: "" },
        { title: "Cancer Care for Seniors", body: "Palliative care guidance, free checkups, and medicine distribution for elderly cancer patients.", icon: "care", accent: "navy", href: "" },
        { title: "Cancer Education in Schools", body: "Early education on lifestyle, diet, and symptoms to promote long-term cancer prevention.", icon: "school", accent: "blue", href: "" },
      ],
    },
    blogs: { heading: "Blogs", count: "3", buttonLabel: "View More" },
    events: { show: "no", heading: "Recent Events" },
    seo: { title: "", description: "", image: "" },
  },

  about: {
    hero: {
      title: "About",
      subtitle: "Fighting Cancer with Care, Compassion & Commitment",
      image: `${IMG}/hero/about-hero-community-kitchen.jpg`,
    },
    missionHistory: {
      heading: "Mission & History",
      body:
        "<p>Pallavi Social Health Care Society is a nonprofit organization dedicated to improving the lives of individuals affected by cancer. Founded with a deep sense of purpose, our mission is to ensure that no one faces cancer alone — regardless of their social or economic background. We work tirelessly to bridge the gap between cancer care access and those in need, especially in rural and underserved communities.</p>" +
        "<p>Our initiatives focus on early detection, awareness, emotional support, nutritional aid, and research collaboration, aiming to reduce the suffering caused by cancer and improve survival rates. What began as a small initiative has grown into a movement — powered by volunteers, doctors, researchers, and community partners — all united by the belief that hope and healing should be available to everyone.</p>",
    },
    photoStrip: {
      items: [
        { image: `${IMG}/about/awareness-talk-speaker.jpg`, alt: "A speaker addressing an audience at an awareness session" },
        { image: `${IMG}/hero/about-hero-community-kitchen.jpg`, alt: "Volunteers and students standing at the community meal counter" },
        { image: `${IMG}/about/meal-distribution-volunteer.jpg`, alt: "A volunteer serving food to patients’ families" },
        { image: `${IMG}/about/community-gathering-seated.jpg`, alt: "Community members seated together during an outreach programme" },
        { image: `${IMG}/hero/home-hero-meal-distribution.jpg`, alt: "Women in masks receiving meals at a food distribution" },
      ],
    },
    whatWeDo: {
      heading: "What We Do",
      image: `${IMG}/hero/about-hero-community-kitchen.jpg`,
      items: [
        { emoji: "🎗️", title: "Cancer Awareness Campaigns", body: "We organize large-scale awareness drives in urban and rural areas to educate people about cancer symptoms, screening, myths, and prevention." },
        { emoji: "🧪", title: "Support Cancer Research", body: "We collaborate with hospitals, institutions, and researchers to support ongoing studies in early detection, treatment advancements, and patient care models." },
        { emoji: "🍲", title: "Food & Nutrition Support for Patients", body: "We provide free meals and nutrition kits to patients undergoing treatment — ensuring that no one fights cancer on an empty stomach." },
        { emoji: "🎤", title: "Organize Medical Conferences & Seminars", body: "We conduct conferences with oncologists, researchers, and public health professionals to spread knowledge and improve care frameworks." },
        { emoji: "🧠", title: "Patient Counseling & Emotional Support", body: "Fighting cancer goes beyond physical health. We offer mental wellness programs, group sessions, and personalized counseling." },
      ],
    },
    coreValues: {
      heading: "Our Core Values",
      image: `${IMG}/about/inaugural-ceremony-felicitation.jpg`,
      items: [
        { title: "Compassion", body: "We believe in serving every patient and family with dignity, love, and humanity." },
        { title: "Access", body: "We strive to bring critical cancer care services to those who are often ignored by mainstream healthcare systems." },
        { title: "Awareness", body: "We champion health education as the first step to cancer prevention and early diagnosis." },
        { title: "Transparency", body: "We uphold integrity and accountability in everything we do — from donations to decision-making." },
      ],
    },
    team: { heading: "Our Team", members: [] },
    partners: {
      heading: "Partners",
      body: "You can be the reason someone survives cancer.\nWhether you’re a medical professional, donor, survivor, caregiver, student, or concerned citizen — your time, resources, and voice can make a lasting difference.",
      logos: [],
    },
    seo: {
      title: "About Us",
      description: "Learn about Pallavi Social Health Care Society — our mission and history, what we do for cancer patients, and the core values that guide our work in Bhopal and rural Madhya Pradesh.",
      image: `${IMG}/hero/about-hero-community-kitchen.jpg`,
    },
  },

  events: {
    hero: {
      title: "Events",
      subtitle: "Camps, awareness drives, trainings and conferences",
      image: `${IMG}/gallery/2025-07-26_1.45.13-pm.jpg`,
    },
    listing: {
      upcomingHeading: "Upcoming Events",
      pastHeading: "Past Events",
      emptyText: "No upcoming events are scheduled right now. Subscribe below or contact us to volunteer at our next camp.",
    },
    programs: {
      items: [
        {
          heading: "Women’s Cancer & Wellness Program",
          intro: "Holistic care for women of all ages — breast and cervical cancer awareness and screening, along with maternal wellness and nutrition.",
          listHeading: "Focus areas",
          bullets: [
            "Free breast examination and cervical screening camps",
            "Nutrition support for mothers, infants, and young children",
            "Education on self-examination, HPV prevention, and menstrual hygiene",
            "Antenatal and postnatal nutrition kits for expecting and new mothers",
            "Support for widows and women battling cancer without family aid",
          ],
          images: [
            { image: `${IMG}/about/meal-distribution-volunteer.jpg`, alt: "A volunteer serving food to patients’ families" },
            { image: `${IMG}/hero/about-hero-community-kitchen.jpg`, alt: "Volunteers at the community meal counter" },
          ],
        },
        {
          heading: "Cancer Care for Elders",
          intro: "Older adults face distinct challenges during cancer treatment. Our Elderly Cancer Care Initiative makes sure age, mobility or money never leave them behind.",
          listHeading: "Services",
          bullets: [
            "Free geriatric cancer check-ups and health assessments",
            "Home visits and palliative care support for terminally ill patients",
            "Emotional counseling for patients and caregivers",
            "Support circles for grief management and life after diagnosis",
          ],
          images: [],
        },
        {
          heading: "Cancer Education in Schools",
          intro: "Prevention starts with education. We raise awareness among young people about healthy habits and early warning signs.",
          listHeading: "Key activities",
          bullets: [
            "Age-appropriate cancer awareness sessions for students",
            "Hygiene and lifestyle education to reduce risk factors (e.g., tobacco, diet)",
            "Menstrual health and hygiene awareness for adolescent girls",
            "Mental wellness workshops to support emotional resilience",
            "First aid and cancer care awareness for teachers and staff",
          ],
          images: [{ image: `${IMG}/about/awareness-talk-speaker.jpg`, alt: "A speaker addressing students at an awareness session" }],
        },
      ],
    },
    seo: {
      title: "Events",
      description: "Upcoming and past cancer screening camps, awareness drives, nursing trainings and medical conferences by Pallavi Social Health Care Society.",
      image: "",
    },
  },

  gallery: {
    hero: { title: "Gallery", subtitle: "Moments from our camps, drives and outreach", image: `${IMG}/gallery/2025-07-26_1.45.13-pm.jpg` },
    intro: { heading: "Gallery", body: "", allLabel: "All" },
    seo: {
      title: "Gallery",
      description: "Photos from Pallavi Social Health Care Society’s cancer screening camps, awareness drives, food distribution and rural outreach.",
      image: "",
    },
  },

  blogs: {
    hero: { title: "News", subtitle: "Stories and updates from our work", image: `${IMG}/hero/home-hero-meal-distribution.jpg` },
    intro: {
      heading: "Blogs",
      body: "Stories and updates from our cancer awareness and support work — from village health camps to survivor journeys.",
    },
    seo: { title: "News & Blogs", description: "Stories and updates from Pallavi Social Health Care Society’s cancer awareness and support work.", image: "" },
  },

  contact: {
    hero: {
      title: "Contact",
      titleAccent: "Us",
      subtitle: "Let’s Fight Cancer Together — One Message, One Volunteer, One Partnership at a Time",
      image: `${IMG}/hero/contact-hero-meal-service.jpg`,
    },
    enquiry: {
      heading: "Enquiry Form",
      body: "We’re here to help, listen, and collaborate.\nWhether you’re a cancer patient in need, a volunteer willing to serve, a donor looking to contribute, or a partner exploring collaboration — your voice matters.\n\nReach out to us. Together, we can save lives and restore hope.",
      buttonLabel: "Submit",
      successMessage: "Thank you! Your message has been received. We’ll get back to you soon.",
    },
    seo: {
      title: "Contact Us",
      description: "Contact Pallavi Social Health Care Society in Bhopal — whether you are a cancer patient in need, a volunteer, a donor or a partner.",
      image: `${IMG}/hero/contact-hero-meal-service.jpg`,
    },
  },
};

export const pageKeys = Object.keys(pageSchemas);

/** Deep-merge saved content over defaults. Arrays from `saved` replace defaults entirely. */
export function mergeContent(defaults, saved) {
  if (saved === undefined || saved === null) return structuredClone(defaults);
  if (Array.isArray(defaults) || Array.isArray(saved)) return Array.isArray(saved) ? saved : structuredClone(defaults);
  if (typeof defaults === "object" && defaults !== null && typeof saved === "object") {
    const out = {};
    for (const k of new Set([...Object.keys(defaults), ...Object.keys(saved)])) {
      out[k] = mergeContent(defaults[k], saved[k]);
    }
    return out;
  }
  return saved;
}
