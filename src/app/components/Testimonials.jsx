"use client";
import React, { useRef, useEffect } from "react";

export default function TestimonialsSection() {
  const feedback = [
    "The wedding film was magical! Felt like a movie.",
    "Drone shots were breathtaking and cinematic.",
    "Very professional team with timely delivery.",
    "Editing quality was world-class and emotional.",
    "Cinematic shots captured every moment perfectly!",
  ];

  const scrollRef = useRef(null);

  // Auto-scroll for mobile slider
  useEffect(() => {
    const container = scrollRef.current;
    let x = 0;

    const interval = setInterval(() => {
      if (!container) return;
      x += 290;
      if (x >= container.scrollWidth) x = 0;
      container.scrollTo({ left: x, behavior: "smooth" });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="py-20 px-6 md:px-20"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* HEADING */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-6">
        What Our <span className="text-brand-primary">Clients Say</span>
      </h2>

      <p
        className="text-lg text-center max-w-2xl mx-auto mb-12"
        style={{ color: "var(--text-muted)" }}
      >
        Trusted by couples, families, and brands for cinematic photography and
        memorable videography.
      </p>

      {/* MOBILE HORIZONTAL SLIDER */}
      <div
        ref={scrollRef}
        className="flex md:hidden gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
      >
        {feedback.map((review, i) => (
          <div
            key={i}
            className="min-w-[280px] snap-center p-6 rounded-2xl shadow-lg border"
            style={{
              background: "var(--card-bg)",
              borderColor: "rgba(0,0,0,0.1)",
            }}
          >
            <p
              className="mb-5 text-lg leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              “{review}”
            </p>

            <div
              className="mx-auto mb-4 rounded-full"
              style={{
                width: "70px",
                height: "4px",
                background:
                  "linear-gradient(to right, var(--brand-primary), var(--brand-secondary))",
              }}
            />

            <h4 className="font-semibold text-xl">— Client {i + 1}</h4>
          </div>
        ))}
      </div>

      {/* DESKTOP GRID */}
      <div className="hidden md:grid md:grid-cols-3 gap-10 mt-6">
        {feedback.map((review, i) => (
          <div
            key={i}
            className="p-10 rounded-3xl shadow-xl border hover:shadow-2xl hover:-translate-y-1 transition-all"
            style={{
              background: "var(--card-bg)",
              borderColor: "rgba(0,0,0,0.15)",
            }}
          >
            <p
              className="mb-6 text-lg leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              “{review}”
            </p>

            <div
              className="mx-auto mb-4 rounded-full"
              style={{
                width: "80px",
                height: "4px",
                background:
                  "linear-gradient(to right, var(--brand-primary), var(--brand-secondary))",
              }}
            />

            <h4 className="font-semibold text-xl">— Client {i + 1}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
