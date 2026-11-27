import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHomePage } from "../api/Home.jsx";
import { client } from "../sanity/client";
import { FaArrowUp, FaLaptopCode, FaCogs, FaMobileAlt, FaRobot, FaSearch, FaCloud, FaPaintBrush, FaGlobe, FaTrophy, FaHeadset, FaUsers, FaReact, FaJs, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, FaAws, FaCode, FaPaperPlane, FaPhoneAlt, FaEnvelope, FaTimes, FaUser, FaBuilding, FaListAlt, FaCog, FaCommentAlt } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { MdMailOutline } from "react-icons/md";

const HOME_SCHEMA = {
    "@context": "https://schema.org",
    "@graph": [
        { "@type": "Organization", "@id": "https://technova.com/#organization", "name": "TechNova IT Solutions", "url": "https://technova.com", "email": "contact@technova.com", "telephone": "+91-90218-44023", "address": { "@type": "PostalAddress", "streetAddress": "SNO 48/2, Plot No 27, Shivaji Chowk, Near New Bhaji Market, Vadgaon Sheri", "addressLocality": "Pune", "addressRegion": "Maharashtra", "postalCode": "411014", "addressCountry": "IN" } },
        { "@type": "WebPage", "url": "https://technova.com", "name": "TechNova | Home - Web Development, Software & AI Solutions" }
    ]
};

const FALLBACK_SERVICES = [
    { title: "Web Development", description: "We build modern, responsive and user-friendly websites for your business." },
    { title: "Software Development", description: "Custom software solutions designed to improve business productivity." },
    { title: "Mobile App Development", description: "Powerful mobile applications for Android and iOS platforms." },
    { title: "AI & Automation", description: "Smart AI-powered solutions to automate business workflows." },
    { title: "Search Engine Optimization", description: "Increase organic visibility, quality traffic & sales of your online business. Contact Today." },
    { title: "Web Hosting", description: "At TechNova, we provide fast, secure and reliable web hosting with 99.9% uptime, free SSL, daily backups and 24/7 support." },
];
const FALLBACK_ABOUT_SERVICES = [
    { title: "WEB DEVELOPMENT" }, { title: "SOFTWARE DEVELOPMENT" }, { title: "MOBILE APP DEVELOPMENT" }, { title: "CLOUD STORAGE SUPPORT" }, { title: "WEBSITE DESIGNING" }, { title: "WEB HOSTING" },
];
const FALLBACK_TECHNOLOGIES = [
    { name: "React.js", description: "Building interactive and dynamic user interfaces.", category: "Frontend" },
    { name: "JavaScript", description: "Creating interactive and powerful web applications.", category: "Programming" },
    { name: "Node.js", description: "Developing fast and scalable backend applications.", category: "Backend" },
    { name: "MongoDB", description: "Managing flexible and scalable database solutions.", category: "Database" },
    { name: "HTML5", description: "Structuring modern and accessible web pages.", category: "Frontend" },
    { name: "CSS3", description: "Designing attractive and responsive user interfaces.", category: "Frontend" },
    { name: "Python", description: "Building automation tools and smart applications.", category: "Programming" },
    { name: "AWS", description: "Deploying and managing scalable cloud infrastructure.", category: "Cloud" },
];
const FALLBACK_FEATURES = [
    { title: "Expert Team", description: "Experienced developers delivering high-quality, reliable solutions for your business." },
    { title: "24/7 Support", description: "We provide continuous support to keep your business running smoothly without interruption." },
    { title: "Client Focused", description: "We build strong client relationships and deliver solutions that support business growth." },
];

const CONTACT_INQUIRY_TYPES = ["New Project", "Student Inquiry", "Job Inquiry", "Support", "Other"];
const CONTACT_SERVICES = ["Software Development", "Website Development", "Web Development", "App Development", "AI Solutions", "Search Engine Optimization", "UI/UX Design", "Web Hosting", "Cloud & AI Solutions", "E-Commerce Development"];

const FEATURE_ICONS = [<FaTrophy />, <FaHeadset />, <FaUsers />];
const SERVICE_ICONS = [<FaLaptopCode />, <FaCogs />, <FaMobileAlt />, <FaRobot />, <FaSearch />, <FaCloud />];
const SERVICE_COLORS = ["yellow", "pink", "teal", "darkblue", "purple", "green"];
const ABOUT_ICONS = [<FaLaptopCode />, <FaCogs />, <FaMobileAlt />, <FaCloud />, <FaPaintBrush />, <FaGlobe />];

function getTechIcon(name = "") {
    const n = name.toLowerCase();
    if (n.includes("react")) return <FaReact />;
    if (n.includes("javascript") || n.includes("js")) return <FaJs />;
    if (n.includes("node")) return <FaNodeJs />;
    if (n.includes("mongo")) return <SiMongodb />;
    if (n.includes("html")) return <FaHtml5 />;
    if (n.includes("css")) return <FaCss3Alt />;
    if (n.includes("python")) return <FaPython />;
    if (n.includes("aws") || n.includes("cloud")) return <FaAws />;
    return <FaCode />;
}

function SectionHeading({ tag, title, highlight, description }) {
    return (
        <div className="home-section-heading scroll-reveal">
            <span>{tag}</span>
            <h1>{title} <span className="red-text">{highlight}</span></h1>
            {description && <p>{description}</p>}
        </div>
    );
}

function Home() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showDrawer, setShowDrawer] = useState(false);
    const [formData, setFormData] = useState({ name: "", company: "", mobile: "", email: "", inquiryType: "", service: "", subject: "", message: "" });
    const [formError, setFormError] = useState("");
    const [formStatus, setFormStatus] = useState("");

    const isCustomer = formData.inquiryType === "New Project" || formData.inquiryType === "New Project / Customer";
    const isStudent = formData.inquiryType === "Student Inquiry";

    useEffect(() => {
        document.title = "TechNova | Home - Web Development, Software & AI Solutions";
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "home-schema";
        script.textContent = JSON.stringify(HOME_SCHEMA);
        document.head.appendChild(script);
        return () => { const old = document.getElementById("home-schema"); if (old) old.remove(); };
    }, []);

    useEffect(() => {
        let isMounted = true;
        getHomePage()
            .then((res) => { if (isMounted) setData(res); })
            .catch((err) => { console.error(err); if (isMounted) setError("Unable to load home page."); })
            .finally(() => { if (isMounted) setLoading(false); });
        return () => { isMounted = false; };
    }, []);

    useEffect(() => {
        if (!data) return;
        const elements = document.querySelectorAll(".scroll-reveal");
        if (!("IntersectionObserver" in window)) { elements.forEach((el) => el.classList.add("show-card")); return; }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("show-card"); observer.unobserve(entry.target); } });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [data]);

    useEffect(() => { document.body.style.overflow = showDrawer ? "hidden" : "auto"; }, [showDrawer]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormError("");
        if (name === "mobile") {
            if (!/^[0-9]*$/.test(value)) return;
            if (value.length > 10) return;
        }
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");
        const fullName = formData.name.trim();
        const company = formData.company.trim();
        const emailVal = formData.email.trim();
        const messageVal = formData.message.trim();
        const subjectVal = formData.subject.trim();

        if (!fullName) { setFormError("Please enter your full name."); return; }
        if (!/^[A-Za-z ]+$/.test(fullName)) { setFormError("Name should contain only letters."); return; }
        const nameParts = fullName.split(/\s+/);
        if (nameParts.length < 2) { setFormError("Please enter your full name with space. Example: Rani Choramale"); return; }
        if (isCustomer && !company) { setFormError("Please enter your Company Name. It is required for New Project / Customer."); return; }
        if (company && !/^[A-Za-z &.,]+$/.test(company)) { setFormError("Company name should contain only letters."); return; }
        if (!/^[0-9]{10}$/.test(formData.mobile)) { setFormError("Please enter 10-digit mobile number."); return; }
        if (/^0/.test(formData.mobile)) { setFormError("Mobile number should not start with 0."); return; }
        if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(emailVal)) { setFormError("Please enter a valid email."); return; }
        if (!formData.inquiryType) { setFormError("Please select Inquiry Type."); return; }
        if (!formData.service) { setFormError("Please select Service Required."); return; }
        if (!messageVal) { setFormError("Please enter your message."); return; }
        if (messageVal.length < 10) { setFormError("Message should be at least 10 characters."); return; }

        setFormStatus('Sending...')
        try {
            await client.create({
                _type: 'contactMessage',
                name: fullName, email: emailVal, mobile: formData.mobile,
                inquiryType: formData.inquiryType, company: company || (isStudent ? "Student - Not Provided" : "Not Provided"),
                service: formData.service || "Not Provided", subject: subjectVal || "From Home Drawer", message: messageVal, submittedAt: new Date().toISOString(),
            })
            setFormStatus('Message sent successfully!');
            setTimeout(() => { setShowDrawer(false); setFormStatus(""); setFormData({ name: "", company: "", mobile: "", email: "", inquiryType: "", service: "", subject: "", message: "" }); }, 1500);
        } catch (err) { console.error(err); setFormStatus('Error! Failed to send message.') }
    };

    if (loading) return <p className="home-loading">Loading...</p>;
    if (error) return <p className="home-loading">{error}</p>;
    if (!data) return <p className="home-loading">No data found.</p>;

    const features = data.features?.length ? data.features : FALLBACK_FEATURES;
    const technologies = data.technologies?.length ? data.technologies : FALLBACK_TECHNOLOGIES;
    const services = data.services?.length ? data.services : FALLBACK_SERVICES;
    const aboutServices = data.aboutServices?.length ? data.aboutServices : FALLBACK_ABOUT_SERVICES;

    return (
        <div className="home-page">
            <section className="hero">
                <div className="hero-inner">
                    <div className="hero-content">
                        <h1>{data.heroHeadingLine1 || "Building Digital Solutions"}<br />for a <span>{data.heroHeadingLine2 || "Smarter Future"}</span></h1>
                        <h2>{data.heroSubHeading}</h2><p>{data.heroDescription}</p>
                        <div className="hero-buttons">
                            <Link to="/services" className="btn">{data.heroButtonText || "Explore Services"}</Link>
                            <Link to="/contact" className="hero-contact-btn">Contact Us</Link>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="hero-glow"></div>
                        <div className="hero-image"><img src="https://devloktechnology.com/wresources/img/software-devlopment1.png" alt="TechNova Technology and Software Development" /></div>
                        <div className="floating-tech tech-one"><FaReact /> React</div>
                        <div className="floating-tech tech-two"><FaCode /> Development</div>
                        <div className="floating-tech tech-three"><FaCloud /> Cloud</div>
                    </div>
                </div>
                <div className="hero-bottom-text">{data.heroBottomText || ""}</div>
            </section>

            <section className="section about-home-section">
                <div className="about-heading scroll-reveal"><h1>{data.aboutHeading || "About Us"} <span className="red-text">{data.aboutHighlight || "TechNova"}</span></h1></div>
                <div className="about-description scroll-reveal">
                    <p>{data.aboutDescription1 || "TechNova IT Solutions is a technology-driven company dedicated to delivering innovative website and software development solutions."}</p>
                    <p>{data.aboutDescription2 || "Our experienced team focuses on creativity, quality and technology."}</p>
                </div>
                <div className="about-services-visual">
                    <div className="about-service-orbit">
                        <div className="about-circle circle-one"></div><div className="about-circle circle-two"></div>
                        <div className="about-center-content scroll-reveal"><div className="about-center-icon"><FaLaptopCode /></div><h3>TechNova</h3><p>IT Solutions</p><span>Innovate • Develop • Grow</span></div>
                        {aboutServices.map((item, index) => (
                            <div className={`about-service-item about-item-${index + 1} scroll-reveal`} key={item.title || index}><h4>{item.title}</h4><div className="about-service-icon">{ABOUT_ICONS[index % 6]}</div></div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section home-services">
                <SectionHeading tag={data.servicesTag || " "} title={data.servicesHeading || "Our"} highlight={data.servicesHighlight || "Services"} description={data.servicesDescription || "We provide innovative technology solutions to help your business grow and succeed."} />
                <div className="home-service-grid">
                    {services.map((service, index) => (
                        <div className={`home-service-card card-${SERVICE_COLORS[index % 6]} scroll-reveal`} key={service.title || index} style={{ "--card-index": index }}>
                            <div className="service-icon">{SERVICE_ICONS[index % 6]}</div><h3>{service.title}</h3><p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section why-section">
                <SectionHeading tag="" title={data.whyChooseHeading || "Why Choose"} highlight="TechNova" description={data.whyChooseDescription || "We combine technology, creativity and expertise to deliver the best solutions for your business."} />
                <div className="cards">
                    {features.map((item, index) => (
                        <div className="card scroll-reveal" key={item._key || item.title || index}><div className="feature-icon">{FEATURE_ICONS[index % 3]}</div><h3>{item.title}</h3><p>{item.description}</p></div>
                    ))}
                </div>
            </section>

            <section className="section technology-section">
                <SectionHeading tag="" title="Key" highlight="Technologies!" description="We use modern technologies to create reliable, scalable and powerful digital solutions." />
                <div className="technology-grid">
                    {technologies.map((tech, index) => (
                        <div className="technology-card scroll-reveal" key={tech._key || tech.name} style={{ "--card-index": index }}>
                            <div className="technology-top"><span className="technology-category">{tech.category}</span><span className="technology-arrow">↗</span></div>
                            <div className="technology-icon">{getTechIcon(tech.name)}</div><h3>{tech.name}</h3><p>{tech.description}</p><div className="technology-bottom-line"></div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="home-cta scroll-reveal">
                <div className="cta-content"><span>LET'S BUILD SOMETHING GREAT</span><h2>{data.ctaTitle || "Ready to Transform Your Business?"}</h2><p>{data.ctaDescription || "Have an idea or project in mind? Let's work together to create something amazing."}</p></div>
                <Link to="/contact" className="btn">Get in Touch </Link>
            </section>

            <div className="home-floating-right">
                <a href="tel:+919021844023" className="float-btn float-call"><FaPhoneAlt /></a>
                <a href="https://wa.me/919021844023" target="_blank" rel="noreferrer" className="float-btn float-whatsapp">💬</a>
                <button type="button" className="float-btn float-contact" onClick={() => setShowDrawer(true)}><FaEnvelope /></button>
                <button type="button" className="float-btn float-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><FaArrowUp /></button>
            </div>

            {showDrawer && <div className="drawer-overlay" onClick={() => setShowDrawer(false)} />}
            <div className={`contact-drawer-dark ${showDrawer ? "open" : ""}`} onClick={(e) => e.stopPropagation()}>
                <div className="drawer-head-dark">
                    <h2>Contact Us</h2>
                    <button type="button" className="drawer-close-dark" onClick={() => setShowDrawer(false)}><FaTimes /></button>
                </div>

                <form className="drawer-dark-form" onSubmit={handleSubmit} autoComplete="on">
                    <span className="drawer-mini-title"><span></span> START A CONVERSATION</span>
                    <h3 className="drawer-sub-title">Send us a message</h3>

                    <div className="dark-field">
                        <label>Your Name</label>
                        <div className="dark-input"><FaUser /><input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} autoComplete="name" required /></div>
                    </div>

                    <div className="dark-field">
                        <label>{isCustomer ? "Company *" : "Company (Optional)"}</label>
                        <div className="dark-input"><FaBuilding /><input type="text" name="company" placeholder="Company name (Optional)" value={formData.company} onChange={handleChange} autoComplete="organization" required={isCustomer} /></div>
                        {isStudent && <small>Student asal tar Company bharaychi garaj nahi</small>}
                        {isCustomer && <small>Customer asal tar Company Name takave lagel</small>}
                    </div>

                    <div className="dark-field">
                        <label>Email Phone</label>
                        <div className="dark-input"><FaPhoneAlt /><input type="tel" name="mobile" placeholder="Enter your phone" value={formData.mobile} onChange={handleChange} autoComplete="tel" inputMode="numeric" required /></div>
                        <small>Enter 10-digit mobile number</small>
                    </div>

                    <div className="dark-field">
                        <label>Email Address</label>
                        <div className="dark-input"><FaEnvelope /><input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} autoComplete="email" required /></div>
                    </div>

                    <div className="dark-field">
                        <label>Inquiry Type *</label>
                        <div className="dark-input"><FaListAlt />
                            <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} required>
                                <option value="">Select inquiry type</option>
                                {CONTACT_INQUIRY_TYPES.map((t, i) => (<option key={i} value={t}>{t === "New Project" ? "New Project / Customer" : t}</option>))}
                            </select>
                        </div>
                    </div>

                    <div className="dark-field">
                        <label>Service Required *</label>
                        <div className="dark-input"><FaCog />
                            <select name="service" value={formData.service} onChange={handleChange} required>
                                <option value="">Select a service</option>
                                {CONTACT_SERVICES.map((s, i) => (<option key={i} value={s}>{s}</option>))}
                            </select>
                        </div>
                    </div>

                    <div className="dark-field">
                        <label>Message *</label>
                        <div className="dark-input textarea"><FaCommentAlt /><textarea name="message" placeholder="Tell us about your project or requirement..." value={formData.message} onChange={handleChange} required /></div>
                    </div>

                    {formError && <p className="drawer-error">{formError}</p>}
                    <button type="submit" className="drawer-send-btn"><MdMailOutline /> Send Message <FaPaperPlane /></button>
                    {formStatus && <p className="drawer-status">{formStatus}</p>}
                    <p className="drawer-privacy">By submitting this form, you agree to be contacted by our team regarding your inquiry. Your information will remain private.</p>
                </form>
            </div>
        </div>
    );
}

export default Home;

