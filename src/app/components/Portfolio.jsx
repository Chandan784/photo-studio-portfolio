export default function PortfolioSection() {
  const images = [
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
    "https://images.unsplash.com/photo-1500048993953-d23a436266cf?q=80&w=800",
    "https://images.unsplash.com/photo-1504215680853-026ed2a45def?q=80&w=800",
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=800",
    "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=800",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800",
  ];

  return (
    <section className="py-24 px-6 md:px-20 bg-white">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-6">
        Our <span className="text-brand-primary">Portfolio</span>
      </h2>

      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
        A curated selection of our best wedding, cinematic, and drone visuals.
      </p>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <img
              src={src}
              alt="Portfolio work"
              className="w-full h-72 object-cover hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>

      {/* BUTTON */}
      <div className="mt-16 text-center">
        <a
          href="#contact"
          className="px-10 py-4 bg-brand-primary text-white text-lg font-semibold rounded-xl shadow-md hover:bg-brand-secondary transition"
        >
          Book a Photoshoot
        </a>
      </div>
    </section>
  );
}
