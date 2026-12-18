const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, viewBox: "0 0 24 24" };

export const MailIcon = (p) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>);
export const PhoneIcon = (p) => (<svg {...base} {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>);
export const PinIcon = (p) => (<svg {...base} {...p}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>);
export const ChevronDown = (p) => (<svg {...base} {...p}><path d="m6 9 6 6 6-6" /></svg>);
export const CalendarIcon = (p) => (<svg {...base} {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>);
export const ClockIcon = (p) => (<svg {...base} {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>);
export const CloseIcon = (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const ArrowLeft = (p) => (<svg {...base} {...p}><path d="m15 18-6-6 6-6" /></svg>);
export const ArrowRight = (p) => (<svg {...base} {...p}><path d="m9 18 6-6-6-6" /></svg>);

/* Programme card icons */
export const VillageIcon = (p) => (<svg {...base} {...p}><path d="M3 21h18M5 21V11l5-4 5 4v10M15 21v-6h4v6M9 21v-4h2v4" /></svg>);
export const RibbonIcon = (p) => (<svg {...base} {...p}><path d="M12 3c2 0 3.5 1.6 3.5 3.6 0 2.2-1.6 4.4-3.5 6.9-1.9-2.5-3.5-4.7-3.5-6.9C8.5 4.6 10 3 12 3zM9.6 11.2 5 21l3-1 1.5 2.5L12 16M14.4 11.2 19 21l-3-1-1.5 2.5L12 16" /></svg>);
export const CareIcon = (p) => (<svg {...base} {...p}><path d="M12 8.5c1-2 4.5-2 4.5.8 0 2-2.6 3.6-4.5 5.2-1.9-1.6-4.5-3.2-4.5-5.2 0-2.8 3.5-2.8 4.5-.8zM2 17l4-1.5c1.2-.4 2.5-.3 3.5.4L12 17.5h4a1.5 1.5 0 0 1 0 3H9M16 19l4.5-2a1.5 1.5 0 0 1 1.5 2.5L15 22H8l-6-1" /></svg>);
export const SchoolIcon = (p) => (<svg {...base} {...p}><path d="M2 10 12 5l10 5-10 5-10-5zM6 12v5c3 2 9 2 12 0v-5M22 10v6" /></svg>);
export const HeartIcon = (p) => (<svg {...base} {...p}><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z" /></svg>);
export const FoodIcon = (p) => (<svg {...base} {...p}><path d="M3 11h18a9 9 0 0 1-18 0zM12 4v3M8 5v2M16 5v2" /></svg>);

export const programIcons = { village: VillageIcon, ribbon: RibbonIcon, care: CareIcon, school: SchoolIcon, heart: HeartIcon, food: FoodIcon };

/* Social */
const solid = { fill: "currentColor", "aria-hidden": true, viewBox: "0 0 24 24" };
export const socialIcons = {
  Facebook: (p) => (<svg {...solid} {...p}><path d="M14 9h3V5h-3c-2.8 0-4 1.8-4 4.3V11H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.4.3-.5.6-.5z" /></svg>),
  Instagram: (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>),
  YouTube: (p) => (<svg {...solid} {...p}><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.4-3.8.4-3.8s0-2.6-.4-3.8zM10 15V9l5.2 3z" /></svg>),
  LinkedIn: (p) => (<svg {...solid} {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z" /></svg>),
  X: (p) => (<svg {...solid} {...p}><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" /></svg>),
  WhatsApp: (p) => (<svg {...solid} {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1.9 2 1.2 2.3 1.4.3.1.4.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.2.1.6-.1 1.1z" /></svg>),
};
