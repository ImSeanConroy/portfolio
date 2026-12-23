export type ProjectStatus = "Complete" | "Ongoing" | "Published";

export type Project = {
  title: string;
  tagline: string;
  status: ProjectStatus;
  href: string;
  image: { src: string; alt: string };
  /** Slide width in the homepage banner, in pixels. */
  width: number;
};

export const PROJECTS: Project[] = [
  {
    title: "Armstrong Control Platform",
    tagline: "Full-stack control platform for the PAROL6 6-axis robot arm.",
    status: "Ongoing",
    href: "https://github.com/ImSeanConroy/armstrong",
    image: {
      src: "/projects/parol.png",
      alt: "White PAROL6 desktop robot arm reaching over a laptop",
    },
    width: 800,
  },
  {
    title: "Headlines",
    tagline: "A daily AI-generated global news briefing on serverless AWS.",
    status: "Complete",
    href: "https://github.com/ImSeanConroy/headlines",
    image: {
      src: "/projects/headlines.png",
      alt: "Headlines web app on a laptop: the daily outlook on the left and news cards with impact ratings on the right",
    },
    width: 800,
  },
  {
    title: "Pixel Hiker",
    tagline: "An iOS step counter that turns walks into adventures.",
    status: "Published",
    href: "https://github.com/ImSeanConroy/pixel-hiker",
    image: {
      src: "/projects/pixel-hiker.png",
      alt: "iPhone in front of a pixel-art landscape of snowy peaks and green hills",
    },
    width: 400,
  },
  {
    title: "Cookbook",
    tagline: "Recipe manager built with PostgreSQL, Express, React and Node.js.",
    status: "Complete",
    href: "https://github.com/ImSeanConroy/cookbook",
    image: {
      src: "/projects/cookbook.png",
      alt: "Cookbook web app on a laptop: a grid of recipe cards with photos, cooking times and filters",
    },
    width: 800,
  },
  {
    title: "Wavelength VPN",
    tagline: "Your own private VPN.",
    status: "Ongoing",
    href: "https://github.com/ImSeanConroy/wavelength",
    image: {
      src: "/projects/wavelength-vpn.png",
      alt: "Tilted iPhone on a grey and blue background",
    },
    width: 400,
  },
];
