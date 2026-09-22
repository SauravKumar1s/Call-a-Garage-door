import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import ServiceDetail from "./pages/ServiceDetail";
import Installation from "./pages/Installation";
import Portfolio from "./pages/Portfolio";
import ServiceAreas from "./pages/ServiceAreas";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { Phone } from "lucide-react";

// Phone number – keep in sync with your Hero / contact info
const PHONE = "+1 (647) 619-5445";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col font-body">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/installation" element={<Installation />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />

      {/* 📞 FIXED CALL BUTTON – always visible on every page */}
      <a
        href={`tel:${PHONE.replace(/-/g, "")}`}
        className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 text-white shadow-lg shadow-red-200 hover:bg-red-700 transition-all sm:bottom-6 sm:left-6 sm:px-5 sm:py-3"
      >
        <span className="animate-ring">
          <Phone size={18} className="sm:size-[22px]" />
        </span>
        <span className="text-sm font-bold tracking-wide sm:text-base">{PHONE}</span>
      </a>
    </div>
  );
}