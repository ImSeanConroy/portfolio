import Link from "next/link";
import Image from "next/image";

import type { ProjectStatus } from "@/app/constants/projects";

const Card = ({
  imageSrc,
  alt,
  title,
  tagline,
  status,
  href,
  className = "lg:w-1/2",
  isPriority = false,
  tabIndex,
}: {
  imageSrc?: string;
  alt: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  href?: string;
  className?: string;
  isPriority?: boolean;
  tabIndex?: number;
}) => {
  const content = (
    <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={alt}
          fill
          priority={isPriority}
          loading={isPriority ? "eager" : "lazy"}
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover transition-transform duration-300"
        />
      )}
      {/* Shown on hover or focus; always visible on touch screens, which can't hover. */}
      <div className="absolute left-3 bottom-3 w-fit max-w-[calc(100%-1.5rem)] rounded-xl bg-white px-3.5 py-2.5 text-zinc-900 shadow-lg transition-opacity duration-300 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-sm md:text-base font-bold tracking-tight leading-tight">{title}</p>
          <p className="flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">
            <span
              className={`size-1.5 rounded-full ${status === "Complete" ? "bg-green-500" : status ===  "Published" ? "bg-blue-500" : "bg-orange-500"}`}
              aria-hidden
            />
            {status}
          </p>
        </div>
        <p className="mt-0.5 text-xs md:text-sm text-zinc-600">{tagline}</p>
      </div>
    </div>
  );

  return href ? (
    <Link
      href={href}
      aria-label={`${title}, ${status.toLowerCase()}. ${tagline}`}
      tabIndex={tabIndex}
      className={className + " group cursor-pointer"}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {content}
    </Link>
  ) : (
    <div className={className + " group"}>{content}</div>
  );
};

export default Card;
