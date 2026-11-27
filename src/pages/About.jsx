import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAboutPage } from "../api/About.jsx";
import { FaBullseye, FaEye, FaTrophy, FaUsers, FaHeadset, FaLaptopCode, FaRocket, FaShieldAlt, FaLightbulb, FaHandshake, FaBriefcase, FaCalendar, FaChartLine, FaCloud, FaCheck, FaArrowRight as FaArrow } from "react-icons/fa";

// FALLBACK PHOTO - SANITY MADHE PHOTO NASEL TAR HE DISEL
const TopBannerImg = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1800&auto=format&fit=crop";
const TechnovaBuilding = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop";
const HowImg1 = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop";
const HowImg2 = "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=800&auto=format&fit=crop";
const HowImg3 = "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?q=80&w=800&auto=format&fit=crop";
const HowFallback = [HowImg1, HowImg2, HowImg3];
const EmpowerIcons = [<FaRocket />, <FaShieldAlt />, <FaLightbulb />, <FaHandshake />];
const WhyIcons = [<FaRocket />, <FaShieldAlt />, <FaLightbulb />, <FaHandshake />];
const MvIcons = [<FaBullseye />, <FaEye />, <FaTrophy />];
const MvCls = ["mv-blue", "mv-dark", "mv-white"];

function About() {
    const [data, setData] = useState(null);
    const [activePhase, setActivePhase] = useState(2);
    const [activeEmpower, setActiveEmpower] = useState(0);
    const [activeMv, setActiveMv] = useState(0);
    const [activeWhy, setActiveWhy] = useState(0);
    const [activeJourney, setActiveJourney] = useState(3);

    useEffect(() => { getAboutPage().then(setData).catch(err => console.error(err)); }, []);

    if (!data) return <p style={{ textAlign: "center", padding: "100px" }}>Loading...</p>;

    // ===== API DATA - NASEL TAR FALLBACK =====
    const top = data.topBanner || {};
    const company = data.company || {};
    const how = data.howItWorks || {};

    const bannerImg = top.imageUrl || TopBannerImg;
    const buildingImg = company.imageUrl || TechnovaBuilding;

    const phases = how.phases?.length ? how.phases.map((p, i) => ({
        id: i + 1, num: p.num || `0${i + 1}`, title: p.title, desc: p.desc, img: p.imageUrl || HowFallback[i] || HowFallback[0]
    })) : [
        { id: 1, num: "01", title: "Discovery & Mapping", img: HowImg1, desc: "Share your idea with TechNova. Our team does custom research, maps your system structure, and evaluates your business goals and designs the perfect blueprint." },
        { id: 2, num: "02", title: "Design & Development", img: HowImg2, desc: "TechNova engineers beautiful, modular visual frontends paired with fast, highly scalable enterprise cloud-ready backends for your business." },
        { id: 3, num: "03", title: "Testing & Support", img: HowImg3, desc: "TechNova runs rigid automated pipeline tests and provides round-the-clock monitoring and 24/7 support to secure your platform longevity." },
    ];

    const empowerData = data.empowering?.length ? data.empowering.map((b, i) => ({
        icon: EmpowerIcons[i] || <FaRocket />, tag: b.tag, title: b.title, desc: b.desc
    })) : [
        { icon: <FaRocket />, tag: "GROWTH", title: "Grow Faster", desc: "TechNova builds fast, modern websites with SEO that bring your business to the top of Google and deliver more customers, more calls and more sales." },
        { icon: <FaShieldAlt />, tag: "SMART WORK", title: "Work Smarter", desc: "TechNova custom software and automation save your daily manual work, time and cost. All your work in one system - simple, easy and fast." },
        { icon: <FaLightbulb />, tag: "FUTURE READY", title: "Stay Ahead", desc: "With TechNova AI, Cloud and latest technology, your business always stays one step ahead of competitors - with new features and new speed." },
        { icon: <FaHandshake />, tag: "TRUST", title: "Trust & Support", desc: "TechNova offers clear pricing with no hidden charges. Even after your website launch, TechNova stays with you with 24/7 support." },
    ];

    const mvData = data.foundation?.length ? data.foundation.map((m, i) => ({
        cls: m.color === "dark" ? "mv-dark" : m.color === "white" ? "mv-white" : MvCls[i] || "mv-blue",
        icon: MvIcons[i] || <FaBullseye />, title: m.title, desc: m.desc
    })) : [
        { cls: "mv-blue", icon: <FaBullseye />, title: "Our Mission", desc: "To empower businesses with smart, secure and scalable technology solutions that drive real growth." },
        { cls: "mv-dark", icon: <FaEye />, title: "Our Vision", desc: "To become a trusted global IT partner known for innovation, quality and client success." },
        { cls: "mv-white", icon: <FaTrophy />, title: "Our Values", desc: "Quality, Transparency, Innovation and Client-First approach in every project we deliver." },
    ];

    const whyData = data.whyChoose?.length ? data.whyChoose.map((b, i) => ({
        icon: WhyIcons[i] || <FaRocket />, title: b.title, desc: b.desc
    })) : [
        { icon: <FaRocket />, title: "Fast Delivery", desc: "On-time project delivery with agile process and clear milestones." },
        { icon: <FaShieldAlt />, title: "Secure & Reliable", desc: "Secure coding, regular backups and best practices for your data." },
        { icon: <FaLightbulb />, title: "Innovative Ideas", desc: "Modern design and latest technology to keep you ahead of competitors." },
        { icon: <FaHandshake />, title: "Transparent Process", desc: "Clear pricing, regular updates and honest communication always." },
    ];

    const journeyData = data.journey?.length ? data.journey : [
        { year: "2020", title: "Founded", desc: "Started with a small team and a big vision to help local businesses go digital." },
        { year: "2022", title: "50+ Projects", desc: "Delivered websites, software and apps for clients across India." },
        { year: "2024", title: "AI & Cloud", desc: "Expanded into AI, Chatbots, Cloud and Automation services." },
        { year: "2026", title: "Growing Global", desc: "Now serving startups and enterprises with global standards." },
    ];

    const stats = company.stats?.length ? company.stats : [
        { value: "50+", label: "Projects" },
        { value: "40+", label: "Happy Clients" },
        { value: "5+", label: "Years" },
        { value: "99%", label: "Satisfaction" },
    ];
    const statIcons = [<FaBriefcase />, <FaUsers />, <FaCalendar />, <FaShieldAlt />];

    const services = company.services?.length ? company.services : [
        "Web & Software Development", "AI, Cloud & Automation", "SEO & Digital Growth", "24/7 Support & Maintenance"
    ];
    const serviceIcons = [<FaLaptopCode />, <FaCloud />, <FaChartLine />, <FaHeadset />];

    return (
        <div className="about-pro-page">
            {/* 0 - TOP - API */}
            <section className="about-top-housely">
                <img src={bannerImg} alt="About TechNova" className="about-top-housely-img" />
                <div className="about-top-housely-overlay">
                    <span className="about-top-who"><span className="who-line"></span> {top.tag || "WHO WE ARE"} <span className="who-line"></span></span>
                    <h1>About <span>Us.</span></h1>
                    <p>{top.description || "Learn about TechNova's journey, our values, and how we are reshaping the IT and enterprise digital landscape."}</p>
                </div>
            </section>

            <section className="welcome-technova welcome-white"></section>

            {/* 2 - COMPANY - API */}
            <section className="section about-technova-new">
                <div className="technova-new-grid">
                    <div className="technova-new-left">
                        <span className="section-tag">{company.tag || "THE COMPANY"}</span>
                        <h2>We Build Technology<br />That Moves Business<br /><span>Forward.</span></h2>
                        <p>{company.description || "TechNova is a leading website and mobile application development company in Pune, Maharashtra. We help businesses digitise and grow with modern, innovative and user-friendly digital solutions."}</p>
                        <div className="technova-stats">
                            {stats.map((s, i) => (
                                <div key={i} className="technova-stat"><span>{statIcons[i] || <FaBriefcase />}</span><div><strong>{s.value}</strong><small>{s.label}</small></div></div>
                            ))}
                        </div>
                    </div>
                    <div className="technova-new-middle"><img src={buildingImg} alt="TechNova IT Solutions Building" /></div>
                    <div className="technova-new-right">
                        <div className="technova-right-line"></div>
                        <p className="technova-right-top">{company.rightText || "Our dedicated team is the backbone of our organization. We deliver exclusive services on time, trusted and recommended by many big names in the industry."}</p>
                        <div className="technova-service-list">
                            {services.map((s, i) => (
                                <div key={i} className="technova-service-item"><span>{serviceIcons[i] || <FaCheck />}</span><strong>{s}</strong><i><FaCheck /></i></div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3 - HOW - API */}
            <section className="how-photo-section">
                <div className="how-photo-head">
                    <span className="how-photo-label"><span className="how-label-line"></span> HOW DOES IT WORK? <span className="how-label-line"></span></span>
                    <h2>How Does <span>It Work?</span></h2>
                    <p>{how.description || "We maintain a systematic approach from initial consulting to deployment, assuring all projects execute with high precision."}</p>
                </div>
                <div className="how-photo-grid">
                    {phases.map((item, idx) => (
                        <React.Fragment key={item.id}>
                            <div onClick={() => setActivePhase(item.id)} className={`how-photo-card ${activePhase === item.id ? "how-photo-active" : ""}`}>
                                <span className="how-photo-num">{item.num}</span>
                                <div className="how-photo-img"><img src={item.img} alt={item.title} /></div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                            {idx < phases.length - 1 && <span className="how-photo-arrow"><FaArrow /></span>}
                        </React.Fragment>
                    ))}
                </div>
            </section>

            {/* 4 - EMPOWERING - API */}
            <section className="section about-empower">
                <div className="about-pro-heading"><span className="section-tag">EMPOWERING BUSINESSES</span><h2>Empowering Businesses With <span>Innovative IT Solutions.</span></h2><p>TechNova does not just build websites. TechNova builds a digital growth engine for your business - more customers, less time, more growth.</p></div>
                <div className="about-why-grid-4">
                    {empowerData.map((b, i) => (
                        <div key={i} onClick={() => setActiveEmpower(i)} className={`why-box empower-box clickable-box ${activeEmpower === i ? "box-active" : ""}`}>
                            <span className="empower-tag">{b.tag}</span>
                            {b.icon}<h3>{b.title}</h3><p>{b.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5 - FOUNDATION - API */}
            <section className="section about-pro-mv">
                <div className="about-pro-heading"><span className="section-tag">OUR FOUNDATION</span><h2>What Drives <span>TechNova</span></h2></div>
                <div className="about-pro-mv-grid">
                    {mvData.map((m, i) => (
                        <div key={i} onClick={() => setActiveMv(i)} className={`mv-card ${m.cls} clickable-box ${activeMv === i ? "box-active" : ""}`}>
                            {m.icon}<h3>{m.title}</h3><p>{m.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 6 - WHY - API */}
            <section className="section about-pro-why">
                <div className="about-pro-heading"><span className="section-tag">WHY CHOOSE US</span><h2>Why Businesses <span>Trust TechNova</span></h2><p>We combine technology, creativity and expertise to deliver the best solutions.</p></div>
                <div className="about-why-grid-4">
                    {whyData.map((b, i) => (
                        <div key={i} onClick={() => setActiveWhy(i)} className={`why-box clickable-box ${activeWhy === i ? "box-active" : ""}`}>
                            {b.icon}<h3>{b.title}</h3><p>{b.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7 - JOURNEY - API */}
            <section className="section about-journey">
                <div className="about-pro-heading"><span className="section-tag">OUR JOURNEY</span><h2>From Idea To <span>Impact</span></h2></div>
                <div className="journey-grid">
                    {journeyData.map((j, i) => (
                        <div key={i} onClick={() => setActiveJourney(i)} className={`journey-item clickable-box ${activeJourney === i ? "box-active" : ""}`}>
                            <span>{j.year}</span><h3>{j.title}</h3><p>{j.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
export default About;