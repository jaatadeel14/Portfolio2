import { useState } from "react";
import { Link } from "react-scroll";
import { AiOutlineMenu } from "react-icons/ai";
import { IoClose } from "react-icons/io5";
import { HiOutlineCalendarDays } from "react-icons/hi2";
import { profile } from "../site";

const navItems = [
  { id: 1, text: "Products" },
  { id: 2, text: "About" },
  { id: 3, text: "Services" },
  { id: 4, text: "Contact" },
];

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const close = () => setMenu(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-4">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-2 pr-2 sm:pr-3">
        <Link
          to="Home"
          href="#Home"
          smooth
          duration={500}
          offset={-20}
          className="flex cursor-pointer items-center gap-3"
        >
          <img
            src={profile.photo}
            alt=""
            className="h-11 w-11 rounded-full object-cover"
          />
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-medium text-[#102018] dark:text-white">
              {profile.name}
            </span>
            <span className="block text-xs text-[#5d6b63] dark:text-[#a7b3ac]">
              {profile.role}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map(({ id, text }) => (
            <Link
              key={id}
              to={text}
              href={`#${text}`}
              smooth
              duration={500}
              offset={-90}
              spy
              activeClass="active"
              className="cursor-pointer text-sm text-[#3d4c44] transition-colors hover:text-[#102018] dark:text-[#d5ddd8] dark:hover:text-white"
            >
              {text}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="Contact"
            href="#Contact"
            smooth
            duration={500}
            offset={-90}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#102018] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1c3328] dark:bg-white dark:text-[#102018] dark:hover:bg-[#e7f6ee]"
          >
            <HiOutlineCalendarDays className="text-lg" />
            Say hello
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-[#102018] md:hidden dark:text-white"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <IoClose size={22} /> : <AiOutlineMenu size={20} />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-4 md:hidden">
          <ul className="flex flex-col">
            {navItems.map(({ id, text }) => (
              <li key={id}>
                <Link
                  to={text}
                  href={`#${text}`}
                  smooth
                  duration={500}
                  offset={-90}
                  onClick={close}
                  className="block cursor-pointer rounded-2xl px-3 py-3 text-base text-[#102018] dark:text-white"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
