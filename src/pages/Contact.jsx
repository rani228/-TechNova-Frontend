import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getContactPage } from "../api/Contact";
import { client } from "../sanity/client";
import { FaUsers, FaBriefcase, FaMedal, FaGlobe, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaLinkedinIn, FaInstagram, FaPaperPlane, FaWhatsapp, FaCalendarAlt } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";
import { MdMailOutline } from "react-icons/md";

const DefaultBanner = "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600";

const defaultStats = [
  { value: "500+", label: "Happy Clients", icon: FaUsers, cls: "icon-cyan" },
  { value: "1000+", label: "Projects Completed", icon: FaBriefcase, cls: "icon-blue" },
  { value: "15+", label: "Years Experience", icon: FaMedal, cls: "icon-purple" },
  { value: "10+", label: "Countries Served", icon: FaGlobe, cls: "icon-green" },
];

const defaultInquiryTypes = ["New Project", "Student Inquiry", "Job Inquiry", "Support", "Other"];
const defaultServices = ["Software Development", "Web Development", "App Development", "AI Solutions", "Search Engine Optimization", "UI/UX Design", "Web Hosting", "Cloud & AI Solutions", "E-Commerce Development"];

const DEFAULT_LINKEDIN = "https://www.linkedin.com/in/rani-choramale-04aaa0323";
const DEFAULT_TWITTER = "https://x.com/tiwwer";
const DEFAULT_YOUTUBE = "https://www.youtube.com/";
const DEFAULT_INSTAGRAM = "https://www.instagram.com/";

function Contact() {
  const location = useLocation();
  const [contactPage, setContactPage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "", company: "", mobile: "", email: "", inquiryType: "", service: "", subject: "", message: ""
  });

  useEffect(() => { document.title = "Contact Us | TechNova"; }, []);

  useEffect(() => {
    if (location.state?.service) {
      setFormData((prev) => ({
        ...prev,
        service: location.state.service,
        inquiryType: location.state.inquiryType || "New Project",
        message: prev.message ? prev.message : `I'm interested in ${location.state.service}. Please share details.`
      }));
    }
  }, [location.state]);

  useEffect(() => {
    let isMounted = true;
    getContactPage()
      .then((content) => { if (isMounted) setContactPage(content); })
      .catch((e) => console.log(e))
      .finally(() => { if (isMounted) setIsLoading(false); });
    return () => { isMounted = false; };
  }, []);

  const isCustomer = formData.inquiryType === "New Project" || formData.inquiryType === "New Project / Customer";
  const isStudent = formData.inquiryType === "Student Inquiry";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");
    if (name === "name") { if (!/^[A-Za-z ]*$/.test(value)) return; }
    if (name === "company") { if (!/^[A-Za-z &.,]*$/.test(value)) return; }
    if (name === "mobile") { if (!/^[0-9]*$/.test(value)) return; if (value.length > 10) return; }
    if (name === "subject") { if (!/^[A-Za-z0-9 .,\-]*$/.test(value)) return; }
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError("");
    const fullName = formData.name.trim();
    const company = formData.company.trim();
    const emailVal = formData.email.trim();
    const subjectVal = formData.subject.trim();
    const messageVal = formData.message.trim();

    if (!/^[A-Za-z ]+$/.test(fullName)) { setError("Name should contain only letters. Numbers are not allowed."); return; }
    const nameParts = fullName.split(/\s+/);
    if (nameParts.length < 2) { setError("Please enter your full name with space. Example: Rushikesh Patil"); return; }
    if (nameParts[0].length < 2 || nameParts[1].length < 2) { setError("First name and Last name should be at least 2 characters"); return; }
    if (isCustomer && !company) { setError("Please enter your Company Name. It is required for New Project / Customer."); return; }
    if (company && !/^[A-Za-z &.,]+$/.test(company)) { setError("Company name should contain only letters. Numbers are not allowed."); return; }
    if (company && company.length < 2) { setError("Company name should be at least 2 characters"); return; }
    if (!/^[0-9]{10}$/.test(formData.mobile)) { setError("Please enter 10-digit mobile number. Only numbers allowed."); return; }
    if (/^0/.test(formData.mobile)) { setError("Mobile number should not start with 0."); return; }
    if (!emailVal) { setError("Please enter your email."); return; }
    if (!emailVal.includes("@")) { setError("Email must contain @. Example: you@company.com"); return; }
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(emailVal)) { setError("Please enter a valid email. Example: you@company.com"); return; }
    if (!formData.inquiryType) { setError("Please select Inquiry Type."); return; }
    if (!formData.service) { setError("Please select Service Required."); return; }
    if (!messageVal) { setError("Please enter your message."); return; }
    if (messageVal.length < 10) { setError("Message should be at least 10 characters."); return; }

    setStatus('Sending...')
    try {
      await client.create({
        _type: 'contactMessage',
        name: fullName, email: emailVal, mobile: formData.mobile,
        inquiryType: formData.inquiryType, company: company || (isStudent ? "Student - Not Provided" : "Not Provided"),
        service: formData.service || "Not Provided", subject: subjectVal || "Not Provided",
        message: messageVal, submittedAt: new Date().toISOString(),
      })
      setStatus('Message sent successfully!');
      setFormData({ name: "", company: "", mobile: "", email: "", inquiryType: "", service: "", subject: "", message: "" });
    } catch (err) { console.error(err); setStatus('Error! Failed to send message. Please try again.') }
  }

  const bannerImg = contactPage?.topBanner?.imageUrl || DefaultBanner;
  const bannerHeading = contactPage?.topBanner?.heading || "Let's Build Something Great.";
  const bannerDesc = contactPage?.topBanner?.description || "Have a project in mind? We're here to turn your ideas into reality.";
  const heading = contactPage?.heading || "Get in touch";
  const intro = contactPage?.intro || "Seeking a quick contact? Send us a message or reach out directly. Our team is ready to help.";
  const address = contactPage?.address || "SNO 48/2, Plot No 27, Shivaji Chowk, Near New Bhaji Market, Vadgaon Sheri, Pune - 411014";
  const email = contactPage?.email || "contact@technova.com";
  const phone = contactPage?.phone || "+91 90218 44023";
  const phoneLink = contactPage?.phoneLink || "+919021844023";
  const mapUrl = contactPage?.mapUrl || "https://www.google.com/maps?q=Shivaji%20Chowk%20Vadgaon%20Sheri%20Pune%20411014&output=embed";
  const mapLink = contactPage?.mapLink || "https://maps.google.com/?q=Shivaji+Chowk+Vadgaon+Sheri+Pune+411014";
  const social = contactPage?.social || {};
  const stats = contactPage?.stats?.length ? contactPage.stats : defaultStats;

  const linkedinUrl = social.linkedin || social.linkedIn || DEFAULT_LINKEDIN;
  const twitterUrl = social.twitter || social.x || DEFAULT_TWITTER;
  const youtubeUrl = social.youtube || DEFAULT_YOUTUBE;
  const instagramUrl = social.instagram || DEFAULT_INSTAGRAM;
  const facebookUrl = social.facebook || "";

  const formHeading = contactPage?.form?.heading || "Send us a message";
  const formDesc = contactPage?.form?.description || "Tell us a little about what you're looking for. We'll get back to you shortly.";
  const nameLabel = contactPage?.form?.nameLabel || "Name *";
  const namePlaceholder = contactPage?.form?.namePlaceholder || "Your name";
  const emailLabel = contactPage?.form?.emailLabel || "Email *";
  const emailPlaceholder = contactPage?.form?.emailPlaceholder || "you@company.com";
  const phoneLabel = contactPage?.form?.phoneLabel || "Phone *";
  const phonePlaceholder = contactPage?.form?.phonePlaceholder || "10-digit number";
  const phoneHint = contactPage?.form?.phoneHint || "Enter 10-digit mobile number";
  const inquiryTypes = contactPage?.form?.inquiryTypes?.length ? contactPage.form.inquiryTypes : defaultInquiryTypes;
  const serviceOptions = contactPage?.form?.services?.length ? contactPage.form.services : defaultServices;
  const privacyText = contactPage?.form?.privacyText || "We respect your privacy. Your information will only be used to respond to your enquiry.";
  const buttonText = contactPage?.form?.buttonText || "Send Message";

  return (
    <div className="contact-page-new">
      <style>{`
        .contact-page-new{margin:0 !important;padding:0 !important;width:100% !important;max-width:100% !important;overflow-x:hidden !important}
        .contact-page-new *{box-sizing:border-box}
        /* ✅ BANNER - PAGE LA CHIKATLELA - MARGIN 0 */
        .contact-page-new .contact-top-banner,
        .contact-page-new .services-top-banner{
          margin-top:0 !important;
          margin-left:0 !important;
          margin-right:0 !important;
          margin-bottom:0 !important;
          padding:0 !important;
          width:100% !important;
          max-width:100% !important;
          border-radius:0 !important;
          overflow:hidden !important;
        }
        .contact-page-new .contact-top-banner img,
        .contact-page-new .about-top-housely-img{
          margin:0 !important;padding:0 !important;display:block !important;width:100% !important;
        }
        /* ✅ CONTACT - 3 ICON SAME SIZE */
        .contact-page-new .contact-single-item{
          display:flex !important;
          align-items:flex-start !important;
          gap:14px !important;
        }
        .contact-page-new .contact-single-icon{
          width:42px !important;
          height:42px !important;
          min-width:42px !important;
          min-height:42px !important;
          max-width:42px !important;
          max-height:42px !important;
          border-radius:50% !important;
          display:flex !important;
          align-items:center !important;
          justify-content:center !important;
          flex-shrink:0 !important;
          background:#00a8e8 !important;
          color:#fff !important;
          margin:0 !important;
          padding:0 !important;
        }
        .contact-page-new .contact-single-icon svg{
          width:16px !important;
          height:16px !important;
          font-size:16px !important;
          min-width:16px !important;
          min-height:16px !important;
        }
        /* ✅ SOCIAL ICON - 5 HI SAME */
        .contact-page-new .contact-single-social a{
          width:42px !important;
          height:42px !important;
          min-width:42px !important;
          min-height:42px !important;
          max-width:42px !important;
          max-height:42px !important;
          flex-shrink:0 !important;
          border-radius:50% !important;
          background:#00a8e8 !important;
          color:#fff !important;
          display:flex !important;
          align-items:center !important;
          justify-content:center !important;
        }
        .contact-page-new .contact-single-social a svg{
          width:16px !important;
          height:16px !important;
          font-size:16px !important;
          min-width:16px !important;
          min-height:16px !important;
        }
        @media (max-width:360px){
          .contact-page-new .contact-single-icon,
          .contact-page-new .contact-single-social a{
            width:36px !important;
            height:36px !important;
            min-width:36px !important;
            min-height:36px !important;
            max-width:36px !important;
            max-height:36px !important;
          }
          .contact-page-new .contact-single-icon svg,
          .contact-page-new .contact-single-social a svg{
            width:14px !important;
            height:14px !important;
            min-width:14px !important;
            min-height:14px !important;
            font-size:14px !important;
          }
          .contact-page-new .contact-single-social{
            gap:8px !important;
          }
        }
        /* 1366 DESKTOP */
        @media (min-width:1200px) and (max-width:1366px){
          .contact-page-new .contact-stats-grid{max-width:1300px !important}
          .contact-page-new .contact-single-card{max-width:1300px !important}
        }
        /* 480px */
        @media (max-width:480px){
          .contact-page-new .contact-top-banner{margin-top:0 !important}
          .contact-page-new .contact-stats-grid{grid-template-columns:repeat(2,1fr) !important;gap:12px !important;padding:0 12px !important}
          .contact-page-new .contact-single-card{flex-direction:column !important;margin:0 12px !important}
          .contact-page-new .form-row-2{flex-direction:column !important;gap:0 !important}
          .contact-page-new .contact-single-left,
          .contact-page-new .contact-single-right{width:100% !important;padding:20px 16px !important}
          .contact-page-new .about-top-housely-overlay h1{font-size:26px !important;line-height:1.3 !important}
          .contact-page-new .about-top-housely-overlay p{font-size:14px !important}
        }
        /* 400px */
        @media (max-width:400px){
          .contact-page-new .contact-stats-grid{grid-template-columns:1fr 1fr !important;gap:10px !important}
          .contact-page-new .about-top-housely-overlay h1{font-size:24px !important}
        }
        /* 360px */
        @media (max-width:360px){
          .contact-page-new .contact-top-banner{margin-top:0 !important}
          .contact-page-new .contact-stats-grid{grid-template-columns:1fr 1fr !important;padding:0 8px !important}
          .contact-page-new .contact-single-card{margin:0 8px !important}
          .contact-page-new .about-top-housely-overlay h1{font-size:22px !important}
        }
      `}</style>

      <section className="about-top-housely services-top-banner contact-top-banner">
        <img src={bannerImg} alt="TechNova Contact" className="about-top-housely-img" />
        <div className="about-top-housely-overlay services-banner-second-style">
          <span className="about-top-who"><span className="who-line"></span> CONTACT US <span className="who-line"></span></span>
          <h1>{bannerHeading}</h1>
          <p>{bannerDesc}</p>
        </div>
      </section>

      <section className="contact-stats-section">
        <div className="contact-stats-grid">
          {stats.map((s, i) => {
            const d = defaultStats[i] || defaultStats[0];
            const Icon = d.icon;
            return (
              <div className="contact-stat-card" key={i}>
                <div className={`contact-stat-icon ${d.cls}`}><Icon /></div>
                <h3>{s.value}</h3><p>{s.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="contact-single-card-wrap">
        <div className="contact-single-card">
          <div className="contact-single-left">
            <span className="contact-mini-title"><span></span> LET'S CONNECT</span>
            <h2>{heading}</h2>
            <p className="contact-single-desc">{intro}</p>
            {isLoading && <p role="status">Loading contact page...</p>}

            <div className="contact-single-item">
              <div className="contact-single-icon"><FaMapMarkerAlt /></div>
              <div><h4>Head Office</h4><p>{address}</p><a href={mapLink} target="_blank" rel="noreferrer">Get Directions ›</a></div>
            </div>
            <div className="contact-single-item">
              <div className="contact-single-icon"><FaEnvelope /></div>
              <div><h4>Email Us</h4><p>{email}</p><a href={`mailto:${email}`}>Send Email ›</a></div>
            </div>
            <div className="contact-single-item">
              <div className="contact-single-icon"><FaPhoneAlt /></div>
              <div><h4>Call Us</h4><p>{phone}</p><a href={`tel:${phoneLink}`}>Call Now ›</a></div>
            </div>

            <div className="contact-help-box" style={{ textAlign: "center", background: "#eef6ff", padding: "20px", borderRadius: "14px", marginTop: "18px" }}>
              <div style={{ fontSize: "36px" }}></div>
              <h4 style={{ margin: "8px 0 4px", color: "#111", fontSize: "18px", fontWeight: "700" }}>We're here to help</h4>
              <p style={{ margin: 0, color: "#555", fontSize: "14px" }}>Have an idea? Let's talk about it.</p>
            </div>

            <span className="contact-follow-label">FOLLOW OUR SOCIAL MEDIA</span>
            <div className="contact-single-social">
              {facebookUrl && <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>}
              <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a href={twitterUrl} target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter /></a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href={youtubeUrl} target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <form className="contact-single-right" onSubmit={handleSubmit}>
            <span className="contact-mini-title"><span></span> START A CONVERSATION</span>
            <h2>{formHeading}</h2>
            <p className="contact-single-desc">{formDesc}</p>
            <div className="form-row-2">
              <div className="form-group"><label>{nameLabel}</label><input type="text" name="name" placeholder={namePlaceholder} value={formData.name} onChange={handleChange} required /></div>
              <div className="form-group">
                <label>{isCustomer ? "Company *" : "Company (Optional)"}</label>
                <input type="text" name="company" placeholder={isCustomer ? "Your Company Name *" : isStudent ? "College / Institute (Optional)" : "Company name (Optional)"} value={formData.company} onChange={handleChange} required={isCustomer} />
                {isStudent && <small></small>}
                {isCustomer && <small></small>}
              </div>
            </div>
            <div className="form-row-2">
              <div className="form-group"><label>{phoneLabel}</label><input type="text" name="mobile" placeholder={phonePlaceholder} value={formData.mobile} onChange={handleChange} required /><small>{phoneHint}</small></div>
              <div className="form-group"><label>{emailLabel}</label><input type="email" name="email" placeholder={emailPlaceholder} value={formData.email} onChange={handleChange} required /></div>
            </div>
            <div className="form-row-2">
              <div className="form-group">
                <label>Inquiry Type *</label>
                <select name="inquiryType" value={formData.inquiryType} onChange={handleChange} required>
                  <option value="">Select inquiry type</option>
                  {inquiryTypes.map((t, i) => (
                    <option key={i} value={t}>{t === "New Project" ? "New Project / Customer" : t}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Service Required *</label>
                <select name="service" value={formData.service} onChange={handleChange} required>
                  <option value="">Select a service</option>
                  {serviceOptions.map((s, i) => (
                    <option key={i} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
        
            <div className="form-group"><label>Message *</label><textarea name="message" placeholder="Tell us about your project or requirement..." value={formData.message} onChange={handleChange} required /></div>
            {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
            <button type="submit" className="btn-contact-primary full-btn"><MdMailOutline /> {buttonText} <FaPaperPlane /></button>
            {status && <p style={{ color: "#22c55e", textAlign: "center", marginTop: "10px" }}>{status}</p>}
            <p className="contact-privacy">{privacyText}</p>
          </form>
        </div>
      </section>

      <section className="contact-map-section">
        <div className="contact-map-wrap">
          <div className="contact-map-head">
            <span className="contact-mini-title"><span></span> FIND US</span>
            <h2>Visit Our Office</h2>
            <p>{address}</p>
            <a href={mapLink} target="_blank" rel="noreferrer" className="contact-map-btn"><FaMapMarkerAlt /> Get Directions</a>
          </div>
          <div className="contact-map-box">
            <iframe title="TechNova Location - Vadgaon Sheri, Pune" src={mapUrl} width="100%" height="380" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>

      <div className="contact-floating-left">
        <a href="#" className="float-btn float-blue" aria-label="Calendar"><FaCalendarAlt /></a>
        {social.whatsapp && <a href={`https://wa.me/${social.whatsapp}`} target="_blank" rel="noreferrer" className="float-btn float-whatsapp" aria-label="WhatsApp"><FaWhatsapp /></a>}
      </div>
      <div className="contact-floating">
        <a href={`tel:${phoneLink}`} className="float-btn float-call" aria-label="Call"><FaPhoneAlt /></a>
      </div>
    </div>
  );
}
export default Contact;