import { BsFillSendFill } from "react-icons/bs";

import SocialButton from "@/app/components/social-button";
import { SOCIAL_LINKS } from "@/app/constants/social-links";
import { CONTACT } from "@/app/constants/contact";

const Footer = () => {
  return (
    <div className="px-3">
      <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800 my-6" />
      <footer className="m-auto pb-2 flex flex-col items-center gap-4">
        <div className="flex flex-wrap justify-center gap-2">
          <SocialButton
            href={`mailto:${CONTACT.email}`}
            icon={BsFillSendFill}
            ariaLabel="Email Sean Conroy"
          />
          {SOCIAL_LINKS.map(({ href, icon, ariaLabel }) => (
            <SocialButton key={href} href={href} icon={icon} ariaLabel={ariaLabel} />
          ))}
        </div>
        <p className="text-xs md:text-sm text-center text-zinc-500 dark:text-zinc-400">
          <a href={`mailto:${CONTACT.email}`} className="hover:underline">
            {CONTACT.email}
          </a>{" "}
          · {CONTACT.location} · {CONTACT.workRights}
        </p>
      </footer>
    </div>
  );
};

export default Footer;
