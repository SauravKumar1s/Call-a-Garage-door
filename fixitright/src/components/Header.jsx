import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { services } from "../data/services";
import { serviceAreas } from "../data/content";

// Desktop nav link styles (light text on dark header)
const NAV_LINK =
  "relative py-2 text-sm font-semibold tracking-wide text-white/80 transition-colors hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-0 after:bg-red after:transition-all after:duration-300 hover:after:w-full";

// Dropdown component for desktop
function Dropdown({ label, children, open, setOpen }) {
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("click", onClick);

    return () => document.removeEventListener("click", onClick);
  }, [setOpen]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`${NAV_LINK} flex items-center gap-1`}
      >
        {label}

        <ChevronDown
          size={14}
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 overflow-hidden rounded-xl border border-white/10 bg-ink shadow-panel-lg"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile services when menu closes
  useEffect(() => {
    if (!mobileOpen) {
      setMobileServicesOpen(false);
    }
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ink/95 backdrop-blur-md shadow-panel-lg"
          : "bg-ink"
      }`}
    >
      {/* ===== TOP STRIP ===== */}
      <div className="hidden border-b border-white/10 bg-black/20 px-4 py-2 text-xs text-white/70 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-red" />
            Technician on call today
          </span>

          <span>
            Serving {serviceAreas.slice(0, 3).join(", ")} & 9 more areas
          </span>
        </div>
      </div>

      {/* ===== MAIN HEADER ===== */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-10 lg:py-4">
        {/* ===== LOGO (bigger) ===== */}
        <Link
          to="/"
          className="group flex shrink-0 items-center"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo.png"
            alt="Optimum Garage Door"
            className="h-16 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-14 lg:h-16"
          />
        </Link>

        {/* ===== DESKTOP NAV ===== */}
        <nav className="hidden items-center gap-8 lg:flex">
          <NavLink to="/" className={NAV_LINK} end>
            Home
          </NavLink>

          <NavLink to="/about" className={NAV_LINK}>
            About
          </NavLink>

          <Dropdown
            label="Services"
            open={servicesOpen}
            setOpen={setServicesOpen}
          >
            {services.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                onClick={() => setServicesOpen(false)}
                className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3 text-sm font-medium text-white/80 transition-colors last:border-none hover:bg-white/5 hover:text-white"
              >
                <s.icon size={16} className="shrink-0 text-red" />
                {s.title}
              </Link>
            ))}
          </Dropdown>

          <NavLink to="/installation" className={NAV_LINK}>
            Installation
          </NavLink>

          <NavLink to="/portfolio" className={NAV_LINK}>
            Before &amp; After
          </NavLink>

          <Dropdown
            label="Service Areas"
            open={areasOpen}
            setOpen={setAreasOpen}
          >
            <div className="grid grid-cols-2 gap-1 p-3">
              {serviceAreas.map((a) => (
                <Link
                  key={a}
                  to="/service-areas"
                  onClick={() => setAreasOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {a}
                </Link>
              ))}
            </div>
          </Dropdown>

          <NavLink to="/blog" className={NAV_LINK}>
            Blog
          </NavLink>

          <NavLink to="/contact" className={NAV_LINK}>
            Contact
          </NavLink>
        </nav>

        {/* ===== RIGHT SIDE ===== */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Desktop Call Button */}
          <a
            href="tel:+16476195445"
            className="hidden items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white shadow-panel transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-dark hover:shadow-panel-lg md:flex"
          >
            <Phone
              size={16}
              className="animate-phone-ring"
            />

            +1 (647) 619-5445
          </a>

          {/* Desktop Book Online */}
          <Link
            to="/contact"
            className="hidden rounded-full border-2 border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-ink md:inline-flex"
          >
            Book online
          </Link>

          {/* ===== MOBILE CALL BUTTON ===== */}
          <a
            href="tel:+16476195445"
            className="flex items-center gap-1.5 rounded-full bg-red px-3 py-2 text-xs font-bold text-white shadow-md transition-all duration-300 hover:bg-red-dark sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm lg:hidden"
            aria-label="Call +1 (647) 619-5445"
          >
            <Phone size={16} className="animate-phone-ring sm:size-[18px]" />

            <span className="whitespace-nowrap">
              +1 (647) 619-5445
            </span>
          </a>

          {/* ===== MOBILE HAMBURGER ===== */}
          <button
            className="rounded-md p-1.5 text-white lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ===== MOBILE NAVIGATION MENU ===== */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-ink lg:hidden"
          >
            <div className="flex flex-col gap-0.5 px-4 py-3">
              {[
                ["Home", "/"],
                ["Installation", "/installation"],
                ["Before & After", "/portfolio"],
                ["Service Areas", "/service-areas"],
                ["About", "/about"],
                ["Blog", "/blog"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {label}
                </Link>
              ))}

              <a
                href="tel:+16476195445"
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-dark"
              >
                <Phone size={16} />

                Call +1 (647) 619-5445
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes phone-ring {
          0%, 100% { transform: rotate(0deg); }
          15% { transform: rotate(12deg); }
          30% { transform: rotate(-12deg); }
          45% { transform: rotate(8deg); }
          60% { transform: rotate(-8deg); }
          75% { transform: rotate(4deg); }
          90% { transform: rotate(-4deg); }
        }

        .animate-phone-ring {
          animation: phone-ring 1.6s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
}