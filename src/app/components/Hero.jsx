"use client";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="w-full min-h-screen bg-background text-foreground flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 gap-12 md:gap-20">
      {/* LEFT TEXT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 space-y-6"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Capture Your{" "}
          <span className="text-brand-primary">Perfect Moments</span>
          <br /> With Professional Photo & Video Studio
        </h1>

        <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
          We create cinematic wedding films, premium portraits, drone visuals,
          and high-end video editing to preserve your memories beautifully.
        </p>

        <div className="flex gap-4 pt-4">
          <a
            href="#contact"
            className="px-8 py-3 bg-brand-primary text-white rounded-xl font-semibold shadow-md hover:bg-brand-secondary transition"
          >
            Book a Session
          </a>

          <a
            href="#portfolio"
            className="px-8 py-3 border border-brand-primary text-brand-primary rounded-xl font-semibold hover:bg-brand-primary hover:text-white transition"
          >
            View Portfolio
          </a>
        </div>
      </motion.div>

      {/* RIGHT BIG IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex justify-center"
      >
        <div className="w-full max-w-[550px] md:max-w-[650px] lg:max-w-[750px] rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?q=80&w=1200&auto=format&fit=crop"
            alt="Studio Showcase"
            className="w-full h-[380px] md:h-[480px] lg:h-[580px] object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
