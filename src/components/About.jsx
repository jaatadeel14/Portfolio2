import { timeline } from "../site";

const About = () => {
  return (
    <section id="About" name="About" className="mx-auto max-w-6xl px-3 py-8 sm:px-4" aria-label="About">
      <div className="glass rounded-[28px] px-5 py-8 sm:px-8 md:px-10 md:py-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#66756c] dark:text-[#9aa89f]">
          About
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#102018] md:text-4xl dark:text-white">
          About
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#3d4c44] dark:text-[#c5d0c9]">
          I&apos;m Adeel, a computer engineer focused on full-stack web work, especially
          the MERN stack. I studied at Suleyman Demirel University and graduated in 2025.
          Erasmus+ in Romania pushed me to collaborate with people outside my own campus.
          I speak English, Turkish, Urdu, Hindi, Punjabi, and Haryanvi.
        </p>

        <ol className="mt-10 space-y-8">
          {timeline.map((item) => (
            <li
              key={item.title}
              className="grid gap-3 border-t border-black/10 pt-8 md:grid-cols-[160px_1fr] md:gap-8 dark:border-white/10"
            >
              <p className="text-sm text-[#66756c] dark:text-[#9aa89f]">{item.period}</p>
              <div>
                <h3 className="font-display text-xl font-medium text-[#102018] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#5c6b63] dark:text-[#aeb9b2]">{item.org}</p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#3d4c44] dark:text-[#c5d0c9]">
                  {item.summary}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#3d4c44] dark:text-[#c5d0c9]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7cffc4]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-black/10 px-2.5 py-1 text-xs dark:border-white/10"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default About;
