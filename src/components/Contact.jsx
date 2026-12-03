import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { profile } from "../site";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("https://getform.io/f/azylqyyb", {
        name: data.name,
        email: data.email,
        message: data.message,
      });
      toast.success("Your message has been sent");
      reset();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <section id="Contact" name="Contact" className="mx-auto max-w-6xl px-3 py-8 sm:px-4" aria-label="Say hello">
      <div className="glass rounded-[28px] px-5 py-8 sm:px-8 md:px-10 md:py-12">
        <h2 className="font-display text-3xl font-medium tracking-tight text-[#102018] md:text-5xl dark:text-white">
          Have something to build?
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#4c5c54] dark:text-[#b7c2bb]">
          I&apos;m open to computer engineering roles and web projects. Send a message and
          we&apos;ll talk through what you need.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-3 md:grid-cols-2">
          <div>
            <label className="sr-only" htmlFor="name">
              Full name
            </label>
            <input
              {...register("name", { required: true })}
              id="name"
              type="text"
              placeholder="Your name"
              className="w-full rounded-full border border-black/10 bg-white/70 px-4 py-3 text-sm text-[#102018] outline-none placeholder:text-[#7b8981] focus:border-[#0c8f62] dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
            {errors.name && <span className="mt-1 block text-sm text-rose-500">Name is required</span>}
          </div>
          <div>
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              {...register("email", { required: true })}
              id="email"
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-full border border-black/10 bg-white/70 px-4 py-3 text-sm text-[#102018] outline-none placeholder:text-[#7b8981] focus:border-[#0c8f62] dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
            {errors.email && (
              <span className="mt-1 block text-sm text-rose-500">Email is required</span>
            )}
          </div>
          <div className="md:col-span-2">
            <label className="sr-only" htmlFor="message">
              Message
            </label>
            <textarea
              {...register("message", { required: true })}
              id="message"
              rows="4"
              placeholder="What are you working on?"
              className="w-full resize-none rounded-3xl border border-black/10 bg-white/70 px-4 py-3 text-sm text-[#102018] outline-none placeholder:text-[#7b8981] focus:border-[#0c8f62] dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
            {errors.message && (
              <span className="mt-1 block text-sm text-rose-500">Message is required</span>
            )}
          </div>
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#102018] px-5 py-3 text-sm font-medium text-white disabled:opacity-60 dark:bg-white dark:text-[#102018]"
            >
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass-soft flex h-11 w-11 items-center justify-center rounded-2xl"
          >
            <FaLinkedinIn />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass-soft flex h-11 w-11 items-center justify-center rounded-2xl"
          >
            <FaGithub />
          </a>
          <a
            href={profile.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="glass-soft flex h-11 w-11 items-center justify-center rounded-2xl"
          >
            <FaXTwitter />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
