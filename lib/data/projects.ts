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
 * Images: genuine client photos have not been supplied yet. Until they are,
 * each card uses a licensed real-world solar installation photo from
 * Wikimedia Commons as a REPRESENTATIVE image (not the client's own site),
 * stored in public/projects/clients/ (1600x1200, 4:3). The card labels it
 * "Representative photo" and shows the credit the licence requires; see
 * public/projects/clients/CREDITS.md.
 *
 * When a real client photo arrives: replace the file (same name, 4:3
 * landscape) and delete that project's `imageCredit`, so the label and
 * credit disappear.
 */
export type ImageCredit = {
  author: string;
  /** Licence short name, e.g. "CC BY-SA 4.0". */
  license: string;
  /** Source page with the full licence and attribution details. */
  source: string;
};

export type ClientProject = {
  name: string;
  /** Installed capacity, e.g. "40 kW". Omit when not applicable. */
  capacity?: string;
  /** Shown instead of a capacity when there is none (e.g. a partnership). */
  note?: string;
  /** Path under /public. Without it the card shows a branded placeholder. */
  image?: string;
  /**
   * Set only for representative (stock) photos. Its presence marks the image
   * as "Representative photo" on the card and shows the attribution.
   */
  imageCredit?: ImageCredit;
};

export const clientProjects: ClientProject[] = [
  {
    name: "M. G COLLEGE OF PHARMACEUTICAL SCIENCE", capacity: "40 kW",
    image: "/projects/clients/mg-college-of-pharmaceutical-science.jpg",
    imageCredit: { author: "Thamizhpparithi Maari", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Solar_power_panels_in_periyar_university_salem.jpg" },
  },
  {
    name: "JAIPUR COLLEGE OF PHARMACY", capacity: "35 kW",
    image: "/projects/clients/jaipur-college-of-pharmacy.jpg",
    imageCredit: { author: "Thamizhpparithi Maari", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Solar_power_production_in_Salem.jpg" },
  },
  {
    name: "JAIPUR ENGINEERING COLLEGE", capacity: "30 kW",
    image: "/projects/clients/jaipur-engineering-college.jpg",
    imageCredit: { author: "SuSolartechSystems", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Solar_power_plant_chandigarh.jpg" },
  },
  {
    name: "MAHATAM GANDHI COLLEGE OF ENGINEERING", capacity: "60 kW",
    image: "/projects/clients/mahatma-gandhi-college-of-engineering.jpg",
    imageCredit: { author: "Jaipursharma", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:SolarCellsSGVU.jpg" },
  },
  {
    name: "L&T", capacity: "166 kW",
    image: "/projects/clients/l-and-t.jpg",
    imageCredit: { author: "LG Electronics", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:LG_%ED%83%9C%EC%96%91%EA%B4%91_%EC%82%AC%EC%97%85,_%EA%B3%B5%EC%9E%A5%EC%A7%80%EB%B6%95%EC%84%9C_%EC%B9%9C%ED%99%98%EA%B2%BD_%EC%97%90%EB%84%88%EC%A7%80_%EC%BA%94%EB%8B%A4_(3).jpg" },
  },
  {
    name: "ORIANA POWER", note: "Partners & Sponsorship",
    image: "/projects/clients/oriana-power.jpg",
    imageCredit: { author: "Manjunatha G, WELL Labs", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Solar_panels_in_India.jpg" },
  },
  {
    name: "NSSO", capacity: "40 kW",
    image: "/projects/clients/nsso.jpg",
    imageCredit: { author: "Ggn77", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Solar_Power_Plant.jpg" },
  },
  {
    name: "GOVT MEDICAL COLLEGE, CHITTORGARH", capacity: "405 kW",
    image: "/projects/clients/govt-medical-college-chittorgarh.jpg",
    imageCredit: { author: "Saswat222", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pune_station_1.jpg" },
  },
  {
    name: "SAWARIYA HOSPITAL, CHITTORGARH", capacity: "292 kW",
    image: "/projects/clients/sawariya-hospital-chittorgarh.jpg",
    imageCredit: { author: "Kool Nerd 123", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:A_Rooftop_Solar_System_of_Delhi_Metro_at_the_Anand_Vihar_metro_station.jpg" },
  },
  {
    name: "MAHILA HOSPITAL, JHALWAR", capacity: "204 kW",
    image: "/projects/clients/mahila-hospital-jhalawar.jpg",
    imageCredit: { author: "Rsrikanth05", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Solar-Panels-HUDA-station.jpg" },
  },
  {
    name: "NAGAUR AGRO SPICES", capacity: "152 kW",
    image: "/projects/clients/nagaur-agro-spices.jpg",
    imageCredit: { author: "LG Electronics", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:LG_%ED%83%9C%EC%96%91%EA%B4%91_%EC%82%AC%EC%97%85,_%EA%B3%B5%EC%9E%A5%EC%A7%80%EB%B6%95%EC%84%9C_%EC%B9%9C%ED%99%98%EA%B2%BD_%EC%97%90%EB%84%88%EC%A7%80_%EC%BA%94%EB%8B%A4_(1).jpg" },
  },
  {
    name: "GAJENRA AGRO SPICES, MERTA CITY", capacity: "125 kW",
    image: "/projects/clients/gajenra-agro-spices-merta-city.jpg",
    imageCredit: { author: "Ferrowohlen", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Ferrowohlen_2012_IMG.jpg" },
  },
  {
    name: "SAWARIYA AGRO, CHURU", capacity: "200 kW",
    image: "/projects/clients/sawariya-agro-churu.jpg",
    imageCredit: { author: "Asurnipal", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Dornbirn-Rhombergs_Fabrik-photovoltaic_systems-01ASD.jpg" },
  },
  {
    name: "SATGURU KRIPA COLD STORAGE, NAGAUR", capacity: "110 kW",
    image: "/projects/clients/satguru-kripa-cold-storage-nagaur.jpg",
    imageCredit: { author: "Asurnipal", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Dornbirn-Montfortstrasse_21-Shed_2-02ASD.jpg" },
  },
  {
    name: "GURUKRIPA ICE FACTORY, DAUSA", capacity: "110 kW",
    image: "/projects/clients/gurukripa-ice-factory-dausa.jpg",
    imageCredit: { author: "Energiaastatcon", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:100_KW_Solar_Bottling_Plant_Project,_LEH,_INDIA.jpg" },
  },
];
