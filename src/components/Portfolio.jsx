import { products } from "../site";

const Portfolio = () => {
  return (
    <section
      id="Products"
      name="Products"
      className="mx-auto max-w-6xl px-3 py-8 sm:px-4"
      aria-label="Products I've shipped"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#66756c] dark:text-[#9aa89f]">
        Work
      </p>
      <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#102018] md:text-4xl dark:text-white">
        Work I&apos;ve shipped
      </h2>

      <div className="mt-6 space-y-4">
        {products.map((project) => (
          <article
            key={project.name}
            className="glass grid overflow-hidden rounded-[24px] xl:grid-cols-[1.15fr_1fr]"
          >
            <div className="p-3 xl:p-4">
              <div
                className={`glass-soft relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-6 xl:min-h-[22rem] ${project.tone}`}
              >
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-white/60">
                    {project.tag}
                  </p>
                  <p className="mt-2 font-display text-3xl font-medium text-white">
                    {project.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center px-5 pb-6 pt-2 sm:px-7 xl:py-8 xl:pr-8">
              <div className="flex items-center justify-between gap-3 text-xs text-[#66756c] dark:text-[#9aa89f]">
                <span className="glass-soft rounded-full px-2.5 py-1">{project.tag}</span>
                <span>{project.period}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-medium text-[#102018] dark:text-white">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-[#5c6b63] dark:text-[#aeb9b2]">{project.role}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#3d4c44] dark:text-[#c5d0c9]">
                {project.summary}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3d4c44] dark:text-[#c5d0c9]">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7cffc4]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-black/10 px-2.5 py-1 text-xs text-[#24352c] dark:border-white/10 dark:text-[#d7e0da]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
