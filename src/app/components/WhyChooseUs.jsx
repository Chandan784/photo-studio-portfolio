export default function WhyChooseUs() {
  const features = [
    {
      title: "10+ Years Experience",
      description:
        "A decade of capturing weddings, portraits, corporate shoots, and cinematic films.",
      icon: "🎥",
    },
    {
      title: "High-End Equipment",
      description:
        "Full-frame cameras, gimbals, drones, and premium lighting ensure world-class quality.",
      icon: "📸",
    },
    {
      title: "Premium Editing",
      description:
        "Hollywood-style color grading, retouching, and storytelling-based video edits.",
      icon: "✨",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-20 bg-white text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">
        Why Choose <span className="text-brand-primary">Us?</span>
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
        We combine creativity, technology, and storytelling to deliver visuals
        that feel premium, emotional, and unforgettable.
      </p>

      <div className="grid md:grid-cols-3 gap-10">
        {features.map((item, i) => (
          <div
            key={i}
            className="p-10 bg-white rounded-3xl border border-gray-200 
            shadow-xl hover:shadow-2xl hover:-translate-y-2 
            transition-transform duration-300"
          >
            <div className="text-5xl mb-5">{item.icon}</div>

            <h3 className="text-2xl font-semibold mb-3 text-gray-900">
              {item.title}
            </h3>

            <p className="text-gray-600 text-base leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
