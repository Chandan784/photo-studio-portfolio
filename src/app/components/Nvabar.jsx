"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-background/80 backdrop-blur-md shadow-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <h1 className="text-2xl font-extrabold text-brand-primary">
          Applute Studio
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-10 font-semibold">
          <a href="#home" className="hover:text-brand-primary transition">
            Home
          </a>
          <a href="#services" className="hover:text-brand-primary transition">
            Services
          </a>
          <a href="#portfolio" className="hover:text-brand-primary transition">
            Portfolio
          </a>
          <a href="#contact" className="hover:text-brand-primary transition">
            Contact
          </a>

          <a
            href="#contact"
            className="px-6 py-2 bg-brand-primary text-white rounded-xl hover:bg-brand-secondary transition"
          >
            Book Now
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-background border-t border-white/10 px-6 py-4 space-y-4 font-semibold"
        >
          <a
            onClick={() => setOpen(false)}
            href="#home"
            className="block hover:text-brand-primary"
          >
            Home
          </a>
          <a
            onClick={() => setOpen(false)}
            href="#services"
            className="block hover:text-brand-primary"
          >
            Services
          </a>
          <a
            onClick={() => setOpen(false)}
            href="#portfolio"
            className="block hover:text-brand-primary"
          >
            Portfolio
          </a>
          <a
            onClick={() => setOpen(false)}
            href="#contact"
            className="block hover:text-brand-primary"
          >
            Contact
          </a>

          <a
            href="#contact"
            className="block w-full text-center px-6 py-2 bg-brand-primary text-white rounded-xl hover:bg-brand-secondary transition"
          >
            Book Now
          </a>
        </motion.div>
      )}
    </nav>
  );
}

export default Navbar;
