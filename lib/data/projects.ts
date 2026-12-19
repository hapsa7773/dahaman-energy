/**
 * Projects shown on /projects.
 * Copied as-is from the original page.
 * TODO (business): replace with real project details (capacity, location, year)
 * once confirmed. Do not invent project data.
 */
export type Project = {
  number: string;
  category: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    category: "Featured Project",
    title: "Solar Power Project",
    description:
      "A complete solar energy solution designed to deliver reliable and sustainable power for long-term performance.",
    tag: "5kW",
    image: "/projects/solar-power-project.jpeg",
    featured: true,
  },
  {
    number: "02",
    category: "Commercial",
    title: "Business Solar Solution",
    description:
      "Helping businesses move towards cleaner, smarter and more efficient energy.",
    tag: "Commercial",
    image: "/projects/business-solar-solution.jpeg",
    featured: false,
  },
  {
    number: "03",
    category: "Residential",
    title: "Rooftop Solar",
    description:
      "Efficient rooftop solar designed to turn available space into clean energy.",
    tag: "Rooftop",
    image: "/projects/rooftop-solar.jpeg",
    featured: false,
  },
];

/**
 * Client projects shown in the "Client Projects" grid on /projects.
 * Names and capacities are exactly as supplied by the business: do not edit
 * or add details without confirmation.
 *
 * Images: client photos will be supplied later. Until then `image` is left
 * out and the card shows a branded placeholder. To add a photo, put it in
 * public/projects/clients/ and set e.g. image: "/projects/clients/l-and-t.jpg".
 * Cards use a 4:3 frame, so landscape photos fit best.
 */
export type ClientProject = {
  name: string;
  /** Installed capacity, e.g. "40 kW". Omit when not applicable. */
  capacity?: string;
  /** Shown instead of a capacity when there is none (e.g. a partnership). */
  note?: string;
  /** Path under /public. Optional until real photos are available. */
  image?: string;
};

export const clientProjects: ClientProject[] = [
  { name: "M. G COLLEGE OF PHARMACEUTICAL SCIENCE", capacity: "40 kW" },
  { name: "JAIPUR COLLEGE OF PHARMACY", capacity: "35 kW" },
  { name: "JAIPUR ENGINEERING COLLEGE", capacity: "30 kW" },
  { name: "MAHATAM GANDHI COLLEGE OF ENGINEERING", capacity: "60 kW" },
  { name: "L&T", capacity: "166 kW" },
  { name: "ORIANA POWER", note: "Partners & Sponsorship" },
  { name: "NSSO", capacity: "40 kW" },
  { name: "GOVT MEDICAL COLLEGE, CHITTORGARH", capacity: "405 kW" },
  { name: "SAWARIYA HOSPITAL, CHITTORGARH", capacity: "292 kW" },
  { name: "MAHILA HOSPITAL, JHALWAR", capacity: "204 kW" },
  { name: "NAGAUR AGRO SPICES", capacity: "152 kW" },
  { name: "GAJENRA AGRO SPICES, MERTA CITY", capacity: "125 kW" },
  { name: "SAWARIYA AGRO, CHURU", capacity: "200 kW" },
  { name: "SATGURU KRIPA COLD STORAGE, NAGAUR", capacity: "110 kW" },
  { name: "GURUKRIPA ICE FACTORY, DAUSA", capacity: "110 kW" },
];
