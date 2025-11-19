export default function ServicesSection() {
  const services = [
    {
      title: "Wedding Photography",
      icon: "📸",
      image:
        "https://media.istockphoto.com/id/866987706/photo/indian-wedding-hands.webp?a=1&b=1&s=612x612&w=0&k=20&c=aSL4uDc6-GtBj6j4-mEyISrN6mBo_Ryz2oXMk2XRVTw=",
    },
    {
      title: "Cinematic Wedding Films",
      icon: "🎞️",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800",
    },
    {
      title: "Aerial Drone Shoots",
      icon: "🚁",
      image:
        "https://images.unsplash.com/photo-1696865646282-baa3bf75f587?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHJvbmUlMjBzaG9vdHxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      title: "Event Photography",
      icon: "🎤",
      image:
        "https://plus.unsplash.com/premium_photo-1663957821802-4969fe6a0347?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGV2ZW50JTIwcGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Pre-Wedding Shoots",
      icon: "💍",
      image:
        "https://images.unsplash.com/photo-1631621583126-ed10a80f62b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJlJTIwd2VkZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      title: "Professional Video Editing",
      icon: "✨",
      image:
        "https://images.unsplash.com/photo-1690541684482-4de2d7d4894d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHZpZGVvJTIwZWRpdHRpbmd8ZW58MHx8MHx8fDA%3D",
    },
  ];

  return (
    <section id="services" className="py-24 px-6 md:px-20 bg-white">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-6">
        Our <span className="text-brand-primary">Services</span>
      </h2>

      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
        High-end photography & cinematic filmmaking services designed to capture
        your story with elegance, creativity, and perfection.
      </p>

      <div className="grid md:grid-cols-3 gap-10">
        {services.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl 
            hover:-translate-y-2 transition-all duration-300 border border-gray-200"
          >
            <div className="w-full h-60 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-8 text-center">
              <div className="text-4xl mb-4">{item.icon}</div>

              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
