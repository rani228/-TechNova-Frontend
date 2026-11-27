import React, { useEffect, useState } from "react";
import { FaArrowRight, FaCode, FaChevronLeft, FaChevronRight, FaTimes, FaUsers, FaShieldAlt, FaClock, FaCheckCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { getServicesPage } from "../api/Service";

const ServicesBannerImg = "https://png.pngtree.com/background/20210716/original/pngtree-dark-blue-polygonal-background-picture-image_1366215.jpg";

const defaultServices = [
  { title: "Software Development", category: "TECHNOLOGY", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800", description: "Custom software, built around your business. Fast, secure, and made to simplify your work.", details: "We build custom software, web apps & business tools. From idea to launch - planning, design, development, testing & support. Fast, secure & scalable software made for your business growth.", features: ["Expert Team", "Quality Assured", "Fast Delivery", "Dedicated Support"] },
  { title: "Web Development", category: "WEB", img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800", description: "Modern, responsive websites in React JS. Fast loading, clean design, perfect on every device.", details: "Modern, responsive websites in React JS. Fast loading, SEO friendly, mobile perfect. Business website, portfolio, landing page - sagla amhi banvto.", features: ["React JS Website", "Mobile Responsive", "SEO Friendly", "Fast Loading"] },
  { title: "App Development", category: "MOBILE", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800", description: "Powerful mobile apps for your business. Simple to use, fast, and built to keep your customers connected.", details: "Android & iOS mobile apps for your business. Easy to use, fast, secure. Customers la connect thevnyasathi best app - order, booking, payment sagla app madhe.", features: ["Android + iOS", "User Friendly", "Fast & Secure", "Play Store Setup"] },
  { title: "AI Solutions", category: "AI", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800", description: "Smart AI and automation that saves your time, reduces manual work, and helps your business grow faster.", details: "AI Chatbot, automation & smart tools. Manual kam kami kara, time vachva. AI ni tumcha business 24x7 chalel - customer reply, data, report sagla automatic.", features: ["AI Chatbot", "Automation", "Smart Tools", "24x7 Working"] },
  { title: "Search Engine Optimization", category: "SEO", img: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800", description: "Increase organic visibility, quality traffic & sales of your online business. Rank higher on Google with our SEO...", details: "Google var top la ya! Keyword research, on-page SEO, local SEO, Google Business Profile. Organic traffic vadhel, call & sales vadhtil.", features: ["Google Ranking", "Keyword Research", "Local SEO", "Monthly Report"] },
  { title: "UI/UX Design", category: "DESIGN", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800", description: "Beautiful, easy-to-use designs that your customers will love. Clean UI, smooth UX, built for conversions.", details: "Beautiful, easy-to-use designs. Logo, website design, app design, branding. Customer la avdel asa clean design - jo sales vadhel.", features: ["Modern Design", "Logo & Branding", "App & Web UI", "Easy To Use"] },
  { title: "Web Hosting", category: "HOSTING", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800", description: "Fast, secure & reliable hosting for your website. 99.9% uptime, free SSL, daily backup & 24x7 support.", details: "Fast, secure hosting. 99.9% uptime, Free SSL, Daily Backup, Domain + Email setup. Website kadhich band padnar nahi.", features: ["99.9% Uptime", "Free SSL", "Daily Backup", "24x7 Support"] },
  { title: "Cloud & AI Solutions", category: "CLOUD & AI", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800", description: "Secure cloud hosting, AI automation & smart solutions to grow your business faster. Scalable, safe and future-ready technology...", details: "Cloud hosting + AI automation. Secure, scalable, future-ready technology. Data safe, cost kami, business fast.", features: ["Cloud Hosting", "AI Automation", "Data Secure", "Scalable"] },
];

// Service -> Job Mapping
const SERVICE_TO_JOB = {
  "Software Development": "frontend-developer",
  "Web Development": "frontend-developer",
  "App Development": "react-native-developer",
  "UI/UX Design": "ui-ux-designer",
  "AI Solutions": "backend-developer",
  "Cloud & AI Solutions": "backend-developer",
  "Search Engine Optimization": "frontend-developer",
  "Web Hosting": "backend-developer",
};

function Services() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  useEffect(() => { getServicesPage().then(setData).catch(() => setData({})); }, []);
  if (!data) return <p className="home-loading">Loading...</p>;

  const apiServices = data.services || [];
  const merged = [...apiServices, ...defaultServices];
  const seen = new Set();
  const services = merged.filter((item) => {
    const name = (item.title || "").toLowerCase().trim();
    if (seen.has(name)) return false;
    seen.add(name);
    return true;
  }).slice(0, 9);
  const finalServices = services.length ? services : defaultServices;

  const bannerImg = data.topBanner?.imageUrl || ServicesBannerImg;
  const bannerDesc = data.topBanner?.description || "Technology, Strategy & Design all Under One Roof. Your Vision, Our Expertise, Measurable Results.";

  const selected = selectedIndex !== null ? finalServices[selectedIndex] : null;

  const nextService = () => { setSelectedIndex((prev) => (prev + 1) % finalServices.length); };
  const prevService = () => { setSelectedIndex((prev) => (prev - 1 + finalServices.length) % finalServices.length); };

  // Service Card -> Job Page
  const goToJob = (serviceTitle) => {
    const jobSlug = SERVICE_TO_JOB[serviceTitle] || "frontend-developer";
    setSelectedIndex(null);
    navigate("/careers/job/" + jobSlug);
  };

  const selectedDetails = selected ? (selected.details || selected.description) : "";
  const selectedFeatures = selected ? (selected.features?.length ? selected.features : (defaultServices.find(x => x.title === selected.title)?.features || ["Expert Team", "Quality Assured", "Fast Delivery", "Dedicated Support"])) : [];
  const featureIcons = [FaUsers, FaShieldAlt, FaClock, FaCheckCircle];

  return (
    <div className="services-page">
      <section className="about-top-housely services-top-banner">
        <img src={bannerImg} alt="TechNova Services" className="about-top-housely-img" />
        <div className="about-top-housely-overlay services-banner-second-style">
          <span className="about-top-who"><span className="who-line"></span> OUR SERVICES <span className="who-line"></span></span>
<h1 className="services-one-line-title">
  <span className="line-1">We  Build</span>
  <span className="line-2"> Digital   </span>
  <span className="line-3">Success.</span>
</h1>
          <p>{bannerDesc}</p>
        </div>
      </section>

      <section className="section services-new-section">
        <div className="services-new-grid">
          {finalServices.map((item, index) => {
            const d = defaultServices.find((x) => x.title.toLowerCase() === (item.title || "").toLowerCase()) || defaultServices[index] || defaultServices[0];
            const num = String(index + 1).padStart(2, "0");
            return (
              <div className="services-new-card" key={item.title + index}>
                <div className="services-new-img-box" onClick={() => setSelectedIndex(index)} style={{ cursor: "pointer" }}>
                  <img src={item.imageUrl || item.img || d.img} alt={item.title} />
                  <span className="services-new-num">{num}</span>
                  <div className="services-new-cat"><span className="cat-line"></span> {item.category || d.category}</div>
                </div>
                <button className="services-new-circle" onClick={() => setSelectedIndex(index)}><FaCode /></button>
                <div className="services-new-body">
                  <h3 onClick={() => setSelectedIndex(index)} style={{ cursor: "pointer" }}>{item.title}</h3>
                  <p>{item.description || d.description}</p>
                  <div className="services-new-bottom">
                    <span className="services-new-explore" onClick={() => setSelectedIndex(index)} style={{ cursor: "pointer" }}>EXPLORE SERVICE</span>
                    <span className="services-new-arrow" onClick={() => setSelectedIndex(index)} style={{ cursor: "pointer" }}><FaArrowRight /></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {selected && (
        <div onClick={() => setSelectedIndex(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "15px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", maxWidth: "650px" }}>
            <button onClick={prevService} style={{ width: "48px", height: "48px", minWidth: "48px", borderRadius: "50%", background: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: "#007bff", boxShadow: "0 5px 20px rgba(0,0,0,0.3)" }}><FaChevronLeft /></button>
            <div style={{ position: "relative", background: "#fff", borderRadius: "20px", overflow: "hidden", width: "100%" }}>
              <button onClick={() => setSelectedIndex(null)} style={{ position: "absolute", top: "12px", right: "12px", zIndex: 5, width: "36px", height: "36px", borderRadius: "50%", background: "rgba(0,0,0,0.5)", border: "1px solid #fff", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><FaTimes /></button>
              <div style={{ height: "220px", backgroundImage: `url(${selected.imageUrl || selected.img})`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "20px", color: "#fff" }}>
                  <span style={{ fontSize: "11px", letterSpacing: "2px", color: "#7ec8ff", fontWeight: 700 }}>OUR SERVICE</span>
                  <h2 style={{ fontSize: "32px", margin: "5px 0", fontFamily: "serif" }}>{selected.title}</h2>
                  <span style={{ position: "absolute", top: "20px", right: "20px", fontSize: "13px" }}>{String(selectedIndex + 1).padStart(2, "0")} / {String(finalServices.length).padStart(2, "0")}</span>
                </div>
              </div>
              <div style={{ padding: "22px" }}>
                <p style={{ color: "#555", lineHeight: "1.6" }}>{selectedDetails}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", margin: "18px 0" }}>
                  {selectedFeatures.map((f, i) => {
                    const FIcon = featureIcons[i % 4];
                    return (
                      <span key={i} style={{ border: "1px solid #eee", padding: "12px", display: "flex", gap: "8px", alignItems: "center", fontSize: "13px" }}><FIcon color="#007bff" /> {f}</span>
                    );
                  })}
                </div>
                {/* ===== OPPORTUNITY BUTTON - Job Page var janar ===== */}
             
                <Link to="/contact" onClick={() => setSelectedIndex(null)} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", background: "#007bff", color: "#fff", textDecoration: "none", padding: "14px", fontWeight: 700 }}>Start a Conversation <FaArrowRight /></Link>
              </div>
            </div>
            <button onClick={nextService} style={{ width: "48px", height: "48px", minWidth: "48px", borderRadius: "50%", background: "#007bff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: "#fff", boxShadow: "0 5px 20px rgba(0,0,0,0.3)" }}><FaChevronRight /></button>
          </div>
        </div>
      )}

      <div className="services-ready-line">
        <span className="ready-line"></span>
        <span className="ready-text">READY TO BUILD SOMETHING GREAT?</span><br/>
       
        <span className="ready-line"></span>
      </div>
    </div>
  );
}
export default Services;