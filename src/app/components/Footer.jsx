export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6 md:px-20">
      {/* TOP SECTION */}
      <div className="grid md:grid-cols-3 gap-12">
        {/* BRAND */}
        <div>
          <h2 className="text-3xl font-extrabold text-white mb-4">
            Applute <span className="text-brand-primary">Studio</span>
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Capturing weddings, events, cinematic films, and drone visuals with
            creativity and passion.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-6">
            {[
              { icon: "📷", link: "#" },
              { icon: "🎥", link: "#" },
              { icon: "📱", link: "#" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                className="w-10 h-10 flex items-center justify-center rounded-full 
                bg-gray-800 hover:bg-brand-primary hover:text-white transition text-xl"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-400">
            <li>
              <a
                href="#services"
                className="hover:text-brand-primary transition"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="hover:text-brand-primary transition"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-brand-primary transition">
                About Us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-brand-primary transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Info
          </h3>
          <ul className="space-y-3 text-gray-400">
            <li>📞 +91 90000 00000</li>
            <li>📧 studio@example.com</li>
            <li>📍 Bhubaneswar, Odisha</li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <div className="mt-16 pt-6 border-t border-gray-700 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Applute Studio. All Rights Reserved.
      </div>
    </footer>
  );
}
