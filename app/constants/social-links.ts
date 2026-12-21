import { BsTwitterX, BsGithub, BsLinkedin, BsSubstack } from "react-icons/bs";

export const SOCIAL_LINKS = [
  {
    href: "https://github.com/ImSeanConroy",
    icon: BsGithub,
    ariaLabel: "GitHub profile",
  },
  {
    href: "https://www.linkedin.com/in/imseanconroy/",
    icon: BsLinkedin,
    ariaLabel: "LinkedIn profile",
  },
  {
    href: "https://myprogressreport.substack.com",
    icon: BsSubstack,
    ariaLabel: "Substack newsletter",
  },
  {
    href: "https://x.com/ImSeanConroy",
    icon: BsTwitterX,
    ariaLabel: "X/Twitter profile",
  },
] as const;
