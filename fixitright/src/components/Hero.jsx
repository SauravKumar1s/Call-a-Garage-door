import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import config from "../../src/config"; // adjust path

import {
  Phone,
  ChevronRight,
  Clock,
  Star,
  User,
  X,
  CheckCircle,
  Loader2,
  AlertTriangle,
} from "lucide-react";

// ✅ EDIT THIS OBJECT to change any text, numbers, or contact info
const content = {
  subTagline: "GARAGE DOOR REPAIR & INSTALLATION",
  title: "Garage Door Repair & Installation",
  subtitle: "Toronto & Across the GTA",
  description:
    "We fix all types of garage door problems – from broken springs and cables to openers and panels. Fast, reliable service you can count on.",
  phone: "+1 (647) 619-5445",
  ctaText: "Request Service Online",
  bottomTagline: "RESIDENTIAL GARAGE DOOR REPAIR & REPLACEMENT EXPERTS",

  googleReviews: [
    { name: "Michael T.", rating: 5, date: "2 weeks ago", text: "Called them for a broken spring and they showed up fast. Highly recommend!" },
    { name: "Sarah L.", rating: 5, date: "3 weeks ago", text: "Amazing service! Our garage door opener died on a Sunday and they came within 2 hours." },
    { name: "David R.", rating: 5, date: "1 month ago", text: "New door installation looks fantastic. The team was clean, polite, and finished ahead of schedule." },
  ],

  form: {
    nameLabel: "Name",
    namePlaceholder: "Your full name",
    phoneLabel: "Phone",
    phonePlaceholder: "(416) 555-1234",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    cityLabel: "City",
    cityPlaceholder: "e.g., Toronto",
    serviceLabel: "- Service Needed -",
    serviceOptions: [
      "Door won't open or door won't close",
      "Door reverses unexpectedly",
      "Loud or unusual noises",
      "Door stuck in one position",
      "Broken or worn springs",
      "Off-track door panels",
      "Remote or wall control not responding",
      "Slow, jerky, or uneven door movement",
      "Loose, frayed, or damaged cables",
      "Door operates intermittently",
    ],
    messageLabel: "Message",
    messagePlaceholder: "Tell us what happened...",
    submitText: "Request Service",
  },

  footerNote: "For urgent service, call us directly. 24/7 service available.",

  notifications: [
    { name: "Mike", city: "Vaughan", service: "Spring Replacement", time: "2 min ago" },
    { name: "Sarah", city: "Toronto", service: "Opener Repair", time: "5 min ago" },
    { name: "David", city: "Mississauga", service: "Cable Repair", time: "12 min ago" },
    { name: "Emily", city: "Brampton", service: "Panel Replacement", time: "18 min ago" },
    { name: "James", city: "Richmond Hill", service: "Full Installation", time: "22 min ago" },
  ],
};

export default function Hero() {
  const [showNotification, setShowNotification] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(content.notifications[0]);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [formState, setFormState] = useState({
    service: "",
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | 'fallback' | null
  const formRef = useRef(null);

  // Social proof notification logic
  useEffect(() => {
    const timer = setTimeout(() => {
      const random = content.notifications[Math.floor(Math.random() * content.notifications.length)];
      setCurrentNotification(random);
      setShowNotification(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showNotification) return;
    const interval = setInterval(() => {
      const random = content.notifications[Math.floor(Math.random() * content.notifications.length)];
      setCurrentNotification(random);
    }, 10000);
    return () => clearInterval(interval);
  }, [showNotification]);

  // Auto‑rotate Google reviews
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReviewIndex((prev) => (prev + 1) % content.googleReviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentReview = content.googleReviews[currentReviewIndex];

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  // Submit handler using Web3Forms + fallback
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("🚀 Form submitted! Data:", formState);

    setIsSubmitting(true);
    setSubmitStatus(null);

    // ⚠️ REPLACE THIS WITH YOUR REAL ACCESS KEY FROM web3forms.com
    const ACCESS_KEY = config.WEB3FORMS_ACCESS_KEY;

    const formData = new FormData();
    formData.append("access_key", ACCESS_KEY);
    formData.append("service", formState.service || "Not provided");
    formData.append("name", formState.name || "Not provided");
    formData.append("phone", formState.phone || "Not provided");
    formData.append("email", formState.email || "Not provided");
    formData.append("city", formState.city || "Not provided");
    formData.append("message", formState.message || "Not provided");
    formData.append("subject", `New Service Request from ${formState.name || "Customer"}`);

    console.log("📡 Sending request to Web3Forms...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("✅ Web3Forms response:", data);

      if (data.success) {
        setSubmitStatus("success");
        setFormState({
          service: "",
          name: "",
          phone: "",
          email: "",
          city: "",
          message: "",
        });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch (error) {
      console.error("❌ Web3Forms error:", error);

      // FALLBACK: Open default email client
      const mailtoLink = `mailto:optimumgaragedoorca@gmail.com?subject=New Garage Door Service Request&body=${encodeURIComponent(
        `Service: ${formState.service}\nName: ${formState.name}\nPhone: ${formState.phone}\nEmail: ${formState.email}\nCity: ${formState.city}\nMessage: ${formState.message}`
      )}`;
      console.log("📧 Falling back to mailto:", mailtoLink);

      setSubmitStatus("fallback");
      window.location.href = mailtoLink;
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0djJIMjR2LTJoMTJ6bTAtNnYySDI0di0yaDEyem0tNiA0djJIMjR2LTJoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="text-center lg:text-left"
            >
              <p className="text-sm font-medium uppercase tracking-wider text-amber-600 sm:text-xs">
                {content.subTagline}
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl font-extrabold leading-tight text-gray-900 sm:text-3xl lg:text-4xl"
            >
              {content.title}
              <br />
              <span className="text-red-600">{content.subtitle}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-lg text-sm leading-relaxed text-gray-600 sm:text-base"
            >
              {content.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center justify-center space-y-2"
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-3 rounded-full border-2 border-red-500/60"
                  animate={{ scale: [1, 2], opacity: [0.7, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
                />
                <motion.a
                  href={`tel:${content.phone.replace(/-/g, "")}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative z-10 flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-white shadow-lg shadow-red-200 transition hover:bg-red-700 sm:px-6 sm:py-3"
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                >
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 0.7 }}
                  >
                    <Phone size={16} className="fill-current sm:size-[20px]" />
                  </motion.span>
                  <span className="text-sm font-bold tracking-wide sm:text-lg">{content.phone}</span>
                </motion.a>
              </div>
              <Link
                to="/request-service"
                className="group flex items-center gap-1 text-sm font-semibold text-amber-600 transition hover:text-amber-500 sm:text-base"
              >
                {content.ctaText}
                <ChevronRight size={14} className="transition-transform group-hover:translate-x-1 sm:size-[16px]" />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT COLUMN – Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative"
          >
            <div className="rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-gray-200 sm:p-7">
              <h2 className="mb-1 text-base font-bold text-gray-800 sm:text-xl">
                Request Garage Door Service
              </h2>
              <p className="mb-4 text-sm text-gray-500 sm:text-sm">
                Tell us what happened and our team will contact you as soon as possible.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-2 sm:space-y-3">
                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 sm:text-sm">
                    {content.form.serviceLabel}
                  </label>
                  <select
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm text-gray-800 transition hover:border-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 sm:px-3 sm:py-2 sm:text-base"
                  >
                    <option value="">Select a service</option>
                    {content.form.serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 sm:text-sm">
                      {content.form.nameLabel}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder={content.form.namePlaceholder}
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm text-gray-800 placeholder-gray-400 transition hover:border-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 sm:px-3 sm:py-2 sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 sm:text-sm">
                      {content.form.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder={content.form.phonePlaceholder}
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm text-gray-800 placeholder-gray-400 transition hover:border-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 sm:px-3 sm:py-2 sm:text-base"
                    />
                  </div>
                </div>

                {/* Email & City */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 sm:text-sm">
                      {content.form.emailLabel}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder={content.form.emailPlaceholder}
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm text-gray-800 placeholder-gray-400 transition hover:border-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 sm:px-3 sm:py-2 sm:text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 sm:text-sm">
                      {content.form.cityLabel}
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formState.city}
                      onChange={handleChange}
                      placeholder={content.form.cityPlaceholder}
                      className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm text-gray-800 placeholder-gray-400 transition hover:border-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 sm:px-3 sm:py-2 sm:text-base"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 sm:text-sm">
                    {content.form.messageLabel}
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    rows={2}
                    placeholder={content.form.messagePlaceholder}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-2 py-1.5 text-sm text-gray-800 placeholder-gray-400 transition hover:border-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 sm:px-3 sm:py-2 sm:text-base"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full rounded-lg px-4 py-2 text-sm font-bold text-white shadow-lg transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:px-5 sm:py-2.5 sm:text-base ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-red-600 hover:bg-red-700 shadow-red-200"
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    content.form.submitText
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle size={16} />
                    Request sent! We'll be in touch soon.
                  </div>
                )}
                {submitStatus === "fallback" && (
                  <div className="flex items-center gap-2 text-sm text-amber-600">
                    <AlertTriangle size={16} />
                    Opening email client…
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="flex items-center gap-2 text-sm text-red-600">
                    <X size={16} />
                    Something went wrong. Please call us directly.
                  </div>
                )}
              </form>

              <div className="mt-3 flex items-center gap-2 text-sm text-gray-500 sm:text-xs">
                <Phone size={12} className="text-red-500 sm:size-[14px]" />
                <span>{content.footerNote}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Google Review Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8"
        >
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-4 shadow-xl ring-1 ring-gray-200 sm:p-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-8">
              <div className="flex flex-col items-center sm:flex-row sm:items-start sm:gap-4">
                <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <div className="text-center sm:text-left">
                  <div className="flex items-center justify-center gap-0.5 text-amber-400 sm:justify-start sm:gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" strokeWidth={0} className="sm:size-[22px]" />
                    ))}
                  </div>
                  <p className="mt-1 text-lg font-extrabold text-gray-900 sm:text-2xl">4.9</p>
                  <p className="text-sm font-medium text-gray-700 sm:text-sm">350+ Google Reviews</p>
                </div>
              </div>
              <div className="hidden h-12 w-px bg-gray-200 sm:block" />
              <div className="flex items-center gap-2 text-gray-800 sm:gap-3">
                <Clock size={20} className="text-red-500 shrink-0 sm:size-[28px]" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide sm:text-base">Serving the GTA</p>
                  <p className="text-sm text-gray-600 sm:text-sm">7 Days a Week, 7am – Midnight</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-4 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-red-600 sm:text-lg">
            {content.bottomTagline}
          </p>
        </motion.div>
      </div>

      {/* Social Proof Floating Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="fixed bottom-4 right-4 z-50 max-w-[280px] rounded-xl bg-white p-3 shadow-2xl ring-1 ring-gray-200 sm:bottom-6 sm:right-6 sm:max-w-xs sm:p-4"
          >
            <div className="flex items-start gap-2 sm:gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 sm:h-10 sm:w-10">
                <User size={14} className="text-blue-600 sm:size-[20px]" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-800 sm:text-sm">
                  {currentNotification.name} from {currentNotification.city}
                </p>
                <p className="text-[10px] text-gray-500 sm:text-xs">
                  just booked a{" "}
                  <span className="font-medium text-gray-700">{currentNotification.service}</span>
                </p>
                <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">{currentNotification.time}</p>
              </div>
              <button
                onClick={() => setShowNotification(false)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <X size={12} className="sm:size-[16px]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}