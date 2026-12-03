import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useTheme } from "../theme";

const options = [
  { id: "light", label: "Light", icon: MdLightMode },
  { id: "dark", label: "Dark", icon: MdDarkMode },
  { id: "system", label: "System", icon: HiOutlineComputerDesktop },
];

const Footer = () => {
  const { theme, setTheme } = useTheme();

  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center">
      <p className="text-sm text-[#66756c] dark:text-[#9aa89f]">
        © {new Date().getFullYear()} Adeel Shabbir · Open to work
      </p>
      <div className="glass flex items-center rounded-full p-1" role="group" aria-label="Theme">
        {options.map((option) => {
          const Icon = option.icon;
          const selected = theme === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-label={option.label}
              aria-pressed={selected}
              onClick={() => setTheme(option.id)}
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                selected
                  ? "bg-[#102018] text-white dark:bg-white dark:text-[#102018]"
                  : "text-[#3d4c44] dark:text-[#d7e0da]"
              }`}
            >
              <Icon className="text-lg" />
            </button>
          );
        })}
      </div>
    </footer>
  );
};

export default Footer;
