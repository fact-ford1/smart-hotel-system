"use client";

import { useEffect, useState } from "react";
import {
  FiAward,
  FiArrowRight,
  FiBriefcase,
  FiTruck,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiCoffee,
  FiDroplet,
  FiFacebook,
  FiGlobe,
  FiHeart,
  FiInstagram,
  FiLink,
  FiLock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
  FiShield,
  FiSmartphone,
  FiZap,
  FiStar,
  FiSun,
  FiUsers,
  FiWifi,
  FiYoutube,
} from "react-icons/fi";

const features = [
  { icon: FiLock, title: "Smart PIN Room Access", text: "Secure, seamless entry with biometric-ready smart locks." },
  { icon: FiSmartphone, title: "Mobile Money Payments", text: "Fast and trusted cashless transactions for every stay." },
  { icon: FiWifi, title: "Ultra-fast WiFi", text: "Reliable high-speed connectivity for business and leisure." },
  { icon: FiCoffee, title: "Fine Dining Restaurant", text: "World-class cuisine prepared with curated local flavors." },
  { icon: FiClock, title: "24/7 Concierge", text: "Dedicated assistance for every guest moment around the clock." },
  { icon: FiTruck, title: "Secure Parking", text: "Private, monitored parking for peace of mind." },
  { icon: FiBriefcase, title: "Executive Conference Rooms", text: "Elegant meeting spaces equipped for modern business events." },
  { icon: FiShield, title: "Daily Housekeeping", text: "Impeccable service with smart room readiness monitoring." },
];

const values = [
  { title: "Integrity", text: "Honest service, respectful care, and transparent hospitality." },
  { title: "Innovation", text: "Intelligent systems that elevate comfort and efficiency." },
  { title: "Luxury", text: "Refined experiences shaped by meticulous attention to detail." },
  { title: "Guest Satisfaction", text: "Every stay is tailored around comfort, anticipation, and delight." },
];

const team = [
  { name: "Amina Rahman", role: "General Manager", intro: "Leading with elegance, vision, and a passion for elevated service.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80" },
  { name: "Daniel Brooks", role: "Reception Supervisor", intro: "Ensuring every arrival feels seamless, warm, and personal.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80" },
  { name: "Nadia Lewis", role: "Guest Relations", intro: "Crafting memorable stays with thoughtful, attentive care.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80" },
  { name: "Henry Cole", role: "Executive Chef", intro: "Bringing culinary artistry and signature indulgence to every plate.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
];

const testimonials = [
  {
    name: "Lina Morales",
    country: "Dubai",
    review: "Every detail felt tailored to perfection. The smart room experience and service were beyond expectations.",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Marcus Chen",
    country: "Singapore",
    review: "A stunning fusion of luxury and technology. Check-in and payments were effortless and elegant.",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sofia Patel",
    country: "London",
    review: "The atmosphere is calm, premium, and deeply welcoming. It felt like a true retreat from the world.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  },
];

const timeline = [
  "Phone OTP Authentication",
  "Online Reservation",
  "Mobile Money Payment",
  "Booking ID Generated",
  "PIN Generated",
  "SMS Notification",
  "RFID Assigned",
  "Smart Door Unlock",
  "Digital Checkout",
];

const faqItems = [
  { question: "How do I check in?", answer: "Arrival is effortless with our digital check-in, OTP verification, and smart room access." },
  { question: "How does PIN access work?", answer: "A secure PIN is generated for your stay and linked to your room for contactless entry." },
  { question: "Can I pay with Mobile Money?", answer: "Yes. We support fast mobile money payments for bookings and in-stay services." },
  { question: "Can I modify my reservation?", answer: "Absolutely. Our concierge team can assist with changes, upgrades, and extensions." },
  { question: "Do you provide airport pickup?", answer: "Yes, our concierge can arrange private airport transfers with advance notice." },
];

export default function AboutPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.16 }
    );

    revealElements.forEach((element) => observer.observe(element));

    const counters = document.querySelectorAll<HTMLElement>("[data-target]");
    counters.forEach((counter) => {
      const target = Number(counter.getAttribute("data-target") ?? 0);
      const suffix = counter.getAttribute("data-suffix") ?? "";
      const prefix = counter.getAttribute("data-prefix") ?? "";
      const duration = 1400;
      const startTime = performance.now();

      const tick = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        counter.textContent = `${prefix}${value}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

        :root {
          color-scheme: light;
        }

        body {
          margin: 0;
          background: #f8fafc;
          color: #111827;
          font-family: 'Inter', sans-serif;
        }

        * { box-sizing: border-box; }

        .about-page {
          overflow-x: hidden;
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        }

        .reveal {
          opacity: 0;
          transform: translateY(26px);
          transition: all 0.8s ease;
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section {
          padding: 96px 24px;
          max-width: 1280px;
          margin: 0 auto;
        }

        .hero {
          min-height: 100vh;
          background-image: linear-gradient(120deg, rgba(11,31,75,0.83), rgba(65,105,225,0.48)), url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          color: white;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(212,175,55,0.18), transparent 32%);
          pointer-events: none;
        }

        .nav {
          max-width: 1280px;
          margin: 0 auto;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          position: relative;
          z-index: 2;
        }

        .brand {
          font-family: 'Playfair Display', serif;
          font-size: 1.25rem;
          letter-spacing: 0.06em;
          font-weight: 700;
        }

        .nav-links {
          display: flex;
          gap: 20px;
          font-size: 0.95rem;
          color: rgba(255,255,255,0.9);
        }

        .hero-content {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 48px 24px 72px;
          position: relative;
          z-index: 2;
        }

        .hero-card {
          max-width: 760px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,0.22);
          border-radius: 32px;
          padding: 48px 32px;
          box-shadow: 0 24px 60px rgba(11,31,75,0.2);
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 999px;
          background: rgba(255,255,255,0.16);
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-size: 0.78rem;
          margin-bottom: 18px;
        }

        h1, h2, h3 {
          font-family: 'Playfair Display', serif;
          margin: 0;
        }

        .hero h1 {
          font-size: clamp(2.3rem, 5vw, 4.2rem);
          line-height: 1.05;
          margin-bottom: 18px;
        }

        .hero p {
          font-size: 1.05rem;
          line-height: 1.8;
          color: rgba(255,255,255,0.85);
          margin: 0 auto 28px;
          max-width: 640px;
        }

        .button-row {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          text-decoration: none;
          font-weight: 600;
        }

        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(11,31,75,0.18);
        }

        .btn-primary {
          background: linear-gradient(135deg, #4169e1, #2f52c9);
          color: white;
        }

        .btn-secondary {
          background: rgba(255,255,255,0.18);
          color: white;
          backdrop-filter: blur(10px);
        }

        .scroll-indicator {
          margin-top: 32px;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.8);
          font-size: 0.9rem;
          animation: float 2.2s ease-in-out infinite;
        }

        .glass-card {
          background: rgba(255,255,255,0.74);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,0.7);
          box-shadow: 0 20px 50px rgba(15,23,42,0.08);
        }

        .story-grid,
        .mission-grid,
        .showcase-grid,
        .team-grid,
        .testimonial-grid {
          display: grid;
          gap: 24px;
        }

        .story-grid {
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
        }

        .story-image,
        .showcase-card img,
        .sustainability-image img,
        .team-card img,
        .testimonial-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .story-image {
          border-radius: 32px;
          overflow: hidden;
          min-height: 460px;
          box-shadow: 0 22px 60px rgba(15,23,42,0.16);
        }

        .story-content,
        .showcase-card,
        .sustainability-content,
        .location-card,
        .cta-card {
          border-radius: 32px;
          padding: 32px;
        }

        .story-content p,
        .showcase-card p,
        .mission-card p,
        .faq-answer,
        .footer-text,
        .contact-item,
        .location-card p,
        .cta-card p {
          color: #6b7280;
          line-height: 1.8;
        }

        .section-title {
          font-size: clamp(1.8rem, 3.2vw, 2.5rem);
          margin-bottom: 12px;
          color: #0b1f4b;
        }

        .section-intro {
          color: #6b7280;
          max-width: 680px;
          margin-bottom: 32px;
          line-height: 1.8;
        }

        .mission-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .mission-card {
          border-radius: 28px;
          padding: 28px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .mission-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 40px rgba(65,105,225,0.14);
        }

        .icon-box {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          background: linear-gradient(135deg, rgba(65,105,225,0.16), rgba(212,175,55,0.12));
          color: #4169e1;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }

        .feature-card {
          border-radius: 24px;
          padding: 22px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          border: 1px solid rgba(15,23,42,0.06);
          background: linear-gradient(145deg, #ffffff, #f8fbff);
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(65,105,225,0.12);
        }

        .feature-card h3 {
          font-size: 1.02rem;
          margin: 10px 0 8px;
          color: #0b1f4b;
        }

        .feature-card p {
          margin: 0;
          color: #6b7280;
          font-size: 0.96rem;
          line-height: 1.7;
        }

        .showcase-grid {
          grid-template-columns: 1fr;
        }

        .showcase-card {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 24px;
          align-items: center;
          margin-bottom: 24px;
          min-height: 330px;
        }

        .showcase-card:nth-child(even) .card-image {
          order: 2;
        }

        .card-image {
          border-radius: 24px;
          overflow: hidden;
          min-height: 300px;
          box-shadow: 0 18px 48px rgba(15,23,42,0.12);
        }

        .showcase-card h3 {
          font-size: 1.45rem;
          color: #0b1f4b;
          margin-bottom: 12px;
        }

        .timeline {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-top: 20px;
        }

        .timeline-card {
          padding: 18px;
          border-radius: 20px;
          background: linear-gradient(145deg, #ffffff, #f8fbff);
          border: 1px solid rgba(65,105,225,0.12);
          text-align: center;
          color: #0b1f4b;
          font-weight: 600;
          box-shadow: 0 10px 26px rgba(15,23,42,0.06);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .stat-card {
          border-radius: 24px;
          padding: 28px 20px;
          text-align: center;
          background: linear-gradient(145deg, #ffffff, #f7f9ff);
          box-shadow: 0 18px 42px rgba(15,23,42,0.08);
        }

        .stat-card strong {
          display: block;
          font-size: 2rem;
          color: #4169e1;
          margin-bottom: 8px;
        }

        .stat-card span {
          color: #6b7280;
          font-size: 0.96rem;
        }

        .team-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .team-card {
          border-radius: 24px;
          overflow: hidden;
          background: white;
          box-shadow: 0 18px 48px rgba(15,23,42,0.08);
          transition: transform 0.25s ease;
        }

        .team-card:hover {
          transform: translateY(-4px);
        }

        .team-card img {
          height: 240px;
        }

        .team-body {
          padding: 20px;
        }

        .team-body h3 {
          font-size: 1.1rem;
          color: #0b1f4b;
          margin-bottom: 6px;
        }

        .team-role {
          color: #4169e1;
          font-weight: 600;
          margin-bottom: 10px;
          font-size: 0.95rem;
        }

        .team-body p {
          color: #6b7280;
          font-size: 0.95rem;
          line-height: 1.7;
        }

        .team-links {
          display: flex;
          gap: 10px;
          margin-top: 14px;
          color: #0b1f4b;
        }

        .testimonial-grid {
          grid-template-columns: 1.06fr 0.94fr;
          align-items: center;
        }

        .testimonial-card {
          border-radius: 28px;
          overflow: hidden;
          background: white;
          box-shadow: 0 18px 44px rgba(15,23,42,0.08);
        }

        .testimonial-card img {
          height: 240px;
        }

        .testimonial-body {
          padding: 24px;
        }

        .testimonial-meta {
          display: flex;
          justify-content: space-between;
          margin-top: 14px;
          color: #6b7280;
          font-size: 0.95rem;
        }

        .carousel-nav {
          display: flex;
          gap: 10px;
          margin-top: 18px;
        }

        .carousel-nav button {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: none;
          background: #0b1f4b;
          color: white;
          cursor: pointer;
        }

        .awards-row {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .award-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 18px;
          border-radius: 999px;
          background: linear-gradient(145deg, #ffffff, #f8fafc);
          box-shadow: 0 12px 24px rgba(15,23,42,0.07);
          color: #0b1f4b;
          font-weight: 600;
        }

        .sustainability-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 24px;
          align-items: center;
        }

        .sustainability-image {
          border-radius: 32px;
          overflow: hidden;
          min-height: 420px;
          box-shadow: 0 18px 48px rgba(15,23,42,0.16);
        }

        .pill-list {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .pill-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 999px;
          background: #f8fafc;
          color: #0b1f4b;
          font-weight: 600;
        }

        .location-card {
          background: linear-gradient(145deg, #ffffff, #f7f9ff);
          box-shadow: 0 18px 46px rgba(15,23,42,0.08);
        }

        .map-frame {
          border: 0;
          border-radius: 24px;
          width: 100%;
          height: 320px;
          margin-top: 18px;
        }

        .faq-list {
          display: grid;
          gap: 14px;
        }

        .faq-item {
          border-radius: 18px;
          padding: 18px 20px;
          background: white;
          border: 1px solid rgba(15,23,42,0.08);
          box-shadow: 0 10px 24px rgba(15,23,42,0.05);
        }

        .faq-question {
          width: 100%;
          border: none;
          background: transparent;
          display: flex;
          justify-content: space-between;
          align-items: center;
          text-align: left;
          font-size: 1rem;
          font-weight: 600;
          color: #0b1f4b;
          cursor: pointer;
          padding: 0;
        }

        .faq-answer {
          margin-top: 10px;
          line-height: 1.7;
        }

        .cta-card {
          background-image: linear-gradient(120deg, rgba(11,31,75,0.9), rgba(65,105,225,0.8)), url('https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1800&q=80');
          background-size: cover;
          color: white;
          text-align: center;
          box-shadow: 0 24px 60px rgba(15,23,42,0.16);
        }

        .cta-card p {
          color: rgba(255,255,255,0.82);
          max-width: 640px;
          margin: 12px auto 28px;
        }

        footer {
          background: #0b1f4b;
          color: white;
          padding: 72px 24px 24px;
        }

        .footer-grid {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1fr 1fr;
          gap: 24px;
        }

        .footer-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.15rem;
          margin-bottom: 12px;
        }

        .footer-links {
          display: grid;
          gap: 8px;
          color: rgba(255,255,255,0.78);
        }

        .footer-socials {
          display: flex;
          gap: 10px;
          margin-top: 16px;
        }

        .footer-socials a {
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.1);
        }

        .newsletter {
          display: flex;
          gap: 10px;
          margin-top: 14px;
          flex-wrap: wrap;
        }

        .newsletter input {
          flex: 1;
          min-width: 220px;
          border: none;
          border-radius: 999px;
          padding: 12px 16px;
          outline: none;
        }

        .newsletter button {
          border: none;
          border-radius: 999px;
          background: linear-gradient(135deg, #d4af37, #b98b25);
          color: #0b1f4b;
          padding: 12px 16px;
          font-weight: 700;
        }

        .footer-bottom {
          max-width: 1280px;
          margin: 24px auto 0;
          padding-top: 18px;
          border-top: 1px solid rgba(255,255,255,0.12);
          display: flex;
          justify-content: space-between;
          color: rgba(255,255,255,0.72);
          font-size: 0.9rem;
          gap: 12px;
          flex-wrap: wrap;
        }

        @media (max-width: 1024px) {
          .feature-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .timeline { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .story-grid, .testimonial-grid, .sustainability-grid, .showcase-card { grid-template-columns: 1fr; }
          .showcase-card:nth-child(even) .card-image { order: 0; }
          .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 720px) {
          .nav-links { display: none; }
          .section { padding: 72px 18px; }
          .hero-card { padding: 34px 20px; }
          .feature-grid, .mission-grid, .team-grid, .stats-grid, .timeline, .footer-grid { grid-template-columns: 1fr; }
          .story-image, .sustainability-image, .card-image { min-height: 280px; }
          .story-content, .showcase-card, .sustainability-content, .location-card, .cta-card { padding: 24px; }
          .testimonial-card img { height: 200px; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(10px); }
        }
      `}</style>

      <header className="hero">
        <nav className="nav">
          <div className="brand">Grand Royal Smart Hotel</div>
          <div className="nav-links">
            <span>About</span>
            <span>Rooms</span>
            <span>Dining</span>
            <span>Contact</span>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-card reveal">
            <div className="eyebrow"><FiZap size={14} /> Luxury Smart Hospitality</div>
            <h1>About Grand Royal Smart Hotel</h1>
            <p>Where timeless luxury meets intelligent hospitality, blending elegant comfort with seamless technology for unforgettable stays.</p>
            <div className="button-row">
              <a href="#rooms" className="btn btn-primary">Explore Rooms <FiArrowRight /></a>
              <a href="#contact" className="btn btn-secondary">Make Reservation <FiArrowRight /></a>
            </div>
            <div className="scroll-indicator">
              <FiChevronDown size={16} /> Scroll to Discover
            </div>
          </div>
        </div>
      </header>

      <section className="section story-grid reveal">
        <div className="story-image">
          <img src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80" alt="Luxury hotel facade" />
        </div>
        <div className="story-content glass-card">
          <div className="eyebrow" style={{ background: "rgba(65,105,225,0.09)", color: "#4169e1", marginBottom: 16 }}>
            <FiHeart size={14} /> Our Story
          </div>
          <h2 className="section-title">Crafting modern luxury with thoughtful intelligence</h2>
          <p>
            Our journey began with a clear vision: redefine hospitality by combining timeless luxury with smart automation. Grand Royal Smart Hotel was built to deliver comfort, security, and unforgettable experiences through technology that feels invisible and effortless.
          </p>
          <p>
            From intelligent room access and seamless payments to concierge-led service and beautifully designed spaces, every detail is shaped to make each stay feel elevated, personal, and deeply reassuring.
          </p>
        </div>
      </section>

      <section className="section reveal">
        <div className="mission-grid">
          <div className="mission-card glass-card">
            <div className="icon-box"><FiTargetIcon /></div>
            <h3 className="section-title" style={{ fontSize: "1.35rem", marginBottom: 10 }}>Our Mission</h3>
            <p>Deliver exceptional hospitality through innovation, personalized care, and unforgettable guest experiences that feel both effortless and indulgent.</p>
          </div>
          <div className="mission-card glass-card">
            <div className="icon-box"><FiGlobe /></div>
            <h3 className="section-title" style={{ fontSize: "1.35rem", marginBottom: 10 }}>Our Vision</h3>
            <p>Become Africa&apos;s leading smart luxury hotel recognized for excellence, sustainability, and technology-driven hospitality that sets new standards.</p>
          </div>
        </div>
      </section>

      <section className="section reveal" id="rooms">
        <h2 className="section-title">Why Guests Choose Us</h2>
        <p className="section-intro">Elegant comfort, intuitive service, and carefully curated amenities designed to make every stay feel effortless and extraordinary.</p>
        <div className="feature-grid">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="feature-card">
                <div className="icon-box"><Icon size={20} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section reveal">
        <div className="showcase-grid">
          <div className="showcase-card glass-card">
            <div className="card-image">
              <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80" alt="Luxury suite" />
            </div>
            <div>
              <h3>Luxury Suite</h3>
              <p>Spacious suites with panoramic views, sculptural interiors, and a serene atmosphere that feels like a private retreat.</p>
            </div>
          </div>

          <div className="showcase-card glass-card">
            <div className="card-image">
              <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80" alt="Executive room" />
            </div>
            <div>
              <h3>Executive Room</h3>
              <p>Refined work and leisure spaces designed for comfort, productivity, and quiet sophistication.</p>
            </div>
          </div>

          <div className="showcase-card glass-card">
            <div className="card-image">
              <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80" alt="Infinity pool" />
            </div>
            <div>
              <h3>Infinity Pool</h3>
              <p>Discover a calming retreat with skyline views, serene lighting, and a polished luxury ambiance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <h2 className="section-title">Smart Hotel Technology</h2>
        <p className="section-intro">From reservation to checkout, every stage of the guest journey is beautifully connected through secure, intelligent systems.</p>
        <div className="timeline">
          {timeline.map((step) => (
            <div key={step} className="timeline-card">
              <div style={{ color: "#4169e1", marginBottom: 8 }}><FiZap size={16} /></div>
              {step}
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <h2 className="section-title">Our Values</h2>
        <div className="feature-grid">
          {values.map((item) => (
            <div key={item.title} className="feature-card">
              <div className="icon-box"><FiCheckCircle size={20} /></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <h2 className="section-title">A Reputation Built on Excellence</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <strong data-target="12" data-suffix="+">0</strong>
            <span>Years Experience</span>
          </div>
          <div className="stat-card">
            <strong data-target="500" data-suffix="+">0</strong>
            <span>Luxury Rooms</span>
          </div>
          <div className="stat-card">
            <strong data-target="250000" data-suffix="+">0</strong>
            <span>Happy Guests</span>
          </div>
          <div className="stat-card">
            <strong data-target="98" data-suffix="%">0</strong>
            <span>Guest Satisfaction</span>
          </div>
          <div className="stat-card">
            <strong>24/7</strong>
            <span>Guest Support</span>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <h2 className="section-title">Meet Our Team</h2>
        <p className="section-intro">A passionate group of hospitality professionals united by style, care, and service precision.</p>
        <div className="team-grid">
          {team.map((member) => (
            <div key={member.name} className="team-card">
              <img src={member.image} alt={member.name} />
              <div className="team-body">
                <h3>{member.name}</h3>
                <div className="team-role">{member.role}</div>
                <p>{member.intro}</p>
                <div className="team-links">
                  <FiLink size={16} />
                  <FiMail size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} />
            <div className="testimonial-body">
              <div style={{ color: "#d4af37", display: "flex", gap: 4 }}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <FiStar key={index} size={16} />
                ))}
              </div>
              <p style={{ color: "#111827", fontSize: "1.05rem", lineHeight: 1.8, margin: "14px 0" }}>
                {testimonials[activeTestimonial].review}
              </p>
              <div style={{ fontWeight: 700, color: "#0b1f4b" }}>{testimonials[activeTestimonial].name}</div>
              <div className="testimonial-meta">
                <span>{testimonials[activeTestimonial].country}</span>
                <span>Verified Guest</span>
              </div>
              <div className="carousel-nav">
                <button onClick={() => setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))} aria-label="Previous testimonial"><FiChevronLeft /></button>
                <button onClick={() => setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))} aria-label="Next testimonial"><FiChevronRight /></button>
              </div>
            </div>
          </div>
          <div className="glass-card" style={{ borderRadius: 28, padding: 28 }}>
            <div className="eyebrow" style={{ background: "rgba(212,175,55,0.14)", color: "#b98b25", marginBottom: 16 }}><FiAward size={14} /> Awards & Recognition</div>
            <h2 className="section-title">Recognized for excellence and innovation</h2>
            <div className="awards-row">
              <div className="award-badge"><FiAward /> Best Luxury Hotel 2025</div>
              <div className="award-badge"><FiAward /> Smart Hospitality Award</div>
              <div className="award-badge"><FiAward /> TripAdvisor Travelers&apos; Choice</div>
              <div className="award-badge"><FiAward /> Booking.com Review Award</div>
              <div className="award-badge"><FiAward /> Green Hotel Certification</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="sustainability-grid">
          <div className="sustainability-image">
            <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80" alt="Nature and hotel" />
          </div>
          <div className="sustainability-content glass-card">
            <div className="eyebrow" style={{ background: "rgba(65,105,225,0.08)", color: "#4169e1", marginBottom: 14 }}><FiSun size={14} /> Sustainability</div>
            <h2 className="section-title">Committed to responsible luxury</h2>
            <p>We believe unforgettable hospitality can also be kind to the planet. Our operations are shaped by thoughtful sustainability practices and a deep respect for local communities.</p>
            <div className="pill-list">
              <div className="pill-item"><FiSun /> Solar energy</div>
              <div className="pill-item"><FiDroplet /> Water conservation</div>
              <div className="pill-item"><FiRefreshCw /> Plastic reduction</div>
              <div className="pill-item"><FiUsers /> Community support</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="location-card">
          <h2 className="section-title">Interactive Hotel Location</h2>
          <p>Set on the edge of the city, our property offers easy access to the airport, cultural landmarks, fine dining, and premier shopping destinations.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, marginTop: 16 }}>
            <div><strong>Address</strong><p>12 Royal Avenue, Nairobi, Kenya</p></div>
            <div><strong>Nearby Airport</strong><p>Jomo Kenyatta International Airport · 25 min</p></div>
            <div><strong>Tourist Attractions</strong><p>National Museum · Nairobi Arboretum</p></div>
            <div><strong>Restaurants & Shopping</strong><p>Westlands Mall · Open-air dining</p></div>
          </div>
          <iframe
            title="Hotel location"
            className="map-frame"
            src="https://www.google.com/maps?q=Grand%20Royal%20Smart%20Hotel%20Nairobi&output=embed"
          />
        </div>
      </section>

      <section className="section reveal">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <div key={item.question} className="faq-item">
              <button className="faq-question" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                <span>{item.question}</span>
                {openFaq === index ? <FiChevronDown style={{ transform: "rotate(180deg)" }} /> : <FiChevronDown />}
              </button>
              {openFaq === index && <div className="faq-answer">{item.answer}</div>}
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <div className="cta-card">
          <h2 className="section-title" style={{ color: "white" }}>Experience Smart Luxury Today</h2>
          <p>Reserve your stay and discover a new era of intelligent hospitality designed around comfort, elegance, and seamless innovation.</p>
          <div className="button-row">
            <a href="#contact" className="btn btn-primary">Book Your Stay <FiArrowRight /></a>
            <a href="#rooms" className="btn btn-secondary">Explore Rooms <FiArrowRight /></a>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-grid">
          <div>
            <div className="footer-title">Grand Royal Smart Hotel</div>
            <p className="footer-text">Luxury hospitality reimagined through smart systems, refined design, and heartfelt service.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FiLink /></a>
              <a href="#" aria-label="YouTube"><FiYoutube /></a>
            </div>
          </div>
          <div>
            <div className="footer-title">Quick Links</div>
            <div className="footer-links">
              <span>Home</span>
              <span>Rooms</span>
              <span>About</span>
              <span>Dining</span>
              <span>Gallery</span>
              <span>Contact</span>
              <span>FAQ</span>
            </div>
          </div>
          <div>
            <div className="footer-title">Contact Information</div>
            <div className="footer-links">
              <div className="contact-item"><FiMapPin style={{ marginRight: 8 }} /> 12 Royal Avenue, Nairobi</div>
              <div className="contact-item"><FiPhone style={{ marginRight: 8 }} /> +254 700 000 000</div>
              <div className="contact-item"><FiMail style={{ marginRight: 8 }} /> reservations@grandroyal.com</div>
              <div className="contact-item"><FiGlobe style={{ marginRight: 8 }} /> www.grandroyal.com</div>
            </div>
          </div>
          <div>
            <div className="footer-title">Newsletter</div>
            <p className="footer-text">Receive luxury offers, property updates, and curated travel inspiration.</p>
            <div className="newsletter">
              <input type="email" placeholder="Email address" />
              <button>Subscribe</button>
            </div>
            <p className="footer-text" style={{ marginTop: 12, fontSize: "0.9rem" }}>Your privacy is always protected.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Grand Royal Smart Hotel. All Rights Reserved.</span>
          <span>Privacy Policy • Terms & Conditions • Cookie Policy</span>
        </div>
      </footer>
    </main>
  );
}

function FiTargetIcon(props: { size?: number }) {
  return (
    <svg width={props.size ?? 20} height={props.size ?? 20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
    </svg>
  );
}