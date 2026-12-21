import { BsFillSendFill, BsFileEarmarkArrowDownFill } from "react-icons/bs";
import { CONTACT } from "@/app/constants/contact";

const pillClass =
  "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm md:text-base font-semibold text-white bg-zinc-900 hover:bg-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors";

const Contact = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-[100%] sm:w-[80%] md:w-[60%] lg:w-[45%] xl:w-[35%] max-w-[550px] m-auto mb-14 md:mb-24 px-5 sm:px-0"
    >
      <h2
        id="contact-heading"
        className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-tight mb-4"
      >
        Get in touch
      </h2>
      <p className="text-sm md:text-base dark:text-gray-400 mb-6">
        {CONTACT.availability} {CONTACT.location} · {CONTACT.workRights} ·{" "}
        {CONTACT.relocation.toLowerCase()}.
      </p>
      <div className="flex flex-wrap gap-2">
        <a href={`mailto:${CONTACT.email}`} className={pillClass}>
          <BsFillSendFill className="size-4" aria-hidden />
          {CONTACT.email}
        </a>
        {/* <a href={CONTACT.cvHref} download className={pillClass}>
          <BsFileEarmarkArrowDownFill className="size-4" aria-hidden />
          Download CV
        </a> */}
      </div>
    </section>
  );
};

export default Contact;
