import { Link } from "react-scroll";
import { services } from "../site";

const Experiance = () => {
  return (
    <section
      id="Services"
      name="Services"
      className="mx-auto max-w-6xl px-3 py-8 sm:px-4"
      aria-label="Ways to work together"
    >
      <div className="glass rounded-[28px] px-5 py-8 sm:px-8 md:px-10 md:py-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#66756c] dark:text-[#9aa89f]">
          Ways to work together
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#102018] md:text-4xl dark:text-white">
          Ways to work together
        </h2>

        <ol className="mt-8">
          {services.map((item) => (
            <li
              key={item.number}
              className="grid gap-4 border-t border-black/10 py-7 md:grid-cols-[220px_1fr_180px] md:items-start md:gap-8 dark:border-white/10"
            >
              <div>
                <p className="font-display text-3xl text-accent">{item.number}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#102018] dark:text-white">
                  {item.title}
                </h3>
              </div>
              <div>
                <p className="text-[15px] leading-relaxed text-[#3d4c44] dark:text-[#c5d0c9]">
                  {item.body}
                </p>
                <Link
                  to={item.href}
                  href={`#${item.href}`}
                  smooth
                  duration={500}
                  offset={-90}
                  className="mt-3 inline-block cursor-pointer text-sm font-medium text-[#102018] underline decoration-black/30 underline-offset-4 dark:text-white dark:decoration-white/30"
                >
                  {item.link}
                </Link>
              </div>
              <div>
                <p className="font-display text-4xl font-medium text-accent">{item.stat}</p>
                <p className="mt-1 text-sm text-[#5c6b63] dark:text-[#aeb9b2]">{item.statLabel}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="border-t border-black/10 pt-6 text-sm text-[#5c6b63] dark:border-white/10 dark:text-[#aeb9b2]">
          Open to junior roles and contract web work. Not sure which one fits? Tell me what
          you&apos;re working on.
        </p>
      </div>
    </section>
  );
};

export default Experiance;
