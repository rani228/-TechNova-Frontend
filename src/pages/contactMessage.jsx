// pages/contactMessage.jsx - Contact Page - API Varun
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getContactPage, saveContactMessage } from "../api/Contact";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";

const defaultInquiryTypes = ["New Project", "Student Inquiry", "Job Inquiry", "Support", "Other"];
const defaultServices = ["Software Development", "Web Development", "App Development", "AI Solutions", "Search Engine Optimization", "UI/UX Design", "Web Hosting", "Cloud & AI Solutions", "E-Commerce Development"];

function ContactMessage() {
  const location = useLocation();
  const [contactPage, setContactPage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "", company: "", mobile: "", email: "", inquiryType: "", service: "", subject: "", message: ""
  });

  useEffect(() => { document.title = "Contact Us | TechNova"; }, []);

  // ✅ Service Page Varun Ala Tar - Auto Fill
  useEffect(() => {
    if (location.state?.service) {
      setFormData((prev) => ({
        ...prev,
        service: location.state.service,
        inquiryType: location.state.inquiryType || "New Project",
        message: prev.message || `I'm interested in ${location.state.service}. Please share details.`
      }));
    }
  }, [location.state]);

  // ✅ API Varun Page Content - Banner, Address, Stats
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
    setError(""); setStatus("");
    if (name === "name") { if (!/^[A-Za-z ]*$/.test(value)) return; }
    if (name === "company") { if (!/^[A-Za-z &.,]*$/.test(value)) return; }
    if (name === "mobile") { if (!/^[0-9]*$/.test(value)) return; if (value.length > 10) return; }
    if (name === "subject") { if (!/^[A-Za-z0-9 .,\-]*$/.test(value)) return; }
    setFormData({ ...formData, [name]: value });
  };

  // ✅ API VARUN SAVE - Hich Main Gosht
  const handleSubmit = async (e) => {
    e.preventDefault(); setError(""); setStatus("");

    const fullName = formData.name.trim();
    const company = formData.company.trim();
    const emailVal = formData.email.trim();
    const subjectVal = formData.subject.trim();
    const messageVal = formData.message.trim();

    // ✅ Frontend Validation - API La Pathavaychya Aadhi
    if (!/^[A-Za-z ]+$/.test(fullName)) { setError("Name should contain only letters."); return; }
    if (fullName.split(/\s+/).length < 2) { setError("Please enter your full name. Ex: Rani Choramale"); return; }
    if (isCustomer && !company) { setError("Please enter your Company Name. It is required for New Project / Customer."); return; }
    if (!/^[0-9]{10}$/.test(formData.mobile)) { setError("Please enter 10-digit mobile number."); return; }
    if (/^0/.test(formData.mobile)) { setError("Mobile number should not start with 0."); return; }
    if (!emailVal) { setError("Please enter your email."); return; }
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(emailVal)) { setError("Please enter a valid email."); return; }
    if (!formData.inquiryType) { setError("Please select Inquiry Type."); return; }
    if (!formData.service) { setError("Please select Service Required."); return; }
    if (!messageVal || messageVal.length < 10) { setError("Message should be at least 10 characters."); return; }

    setStatus("Sending...");
    try {
      // ✅ API CALL - src/api/Contact.js Madli saveContactMessage
      const saved = await saveContactMessage({
        name: fullName,
        company: company,
        mobile: formData.mobile,
        email: emailVal,
        inquiryType: formData.inquiryType,
        service: formData.service,
        subject: subjectVal,
        message: messageVal,
        // source API madhech "contact-page" ahe
      });
      console.log("✅ Save Zala:", saved._id);

      setStatus("Message sent successfully!");
      setFormData({ name: "", company: "", mobile: "", email: "", inquiryType: "", service: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("");
      setError(err.message || "Error! Failed to send message. Please try again.");
    }
  };

  const address = contactPage?.address || "SNO 48/2, Plot No 27, Shivaji Chowk, Near New Bhaji Market, Vadgaon Sheri, Pune - 411014";
  const email = contactPage?.email || "contact@technova.com";
  const phone = contactPage?.phone || "+91 90218 44023";
  const phoneLink = contactPage?.phoneLink || "+919021844023";
  const heading = contactPage?.heading || "Get in touch";
  const intro = contactPage?.intro || "Send us a message or reach out directly.";
  const inquiryTypes = contactPage?.form?.inquiryTypes?.length ? contactPage.form.inquiryTypes : defaultInquiryTypes;
  const serviceOptions = contactPage?.form?.services?.length ? contactPage.form.services : defaultServices;
  const formHeading = contactPage?.form?.heading || "Send us a message";
  const formDesc = contactPage?.form?.description || "Tell us a little about what you're looking for.";
  const buttonText = contactPage?.form?.buttonText || "Send Message";
  const privacyText = contactPage?.form?.privacyText || "We respect your privacy.";

  return (
    <div className="contact-page-new">
      <section className="contact-single-card-wrap">
        <div className="contact-single-card">
          <div className="contact-single-left">
            <span className="contact-mini-title"><span></span> LET'S CONNECT</span>
            <h2>{heading}</h2>
            <p className="contact-single-desc">{intro}</p>
            {isLoading && <p>Loading contact page...</p>}

            <div className="contact-single-item">
              <div className="contact-single-icon"><FaMapMarkerAlt /></div>
              <div><h4>Head Office</h4><p>{address}</p></div>
            </div>
            <div className="contact-single-item">
              <div className="contact-single-icon"><FaEnvelope /></div>
              <div><h4>Email Us</h4><p>{email}</p><a href={`mailto:${email}`}>Send Email ›</a></div>
            </div>
            <div className="contact-single-item">
              <div className="contact-single-icon"><FaPhoneAlt /></div>
              <div><h4>Call Us</h4><p>{phone}</p><a href={`tel:${phoneLink}`}>Call Now ›</a></div>
            </div>
          </div>

          {/* ✅ FORM - API VARUN SAVE HONAR */}
          <form className="contact-single-right" onSubmit={handleSubmit}>
            <span className="contact-mini-title"><span></span> START A CONVERSATION</span>
            <h2>{formHeading}</h2>
            <p className="contact-single-desc">{formDesc}</p>

            <div className="form-row-2">
              <div className="form-group">
                <label>Name *</label>
                <input type="text" name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>{isCustomer ? "Company *" : "Company (Optional)"}</label>
                <input type="text" name="company" placeholder={isCustomer ? "Your Company Name *" : isStudent ? "College / Institute (Optional)" : "Company name (Optional)"} value={formData.company} onChange={handleChange} required={isCustomer} />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Phone *</label>
                <input type="text" name="mobile" placeholder="10-digit number" value={formData.mobile} onChange={handleChange} required />
                <small>Enter 10-digit mobile number</small>
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" placeholder="you@company.com" value={formData.email} onChange={handleChange} required />
              </div>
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

            <div className="form-group">
              <label>Subject</label>
              <input type="text" name="subject" placeholder="Subject (Optional)" value={formData.subject} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" placeholder="Tell us about your project or requirement..." value={formData.message} onChange={handleChange} required />
            </div>

            {error && <p style={{ color: "#ff6b6b" }}>{error}</p>}
            <button type="submit" className="btn-contact-primary full-btn"><MdMailOutline /> {buttonText} <FaPaperPlane /></button>
            {status && <p style={{ color: "#22c55e", textAlign: "center", marginTop: "10px" }}>{status}</p>}
            <p className="contact-privacy">{privacyText}</p>
          </form>
        </div>
      </section>
    </div>
  );
}

export default ContactMessage;