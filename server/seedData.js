/**
 * Starting content for the collections, migrated from the Wix site and the recovered photo archive.
 * Inserted once, the first time the API runs against an empty database. After that, everything is
 * edited in the admin CMS.
 */

const IMG = "/images";

export const seedEvents = [
  {
    title: "Nursing Awareness & Training at Jainamshree Multispeciality Hospital",
    slug: "nursing-awareness-training-jainamshree-hospital",
    startDate: "2023-01-22",
    location: "Jainam Shri Multispeciality Hospital, Bhopal",
    summary: "A cancer awareness programme and training for hospital nursing staff on early detection, patient care and follow-up guidance.",
    highlights: [
      "Conducted a Nursing Cancer Awareness Program for healthcare staff.",
      "Provided training sessions on early detection and care for cancer patients.",
      "Focused on breast, cervical, and oral cancer awareness.",
      "Educated participants on patient guidance and follow-up care.",
      "Strengthened local healthcare support at Jainam Shri Multispeciality Hospital, Bhopal.",
    ],
    coverImage: `${IMG}/gallery/2025-10-11_20.38.36.jpg`,
    images: [
      `${IMG}/gallery/2025-10-11_20.38.36.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.37.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.38.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.40.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.41.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.42.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.43.jpg`,
      `${IMG}/gallery/2025-10-11_20.38.44.jpg`,
    ].map((url) => ({ url, caption: "" })),
  },
  {
    title: "4th MPCCON – Annual Madhya Pradesh Cancer Conclave",
    slug: "mpccon-2025",
    startDate: "2025-07-12",
    endDate: "2025-07-13",
    location: "Indore",
    summary: "The annual Madhya Pradesh Cancer Conclave, held under the aegis of the Cancer Research and Statistic Foundation.",
    highlights: [
      "Held under the aegis of the Cancer Research and Statistic Foundation and supported by SoMes Research & Health Organization.",
      "Program Convener: Dr. Rajesh Patidar. Co-Conveners: Dr. Vikas Asati and Dr. Akash Tiwari (Medical Oncology, Indore).",
    ],
    coverImage: `${IMG}/events/mpccon-2025-save-the-date.jpg`,
    images: [
      { url: `${IMG}/events/mpccon-2025-save-the-date.jpg`, caption: "Save the date" },
      { url: `${IMG}/events/mpccon-2025-session.jpg`, caption: "A speaker presenting at MPCCON 2025" },
      { url: `${IMG}/events/mpccon-2025-hall.jpg`, caption: "The conference hall" },
    ],
  },
  {
    title: "Mega Free Health Camp, Sohagpur",
    slug: "sohagpur-free-health-camp-2025",
    startDate: "2025-04-17",
    time: "11:00 am – 4:00 pm",
    location: "Mangal Bhavan, Sohagpur",
    summary: "A free multi-speciality health camp organised by Sagar Multispeciality Hospital in association with the Lioness Club, Sohagpur.",
    highlights: [],
    coverImage: `${IMG}/events/sohagpur-free-health-camp-2025-banner.jpg`,
    images: [
      { url: `${IMG}/events/sohagpur-free-health-camp-2025-banner.jpg`, caption: "Camp banner" },
      { url: `${IMG}/events/sohagpur-free-health-camp-2025-felicitation.jpg`, caption: "A doctor being felicitated at the camp" },
    ],
  },
  {
    title: "Advances in Cancer Research and Treatment 2024",
    slug: "advances-in-cancer-research-and-treatment-2024",
    startDate: "2024-12-14",
    endDate: "2024-12-15",
    location: "Bhopal",
    summary: "A two-day conference with Jawaharlal Nehru Cancer Hospital & Research Centre, Bhopal.",
    highlights: [
      "Held under the aegis of the Cancer Research and Statistic Foundation, with Jawaharlal Nehru Cancer Hospital & Research Centre, Bhopal.",
      "Program Convenor: Dr. Srikant Tiwari, Consultant Medical Oncologist.",
    ],
    coverImage: `${IMG}/events/advances-cancer-research-2024-lamp-lighting.jpg`,
    images: [
      { url: `${IMG}/events/advances-cancer-research-2024-save-the-date.jpg`, caption: "Save the date" },
      { url: `${IMG}/events/advances-cancer-research-2024-lamp-lighting.jpg`, caption: "Lamp lighting at the inaugural ceremony" },
    ],
  },
  {
    title: "Bhopal Oncology Update 1",
    slug: "bhopal-oncology-update-2023",
    startDate: "2023-12-23",
    endDate: "2023-12-24",
    location: "Courtyard by Marriott, Bhopal",
    summary: "An oncology update meeting for clinicians in Bhopal.",
    highlights: ["Organising Secretary: Dr. Shyam Agrawal, Director – Medical Oncology, Navodaya Cancer Hospital, Bhopal."],
    coverImage: `${IMG}/events/bhopal-oncology-update-2023-talk.jpg`,
    images: [
      { url: `${IMG}/events/bhopal-oncology-update-2023-talk.jpg`, caption: "Dr. Srikant Tiwari speaking" },
      { url: `${IMG}/events/bhopal-oncology-update-2023-stage.jpg`, caption: "On stage" },
    ],
  },
];

/*
 * Blog posts keep their original Wix URLs (/post/<slug>) so existing links and search results still work.
 * The article text below follows the structure and points of the Wix originals; paste the exact
 * wording from Wix in Admin → Blog if it should match word for word.
 */
export const seedPosts = [
  {
    title: "The Power of a Simple Test – How Early Cancer Screening Saves Lives",
    slug: "your-prayers-can-help-keep-families-together",
    publishedAt: "2025-07-26",
    excerpt: "A test done at the right time can be the difference between life and loss. Here is why we take screening to the villages.",
    coverImage: `${IMG}/hero/home-hero-meal-distribution.jpg`,
    body: `
<p>When it comes to cancer, timing is everything. A simple test done at the right time can be the difference between life and loss. Yet many people in rural and underserved parts of India never get that chance, because they don’t know early screening exists. At Pallavi Social Health Care Society, we bring screening to people who cannot reach a hospital.</p>
<h2>Why Early Detection Matters</h2>
<p>Cancer often shows no symptoms until it is advanced. Caught early, many cancers are treatable — and curable.</p>
<ul>
<li><strong>Breast cancer</strong> detected early has a survival rate of over 90%.</li>
<li><strong>Cervical cancer</strong> can be stopped before it develops, through Pap smears.</li>
<li><strong>Oral cancer</strong>, common in India because of tobacco use, can be spotted with a 5-minute examination.</li>
</ul>
<h2>Bringing Screenings to the Forgotten Corners</h2>
<p>In 2024 we ran more than 50 mobile screening camps across Madhya Pradesh and Chhattisgarh, with trained medical teams, on-the-spot breast and cervical screening, oral examinations with portable lights, awareness sessions in local dialects, and referrals to cancer centres.</p>
<h2>A Village Woman’s Story</h2>
<p>Sarla Devi, 38, a mother of three with no symptoms, came to one of our camps. Her cervical screening found early signs of cancer. She is now in treatment and her doctors expect a full recovery. “If you hadn’t come to our village, I wouldn’t have gone to the city until it was too late.”</p>
<h2>Busting the Myths</h2>
<p>Our volunteers address the myths that keep people away: that cancer is a death sentence, that only old people get it, that tests are painful or dangerous, and that feeling fine means you don’t need a check-up. Screening is simple, quick and painless.</p>
<h2>How You Can Be Part of This Mission</h2>
<ul>
<li>Sponsor a village camp — ₹10,000 can reach more than 100 people.</li>
<li>Help print awareness material in local languages.</li>
<li>Volunteer for our awareness work.</li>
<li>Share this blog.</li>
</ul>
<h2>Our Goal: Early Tests. Early Hope.</h2>
<p>We want cancer caught at Stage 1, not Stage 4 — and with your support, that future is possible.</p>`,
  },
  {
    title: "Early Detection Saves Lives – Why Cancer Awareness Matters in Rural India",
    slug: "summer-camps-need-our-prayers",
    publishedAt: "2025-07-26",
    excerpt: "Late diagnosis, limited access and low awareness hit rural communities hardest. Early detection is our strongest tool.",
    coverImage: `${IMG}/hero/home-hero-meal-distribution.jpg`,
    body: `
<p>Cancer affects people everywhere in India, but rural and underserved communities suffer more because of late diagnosis, limited access to healthcare and low awareness. Early detection is the strongest tool we have — and it is at the heart of our rural outreach, awareness and screening work.</p>
<h2>Why Is Cancer Often Detected Late in Rural Areas?</h2>
<p>Many myths delay diagnosis and treatment:</p>
<ul><li>Cancer is contagious</li><li>It is always fatal</li><li>It only affects older people</li><li>Traditional remedies can cure it</li></ul>
<h2>What We’re Doing to Change the Narrative</h2>
<ul>
<li>Mobile screening camps for breast, cervical and oral cancer.</li>
<li>Door-to-door outreach to teach families about early symptoms and prevention.</li>
<li>Training local health workers to spot warning signs and refer patients early.</li>
<li>Emotional and nutritional support for patients in treatment.</li>
<li>Conferences and seminars with oncologists.</li>
</ul>
<h2>Real Stories, Real Impact</h2>
<p>In 2024, an awareness drive in a tribal area of Madhya Pradesh identified eight women with early-stage cervical cancer. None had heard of a Pap smear. All are now receiving treatment.</p>
<h2>How You Can Help</h2>
<ul>
<li>Donate to fund screening kits, nutrition packs and awareness material.</li>
<li>Volunteer with our rural outreach team.</li>
<li>Share our blogs and social media posts.</li>
<li>Partner with us as a hospital, research centre or company.</li>
</ul>
<h2>A Future Without Fear</h2>
<p>Cancer need not be a death sentence. With awareness, access and compassion, no one should be left behind because of geography or poverty — early detection should be a right, not a privilege.</p>`,
  },
  {
    title: "Nutrition & Cancer Care – Feeding Hope, One Meal at a Time",
    slug: "hope-fills-this-home",
    publishedAt: "2025-07-26",
    excerpt: "Food is an under-recognised form of healing. Our community kitchen makes sure no patient fights cancer on an empty stomach.",
    coverImage: `${IMG}/hero/about-hero-community-kitchen.jpg`,
    body: `
<p>We usually think of cancer care as hospitals, chemotherapy and doctors. But food is an under-recognised form of healing. Nutritional support is vital — especially for patients from economically disadvantaged families — and our volunteers are trained to serve it with dignity, not as charity.</p>
<h2>The Silent Struggle Behind the Disease</h2>
<p>In rural India a cancer diagnosis often brings financial hardship: a working parent becomes a full-time caregiver, travel costs rise, and daily meals become hard to afford. Patients skip meals, lose strength, and treatment can be interrupted by malnutrition. Our community kitchen and food distribution programmes exist to change that.</p>
<h2>What We Provide</h2>
<ul>
<li>Fresh meals for patients in treatment.</li>
<li>Nutrition kits for children and pregnant women affected by cancer.</li>
<li>Iron- and protein-rich packages after surgery or during chemotherapy.</li>
<li>Clean water and hygiene supplies to prevent infection.</li>
</ul>
<h2>A Mother’s Gratitude</h2>
<p>Rekha, a single mother from rural Bhopal, had to choose between her daughter’s cancer medicine and feeding her — until she found us. Our meals helped her daughter through the hardest phase of chemotherapy. Hers is one of hundreds of such stories.</p>
<h2>Beyond Meals — We’re Feeding Hope</h2>
<p>Food brings comfort, dignity and care. In low-income and rural communities it is often the only consistent support a patient receives during treatment.</p>
<h2>How You Can Support</h2>
<ul>
<li>₹150 feeds one patient for a day.</li>
<li>₹1,000 funds a weekly nutrition kit.</li>
<li>₹5,000 helps deliver food to remote areas.</li>
</ul>
<h2>Let’s Heal, One Meal at a Time</h2>
<p>Together we can make sure no cancer patient has to fight on an empty stomach.</p>`,
  },
];

const galleryFiles = [
  "2025-07-26_1.45.07-pm.jpg", "2025-07-26_1.45.13-pm.jpg", "2025-07-26_13.42.21-1.jpg", "2025-07-26_13.42.25.jpg",
  "2025-07-26_13.42.26-1.jpg", "2025-07-26_13.43.36-2.jpg", "2025-07-26_13.43.39.jpg", "2025-07-26_13.43.45.jpg",
  "2025-07-26_13.43.46-1.jpg", "2025-07-26_13.43.46-2.jpg", "2025-10-11_20.38.36.jpg", "2025-10-11_20.38.37.jpg",
  "2025-10-11_20.38.38.jpg", "2025-10-11_20.38.40-1.jpg", "2025-10-11_20.38.40.jpg", "2025-10-11_20.38.41.jpg",
  "2025-10-11_20.38.42-1.jpg", "2025-10-11_20.38.42.jpg", "2025-10-11_20.38.43.jpg", "2025-10-11_20.38.44.jpg",
  "2025-10-11_20.38.45-1.jpg", "2025-10-11_20.38.45.jpg", "2025-10-11_20.38.46-1.jpg", "2025-10-11_20.38.46.jpg",
  "2025-10-11_20.38.47-2.jpg", "2025-10-11_20.38.47.jpg",
];

export const seedGallery = galleryFiles.map((f, i) => ({
  url: `${IMG}/gallery/${f}`,
  caption: "",
  album: f.startsWith("2025-10-11") ? "Nursing Awareness & Training" : "Community Outreach",
  order: i,
}));

const policy = (title, slug) => ({
  title,
  slug,
  published: false,
  body: `<p><em>This page is a draft. Write the ${title.toLowerCase()} here in Admin → Pages, then switch it to Published.</em></p>`,
});

export const seedPages = [
  policy("Privacy Policy", "privacy-policy"),
  policy("Terms & Conditions", "terms-and-conditions"),
  policy("Refund Policy", "refund-policy"),
  policy("Accessibility Statement", "accessibility-statement"),
];
