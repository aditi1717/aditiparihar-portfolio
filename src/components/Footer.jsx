import { IoIosMail } from "react-icons/io";
import { mediaItems, navItems } from "../constants/Constants";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="mx-auto flex w-full max-w-[520px] flex-col items-center space-y-5 px-6 pt-24 pb-10 text-center"
    >
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-purple-500 sm:text-2xl">
          Aditi Parihar
        </h3>
        <p className="text-xs text-gray-400 xs:text-sm sm:text-base">
          Reach out for opportunities or questions
        </p>
        <a
          href="mailto:aditiparihar179@gmail.com"
          className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#8245ec] sm:text-base"
        >
          <IoIosMail className="h-5 w-5 text-[#8245ec]" aria-hidden="true" />
          aditiparihar179@gmail.com
        </a>
      </div>

      <ul className="flex w-full flex-wrap justify-center gap-4 xs:gap-6">
        {navItems.map((navItem) => (
          <li
            className="cursor-pointer text-sm text-white transition-colors hover:text-[#8245ec] xs:text-base"
            key={navItem.id}
          >
            <a href={`#${navItem.id}`}>{navItem.label}</a>
          </li>
        ))}
      </ul>

      <div className="flex gap-4 xs:gap-5">
        {mediaItems.map((mediaItem) => {
          const IconComponent = mediaItem.component;
          return (
            <a
              key={mediaItem.id}
              className="cursor-pointer text-white transition-colors hover:text-[#8245ec]"
              href={mediaItem.link}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={mediaItem.id}
            >
              <IconComponent className="h-5 w-5 xs:h-6 xs:w-6" />
            </a>
          );
        })}
      </div>

      <p className="text-sm text-gray-400 sm:text-base">
        Made with ❤️ by Aditi Parihar
      </p>
    </footer>
  );
}
