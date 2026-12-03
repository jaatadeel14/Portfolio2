import { Link } from "react-scroll";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile, skills, stats, technologies } from "../site";

const Home = () => {
  const techLoop = [...technologies, ...technologies];
  const skillLoop = [...skills, ...skills];

  return (
    <div id="Home" name="Home" className="mx-auto max-w-6xl px-3 pb-6 pt-24 sm:px-4">
      <section
        className="glass rounded-[28px] px-5 py-7 sm:px-8 sm:py-9 md:px-10 md:py-11"
        aria-label="Computer engineer building web products end to end."
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#66756c] dark:text-[#9aa89f]">
            Computer engineer · Open to work
          </p>
          <div className="flex gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass-soft flex h-11 w-11 items-center justify-center rounded-2xl text-[#102018] transition hover:text-accent dark:text-white"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass-soft flex h-11 w-11 items-center justify-center rounded-2xl text-[#102018] transition hover:text-accent dark:text-white"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 px-3 py-1 text-sm text-[#24352c] dark:border-white/10 dark:text-[#d7e0da]">
          <span className="h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,0.15)]" />
          Available to build
        </p>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-[#102018] sm:text-5xl md:text-6xl dark:text-[#f3f3f8]">
          Web products that{" "}
          <span className="text-accent">real people can use</span>, built end to end.
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4c5c54] sm:text-lg dark:text-[#b7c2bb]">
          I turn ideas into websites and web apps that a business can put in front of
          people: the interface, the React code, and the Node and MongoDB behind it.
          Computer Engineering graduate from Suleyman Demirel University, with
          international experience through Erasmus+.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="Contact"
            href="#Contact"
            smooth
            duration={500}
            offset={-90}
            className="inline-flex cursor-pointer items-center rounded-full bg-[#102018] px-5 py-3 text-sm font-medium text-white dark:bg-white dark:text-[#102018]"
          >
            Say hello
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-black/15 px-5 py-3 text-sm font-medium text-[#102018] dark:border-white/15 dark:text-white"
          >
            View GitHub
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-black/10 pt-6 text-sm text-[#5c6b63] dark:border-white/10 dark:text-[#aeb9b2]">
          <span className="text-xs uppercase tracking-[0.14em]">Building with</span>
          {technologies.slice(3, 8).map(({ name }) => (
            <span key={name} className="font-medium text-[#24352c] dark:text-[#d5ddd8]">
              {name}
            </span>
          ))}
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-7 md:grid-cols-4 dark:border-white/10">
          {stats.map((item) => (
            <div key={item.label}>
              <dt className="font-display text-4xl font-medium tracking-tight text-[#102018] sm:text-5xl dark:text-white">
                {item.value}
              </dt>
              <dd className="mt-1 max-w-[12rem] text-sm text-[#5c6b63] dark:text-[#aeb9b2]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-4" aria-label="Technologies I use">
        <div className="glass overflow-hidden rounded-full py-3">
          <div className="marquee">
            <ul className="marquee-track items-center gap-8 pr-8">
              {techLoop.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li
                    key={`${item.name}-${index}`}
                    className="flex items-center gap-2 text-sm text-[#24352c] dark:text-[#d7e0da]"
                  >
                    <Icon className="text-lg text-accent" aria-hidden />
                    {item.name}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-3" aria-label="Skills">
        <div className="marquee">
          <ul className="marquee-track slow items-center gap-3 pr-3">
            {skillLoop.map((skill, index) => (
              <li
                key={`${skill}-${index}`}
                className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-[#24352c] dark:text-[#d7e0da]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#7cffc4]" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;
