export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 md:px-20 bg-white text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
        Contact <span className="text-brand-primary">Us</span>
      </h2>

      <p className="text-gray-600 max-w-xl mx-auto mb-16 text-lg leading-relaxed">
        Have a wedding, event, or project? Let’s capture your story with
        stunning visuals.
      </p>

      <div
        className="max-w-3xl mx-auto p-10 bg-white rounded-3xl shadow-xl 
      border border-gray-200 hover:shadow-2xl transition duration-300"
      >
        <div className="grid md:grid-cols-3 gap-10 text-center text-gray-700">
          {/* PHONE */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-3xl">
              📞
            </div>
            <h3 className="font-semibold text-lg">Phone</h3>
            <p className="text-gray-600">+91 90000 00000</p>
          </div>

          {/* EMAIL */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-3xl">
              📧
            </div>
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-gray-600">studio@example.com</p>
          </div>

          {/* LOCATION */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-brand-primary/10 flex items-center justify-center text-3xl">
              📍
            </div>
            <h3 className="font-semibold text-lg">Location</h3>
            <p className="text-gray-600">Bhubaneswar, Odisha</p>
          </div>
        </div>

        {/* BUTTON */}
        <div className="mt-12">
          <a
            href="tel:+919000000000"
            className="px-10 py-4 bg-brand-primary text-white text-lg font-semibold rounded-xl shadow-md hover:bg-brand-secondary transition"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
