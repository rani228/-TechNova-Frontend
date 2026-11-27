import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiPhone, FiMapPin, FiMail } from "react-icons/fi";

function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [hideFloatControls, setHideFloatControls] = useState(false);

  useEffect(() => {
    let animationFrameId;

    const updateFloatVisibility = () => {
      const footer = document.querySelector(".footer-h");
      const form = document.querySelector(".footer-h-news");
      const controls = document.querySelector(".footer-h-float");
      if (!footer || !form || !controls) return;

      const targetRect = window.innerWidth <= 480
        ? footer.getBoundingClientRect()
        : form.getBoundingClientRect();
      const controlsRect = controls.getBoundingClientRect();
      const overlaps =
        targetRect.left < controlsRect.right &&
        targetRect.right > controlsRect.left &&
        targetRect.top < controlsRect.bottom &&
        targetRect.bottom > controlsRect.top;

      setHideFloatControls(overlaps);
    };

    const onScroll = () => {
      setShowTop(window.scrollY > 300);
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = window.requestAnimationFrame(updateFloatVisibility);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateFloatVisibility);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateFloatVisibility);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    const text = `Hello TechNova! I want to subscribe. My Email: ${email}`;
    window.open(`https://wa.me/919021844023?text=${encodeURIComponent(text)}`, "_blank");
    setMsg("Opening WhatsApp...");
    setEmail("");
  };

  // ✅ WhatsApp Chya Khali Wala Arrow - Click = Top Page
  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="footer-h">
        <div className="footer-h-wrap">

          {/* TECHNOVA - LEFT */}
          <div className="footer-h-brand-col">
            <Link to="/" className="footer-h-logo">
              <span className="footer-h-logo-icon" aria-hidden="true">T</span>
              <span className="footer-h-logo-text">
                <strong>
                  <span className="footer-h-logo-tech">TECH</span>
                  <span className="footer-h-logo-nova">NOVA</span>
                </strong>
                <small>IT SOLUTIONS</small>
              </span>
            </Link>
            <p className="footer-h-desc">
              Leading provider of comprehensive IT solutions including web development, AI integration, cloud services, and digital transformation including web development,
            </p>
            <div className="footer-h-social">
              <a href="https://facebook.com/technova" target="_blank" rel="noreferrer"><FaFacebookF /></a>
              <a href="https://instagram.com/technova" target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://linkedin.com/company/technova" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
              <a href="https://x.com/technova" target="_blank" rel="noreferrer"><FaXTwitter /></a>
              <a href="https://youtube.com/@technova" target="_blank" rel="noreferrer"><FaYoutube /></a>
            </div>
          </div>

          {/* GRID */}
          <div className="footer-h-grid">
            <div className="footer-h-box">
              <h3>Useful Links</h3>
              <div className="footer-h-links">
                <Link to="/">Home</Link>
                <Link to="/services">Services</Link>
                <Link to="/about">About Us</Link>
                <Link to="/blog">Blogs</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/careers">Careers</Link>
              </div>
            </div>

            <div className="footer-h-box">
              <h3>Company</h3>
              <div className="footer-h-links">
                <Link to="/about">About Company</Link>
                <Link to="/about">Our Team</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/careers">Partners</Link>
                <Link to="/careers">Press & Media</Link>
                <Link to="/careers">Investor Relations</Link>
              </div>
            </div>

            <div className="footer-h-box">
              <h3>Our Services</h3>
              <div className="footer-h-links">
                <Link to="/services">Web Development</Link>
                <Link to="/services">AI & Chatbot</Link>
                <Link to="/services">Cloud & DevOps</Link>
                <Link to="/services">Software Development</Link>
                <Link to="/services">IT Consulting</Link>
              </div>
            </div>

            {/* CONTACT US */}
            <div className="footer-h-box footer-h-contact-box">
              <h3>Contact Us</h3>
              <div className="footer-h-contact">
                <p><span className="footer-contact-icon"><FiMapPin /></span> TechNova IT Solutions, SNO 48/2, Plot No 27, Shivaji Chowk, Near New Bhaji Market, Vadgaon Sheri, Pune - 411014</p>
                <a href="tel:+919021844023"><span className="footer-contact-icon"><FiPhone /></span> +91 90218 44023</a>
                <a href="mailto:contact@technova.com"><span className="footer-contact-icon"><FiMail /></span> contact@technova.com</a>
              </div>
            </div>

            <div className="footer-h-news-box">
              <p className="footer-h-news-title">Subscribe to our Newsletter</p>
              <form className="footer-h-news" onSubmit={subscribe}>
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button type="submit">Subscribe</button>
              </form>
              {msg && <p className="footer-h-msg">{msg}</p>}
            </div>
          </div>

          {/* BOTTOM */}
          <div className="footer-h-bottom">
            <p>© {new Date().getFullYear()} TechNova IT Solutions. All rights reserved.</p>
            <div className="footer-h-bottom-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
              <Link to="/cookie-policy">Cookie Policy</Link>
            </div>
          </div>

        </div>
      </footer>

      {/* ✅ FLOAT BUTTONS - Phone / WhatsApp / Top Arrow - 1 Khali 1 */}
      <div
        className={`footer-h-float${hideFloatControls ? " footer-h-float--over-newsletter" : ""}`}
        aria-hidden={hideFloatControls}
      >
        <Link to="/contact" className="fh-contact" title="Contact Form"><FiPhone /></Link>
        <a href="https://wa.me/919021844023?text=Hello%20TechNova!" target="_blank" rel="noreferrer" className="fh-wa" title="WhatsApp"><FaWhatsapp /></a>
        {/* WhatsApp Chya Khali Wala Arrow - Click = Top */}
        {showTop && (
          <button type="button" className="fh-top" onClick={goTop} title="Back to Top"><FaArrowUp /></button>
        )}
      </div>
    </>
  );
}

export default Footer;