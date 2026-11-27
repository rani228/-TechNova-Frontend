import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlogBySlug, getBlogs, getComments, postComment } from "../api/Blogs";
import { FaArrowLeft, FaHeart, FaShareAlt, FaEye, FaClock, FaCalendarAlt, FaUser, FaBookmark, FaTag, FaShieldAlt, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [followed, setFollowed] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [success, setSuccess] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    setLiked(false); setSaved(false); setFollowed(false);
    setCommentText(""); setName(""); setEmail("");
    setErrors({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
    setSuccess(""); setReplyTo(null); setReplyText("");
    const load = async () => {
      try {
        setLoading(true);
        const found = await getBlogBySlug(slug);
        setBlog(found || null);
        if (found) document.title = found.title + " | TechNova";
        const all = await getBlogs();
        setRecentBlogs((all || []).filter((b) => b.slug?.current !== slug).slice(0, 3));
        const cmts = await getComments(slug);
        setComments(cmts || []);
      } catch (e) { console.log("Sanity Error:", e); } finally { setLoading(false); }
    };
    load();
  }, [slug]);

  const validate = (n, e, m) => {
    const newErrors = { name: "", email: "", message: "" };
    if (!n.trim()) newErrors.name = "Name is required *";
    else if (n.trim().length < 3) newErrors.name = "Name must be at least 3 characters";
    else if (!/^[A-Za-z ]+$/.test(n.trim())) newErrors.name = "Name should contain only letters (A-Z)";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!e.trim()) newErrors.email = "Email is required *";
    else if (!e.includes("@")) newErrors.email = "Email must contain @ - e.g. rani@gmail.com";
    else if (!emailRegex.test(e.trim())) newErrors.email = "Please enter a valid email - e.g. name@gmail.com";
    if (!m.trim()) newErrors.message = "Message is required *";
    else if (m.trim().length < 10) newErrors.message = `Message too short - ${10 - m.trim().length} more characters needed (min 10)`;
    else if (!/[A-Za-z]/.test(m)) newErrors.message = "Message must contain a letter (A-Z)!";
    else if (!/\d/.test(m)) newErrors.message = "Message must contain a number (0-9)! e.g. Hello 123";
    return newErrors;
  };

  const handlePostComment = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validate(name, email, commentText);
    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });
    if (newErrors.name || newErrors.email || newErrors.message) return;
    try {
      const saved = await postComment({ slug, name: name.trim(), email: email.trim(), text: commentText.trim() });
      setComments([saved, ...comments]);
      setCommentText(""); setName(""); setEmail("");
      setErrors({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
      setSuccess("✅ Comment posted successfully! Saved to Sanity!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) { alert("Failed to save comment: " + err.message); }
  };

  const handleReply = async (parentId) => {
    if (!replyText.trim()) { alert("Please write a reply first!"); return; }
    if (!name.trim()) { alert("Please enter your name for the reply!"); return; }
    const parent = comments.find(c => (c._id || c.id) === parentId);
    try {
      const saved = await postComment({ slug, name: name.trim(), email: email.trim(), text: replyText.trim(), parentId, replyToName: parent?.name || "" });
      setComments([...comments, saved]);
      setReplyText(""); setReplyTo(null);
    } catch (err) { alert("Failed to save reply: " + err.message); }
  };

  const handleClear = () => {
    setCommentText(""); setName(""); setEmail("");
    setErrors({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
    setSuccess("");
  };

  const onNameChange = (v) => {
    const onlyLetters = v.replace(/[^A-Za-z ]/g, "");
    setName(onlyLetters);
    if (touched.name) setErrors((p) => ({ ...p, ...validate(onlyLetters, email, commentText) }));
  };
  const onEmailChange = (v) => { setEmail(v); if (touched.email) setErrors((p) => ({ ...p, ...validate(name, v, commentText) })); };
  const onMsgChange = (v) => { setCommentText(v); if (touched.message) setErrors((p) => ({ ...p, ...validate(name, email, v) })); };

  const inputStyle = (hasError) => ({ width: "100%", boxSizing: "border-box", border: `1px solid ${hasError ? "#ef4444" : "#e2e8f0"}`, background: hasError ? "#fef2f2" : "#fff", borderRadius: "12px", padding: "12px 14px", fontSize: "14px", outline: "none", color: "#111" });

  if (loading) return <div style={{ background: "#eef2f7", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>Loading article...</div>;

  if (!blog) {
    return (
      <div style={{ background: "#eef2f7", minHeight: "100vh", textAlign: "center", paddingTop: "120px" }}>
        <h2 style={{ color: "#111" }}>Article Not Found</h2>
        <p style={{ color: "#64748b" }}>Slug: {slug}</p>
        <Link to="/blog" style={{ color: "#007bff" }}>← Back To Blogs</Link>
      </div>
    );
  }

  const isCyber = blog.slug?.current?.includes("cybersecurity") || blog._id === "new-1";

  return (
    <div className="blog-detail-page" style={{ background: "#eef2f7", color: "#111", minHeight: "100vh", padding: "20px 16px 48px", fontFamily: "Inter, system-ui, sans-serif" }}>
      <style>{`
        .blog-detail-page{overflow-x:hidden}
        .blog-detail-page *{box-sizing:border-box}
        @media (max-width:480px){
          .blog-detail-page{padding:12px 8px 30px !important}
          .blog-detail-layout{flex-direction:column !important;gap:14px !important;width:100% !important}
          .blog-detail-sidebar{width:100% !important;min-width:0 !important;max-width:100% !important;position:static !important;top:auto !important;padding:18px 14px 14px !important;border-radius:16px !important}
          .blog-author-avatar{width:60px !important;height:60px !important;font-size:20px !important}
          .blog-author-bio{font-size:12.5px !important;display:-webkit-box !important;-webkit-line-clamp:2 !important;-webkit-box-orient:vertical !important;overflow:hidden !important}
          .blog-author-actions{display:flex !important;gap:8px !important;width:100% !important}
          .blog-author-actions button{flex:1 !important;padding:11px 5px !important;font-size:13px !important}
          .blog-detail-main{width:100% !important;min-width:0 !important;max-width:100% !important}
          .blog-detail-main h1{font-size:21px !important;line-height:1.35 !important}
          .blog-content-pad{padding-left:14px !important;padding-right:14px !important}
          .comment-form{padding:14px 10px !important}
          .comment-row{flex-direction:column !important;gap:10px !important}
          .comment-row > div{min-width:0 !important;width:100% !important}
          .comment-actions{flex-direction:column !important}
          .comment-actions button{width:100% !important;padding:12px !important;justify-content:center !important}
          .reply-box{margin-left:0 !important}
          .reply-item{margin-left:0 !important}
        }
        @media (max-width:400px){
          .blog-author-avatar{width:56px !important;height:56px !important}
          .blog-detail-main h1{font-size:20px !important}
        }
        @media (max-width:360px){
          .blog-detail-page{padding:10px 6px 30px !important}
          .blog-detail-sidebar{padding:14px 10px 12px !important}
          .blog-author-avatar{width:52px !important;height:52px !important}
          .blog-detail-main h1{font-size:19px !important}
          .comment-form{padding:12px 8px !important}
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "80px auto 16px" }}>
        <Link to="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "8px", textDecoration: "none", color: "#007bff", fontWeight: "600", fontSize: "14px" }}>
          <span style={{ width: "34px", height: "34px", background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}><FaArrowLeft size={13} /></span>
          Back to all posts
        </Link>
      </div>

      <div className="blog-detail-layout" style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", gap: "24px", alignItems: "flex-start", flexWrap: "wrap" }}>
        <aside className="blog-detail-sidebar" style={{ width: "300px", flexShrink: 0, background: "#fff", borderRadius: "20px", padding: "28px 20px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", textAlign: "center", position: "sticky", top: "90px" }}>
          <div className="blog-author-avatar" style={{ width: "68px", height: "68px", borderRadius: "50%", background: blog.authorColor || "#007bff", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "22px", margin: "0 auto", border: "4px solid #e6f0ff" }}>{blog.authorLetter || blog.author?.charAt(0)}</div>
          <h3 style={{ margin: "14px 0 4px", fontSize: "18px", color: "#111" }}>{blog.author}</h3>
          <p style={{ color: "#007bff", fontSize: "13px", fontWeight: "600", margin: "0" }}>{blog.authorRole}</p>
          <p className="blog-author-bio" style={{ color: "#64748b", fontSize: "13.5px", lineHeight: "1.65", margin: "12px 0 20px" }}>{blog.authorBio}</p>
          <div className="blog-author-actions" style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => setFollowed(!followed)} style={{ flex: 1, background: followed ? "#e6f0ff" : "#007bff", color: followed ? "#007bff" : "#fff", border: "none", padding: "12px", borderRadius: "12px", fontWeight: "700", cursor: "pointer", fontSize: "14px" }}>{followed ? "Following ✓" : "Follow"}</button>
            <button onClick={() => setSaved(!saved)} style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "12px 16px", borderRadius: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", color: saved ? "#007bff" : "#334155", fontWeight: "600", fontSize: "13px" }}><FaBookmark size={12} /> {saved ? "Saved" : "Save"}</button>
          </div>
          <div style={{ borderTop: "1px solid #f1f5f9", marginTop: "24px", paddingTop: "20px", textAlign: "left" }}>
            <h4 style={{ fontSize: "12px", letterSpacing: "1px", color: "#111", margin: "0 0 16px", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ width: "3px", height: "16px", background: "#007bff", borderRadius: "4px", display: "inline-block" }}></span> RECENT ARTICLES</h4>
            {recentBlogs.length === 0 ? <p style={{ color: "#94a3b8", fontSize: "13px" }}>No recent articles</p> : recentBlogs.map((r) => (
              <Link key={r._id} to={`/blog/${r.slug?.current}`} style={{ display: "flex", gap: "12px", textDecoration: "none", marginBottom: "16px", alignItems: "flex-start" }}>
                <img src={r.imageUrl} alt={r.title} style={{ width: "58px", height: "58px", objectFit: "cover", objectPosition: "center top", borderRadius: "12px", flexShrink: 0 }} />
                <div><b style={{ fontSize: "13.5px", color: "#111", lineHeight: "1.45", display: "block" }}>{r.title}</b><small style={{ color: "#94a3b8", fontSize: "11.5px" }}>{r.date}</small></div>
              </Link>
            ))}
          </div>
        </aside>

        <div className="blog-detail-main" style={{ flex: 1, minWidth: 0 }}>
          <main style={{ background: "#fff", borderRadius: "22px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <div style={{ position: "relative", width: "100%", background: "#0f172a", overflow: "hidden" }}>
              <img src={blog.imageUrl} alt={blog.title} style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "center top", display: "block", maxHeight: "420px" }} />
              <div style={{ position: "absolute", top: "16px", right: "16px", display: "flex", gap: "8px" }}>
                <button onClick={() => setLiked(!liked)} style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: liked ? "#ef4444" : "#64748b", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }}><FaHeart size={15} /></button>
                <button onClick={() => navigator.clipboard?.writeText(window.location.href)} style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#fff", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }}><FaShareAlt size={15} /></button>
              </div>
              <span style={{ position: "absolute", left: "24px", bottom: "20px", background: "#007bff", color: "#fff", fontSize: "11px", fontWeight: "800", letterSpacing: "0.5px", padding: "7px 14px", borderRadius: "999px" }}>{blog.category}</span>
            </div>
            <div className="blog-content-pad" style={{ padding: "28px 30px 10px" }}>
              <h1 style={{ fontSize: "32px", fontWeight: "800", lineHeight: "1.25", color: "#111", margin: "0 0 12px" }}>{blog.title}</h1>
              <p style={{ color: "#64748b", fontSize: "15.5px", lineHeight: "1.7", margin: "0 0 18px" }}>{blog.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", color: "#64748b", fontSize: "13.5px", borderTop: "1px solid #f1f5f9", paddingTop: "16px", paddingBottom: "6px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><FaUser size={12} color="#007bff" /> {blog.author}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><FaCalendarAlt size={12} color="#007bff" /> {blog.date}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><FaClock size={12} color="#007bff" /> {blog.readTime}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><FaEye size={13} /> {blog.views || "1.2k views"}</span>
              </div>
            </div>
            <div className="blog-content-pad" style={{ padding: "8px 30px 26px" }}>
              {isCyber ? (
                <div>
                  <p style={{ color: "#334155", fontSize: "15.5px", lineHeight: "1.85", marginTop: "12px" }}>Cybersecurity is more important than ever in 2026. Businesses must follow latest trends like Zero Trust Security, AI-powered threat detection, multi-factor authentication, regular security audits, employee training, data encryption, and cloud security. Staying ahead of cyber threats requires proactive planning and updated practices.</p>
                  <div style={{ background: "#eaf4ff", borderLeft: "4px solid #007bff", padding: "18px", borderRadius: "12px", marginTop: "22px", display: "flex", gap: "12px" }}>
                    <FaShieldAlt size={24} color="#007bff" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <div><b style={{ color: "#111", fontSize: "15.5px" }}>Why Cybersecurity Matters in 2026?</b><p style={{ color: "#475569", fontSize: "14.5px", lineHeight: "1.65", margin: "6px 0 0" }}>Cyber attacks are increasing every day. Small and big businesses both are targets. One attack can stop your business and break customer trust.</p></div>
                  </div>
                  <h3 style={{ color: "#111", fontSize: "19px", margin: "26px 0 14px" }}>Top Cybersecurity Trends Businesses Must Follow</h3>
                  {[
                    ["1. Zero Trust Security", "Never trust, always verify. Every user and device must be verified before giving access."],
                    ["2. AI-Powered Threat Detection", "AI can detect attacks faster than humans. It finds suspicious activity in real-time."],
                    ["3. Multi-Factor Authentication (MFA)", "Password alone is not enough. Use OTP, fingerprint or authenticator app."],
                    ["4. Regular Security Audits", "Check your system every month. Find weak points before hackers find them."],
                    ["5. Employee Training", "Most attacks happen due to human error. Train your team to identify phishing emails."],
                    ["6. Data Encryption", "Encrypt all sensitive data - customer data, payments, passwords."],
                    ["7. Cloud Security", "If you use cloud, secure it with proper backup, access control and monitoring."],
                  ].map(([t, d]) => (
                    <div key={t} style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
                      <FaCheckCircle color="#22c55e" style={{ marginTop: "4px", flexShrink: 0 }} />
                      <div><b style={{ color: "#111", fontSize: "15.5px" }}>{t}</b><p style={{ color: "#64748b", fontSize: "14.5px", lineHeight: "1.65", margin: "4px 0 0" }}>{d}</p></div>
                    </div>
                  ))}
                  <p style={{ color: "#334155", fontSize: "15.5px", lineHeight: "1.85" }}>Final Tip - Cybersecurity is not one-time work. It is a continuous process. Follow these trends, stay updated and protect your business.</p>
                </div>
              ) : (
                <p style={{ color: "#334155", fontSize: "15.5px", lineHeight: "1.85", marginTop: "12px" }}>{blog.description} Web development in 2025 is changing fast. Top 5 trends: 1) AI Integration in websites, 2) Next.js and Server Components, 3) Headless CMS, 4) Motion UI and Micro-interactions, 5) Progressive Web Apps. These trends are shaping the digital landscape and improving user experience.</p>
              )}
            </div>
            <div className="blog-content-pad" style={{ padding: "0 30px 28px", borderTop: "1px solid #f1f5f9", paddingTop: "20px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(blog.tags || []).map((t) => (<span key={t} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f8fafc", border: "1px solid #eef2f7", color: "#475569", fontSize: "13px", padding: "7px 14px", borderRadius: "999px" }}><FaTag size={11} color="#007bff" /> {t}</span>))}
            </div>
          </main>

          <div style={{ background: "#fff", borderRadius: "22px", padding: "26px", marginTop: "22px", color: "#111", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h2 style={{ fontSize: "22px", fontWeight: "800", margin: "0", color: "#111" }}>Comments</h2>
                <p style={{ color: "#94a3b8", fontSize: "13px", margin: "4px 0 0" }}>{comments.length} conversations</p>
              </div>
              <span style={{ background: "#e0f2fe", color: "#0284c7", fontSize: "13px", fontWeight: "700", width: "34px", height: "34px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{comments.length}</span>
            </div>
            {success && <div style={{ background: "#dcfce7", color: "#166534", padding: "12px 14px", borderRadius: "12px", fontSize: "13px", fontWeight: "600", marginTop: "16px" }}>{success}</div>}
            <form className="comment-form" onSubmit={handlePostComment} style={{ border: "1px solid #e2e8f0", borderRadius: "16px", padding: "18px", marginTop: "20px" }}>
              <textarea placeholder="Share your thoughts... " value={commentText} onChange={(e) => onMsgChange(e.target.value)} onBlur={() => setTouched((p) => ({ ...p, message: true }))} required minLength={10} style={{ width: "100%", minHeight: "90px", border: `1px solid ${touched.message && errors.message ? "#ef4444" : "#bfdbfe"}`, background: touched.message && errors.message ? "#fef2f2" : "#fff", borderRadius: "12px", padding: "12px", fontSize: "14px", outline: "none", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit", color: "#111" }} />
              {touched.message && errors.message && <p style={{ color: "#ef4444", fontSize: "12px", margin: "6px 0 0", display: "flex", alignItems: "center", gap: "5px" }}><FaExclamationCircle /> {errors.message}</p>}
              <div className="comment-row" style={{ display: "flex", gap: "12px", marginTop: "14px", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: "140px" }}>
                  <input placeholder="Name * (Only Letters)" value={name} onChange={(e) => onNameChange(e.target.value)} onKeyDown={(e) => { if (/^[0-9]$/.test(e.key)) e.preventDefault(); }} onPaste={(e) => { const t = e.clipboardData.getData("text"); if (/[^A-Za-z ]/.test(t)) e.preventDefault(); }} onBlur={() => setTouched((p) => ({ ...p, name: true }))} required pattern="[A-Za-z ]+" minLength={3} style={inputStyle(touched.name && errors.name)} />
                  {touched.name && errors.name && <p style={{ color: "#ef4444", fontSize: "12px", margin: "6px 0 0", display: "flex", alignItems: "center", gap: "5px" }}><FaExclamationCircle /> {errors.name}</p>}
                </div>
                <div style={{ flex: 1, minWidth: "140px" }}>
                  <input placeholder="Email * (Must contain @)" type="email" value={email} onChange={(e) => onEmailChange(e.target.value)} onBlur={() => setTouched((p) => ({ ...p, email: true }))} required style={inputStyle(touched.email && errors.email)} />
                  {touched.email && errors.email && <p style={{ color: "#ef4444", fontSize: "12px", margin: "6px 0 0", display: "flex", alignItems: "center", gap: "5px" }}><FaExclamationCircle /> {errors.email}</p>}
                </div>
              </div>
              <div className="comment-actions" style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "16px" }}>
                <button type="button" onClick={handleClear} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#334155", padding: "11px 20px", borderRadius: "999px", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>Clear</button>
                <button type="submit" style={{ background: "#0284c7", border: "none", color: "#fff", padding: "11px 22px", borderRadius: "999px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>Post Comment</button>
              </div>
            </form>
            <div style={{ marginTop: "20px" }}>
              {comments.length === 0 ? (
                <div style={{ background: "#f8fafc", border: "1px dashed #e2e8f0", borderRadius: "14px", padding: "28px 16px", textAlign: "center" }}>
                  <b style={{ color: "#64748b", fontSize: "15px" }}>No comments yet.</b>
                  <p style={{ color: "#94a3b8", fontSize: "13px", margin: "6px 0 0" }}>Be the first to start the conversation.</p>
                </div>
              ) : comments.filter(c => !c.parentId).map((c) => (
                <div key={c._id || c.id} style={{ padding: "16px 0", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <span style={{ width: "42px", height: "42px", minWidth: "42px", borderRadius: "50%", background: "#0284c7", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800" }}>{c.letter || c.name?.charAt(0)}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}><b style={{ fontSize: "14px", color: "#111" }}>{c.name}</b><span style={{ fontSize: "12px", color: "#94a3b8" }}>{c.date} • {c.time}</span></div>
                      <p style={{ fontSize: "14px", color: "#334155", lineHeight: "1.65", margin: "6px 0" }}>{c.text || c.message}</p>
                      <button onClick={() => { setReplyTo(c._id || c.id); setReplyText(""); }} style={{ background: "none", border: "none", color: "#0284c7", fontSize: "13px", fontWeight: "600", cursor: "pointer", padding: 0 }}>↩ Reply</button>
                    </div>
                  </div>
                  {replyTo === (c._id || c.id) && (
                    <div className="reply-box" style={{ marginLeft: "54px", marginTop: "12px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "14px" }}>
                      <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 8px" }}>Replying to <b style={{ color: "#111" }}>{c.name}</b></p>
                      <input placeholder="Your Name - Only Letters" value={name} onChange={(e) => onNameChange(e.target.value)} onKeyDown={(e) => { if (/^[0-9]$/.test(e.key)) e.preventDefault(); }} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "10px 12px", fontSize: "13px", marginBottom: "8px", boxSizing: "border-box" }} />
                      <textarea placeholder={`Reply to ${c.name}... - e.g. Yes, correct 123`} value={replyText} onChange={(e) => setReplyText(e.target.value)} style={{ width: "100%", minHeight: "60px", border: "1px solid #bfdbfe", borderRadius: "8px", padding: "10px", fontSize: "13px", boxSizing: "border-box" }} />
                      <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "8px" }}>
                        <button onClick={() => setReplyTo(null)} style={{ background: "#fff", border: "1px solid #e2e8f0", padding: "8px 16px", borderRadius: "999px", fontSize: "12px", cursor: "pointer" }}>Cancel</button>
                        <button onClick={() => handleReply(c._id || c.id)} style={{ background: "#0284c7", border: "none", color: "#fff", padding: "8px 18px", borderRadius: "999px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}>Post Reply</button>
                      </div>
                    </div>
                  )}
                  {comments.filter(r => r.parentId === (c._id || c.id)).map((r) => (
                    <div className="reply-item" key={r._id || r.id} style={{ display: "flex", gap: "12px", marginLeft: "54px", marginTop: "14px", background: "#f8fafc", padding: "12px", borderRadius: "12px", borderLeft: "3px solid #0284c7" }}>
                      <span style={{ width: "34px", height: "34px", minWidth: "34px", borderRadius: "50%", background: "#8b5cf6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "13px" }}>{r.letter || r.name?.charAt(0)}</span>
                      <div style={{ minWidth: 0 }}>
                        <b style={{ fontSize: "13px", color: "#111" }}>{r.name}</b>
                        <span style={{ fontSize: "11px", color: "#0284c7", background: "#e0f2fe", padding: "2px 8px", borderRadius: "999px", marginLeft: "8px" }}>Reply to {r.replyToName}</span>
                        <span style={{ fontSize: "11px", color: "#94a3b8", marginLeft: "8px" }}>{r.date} • {r.time}</span>
                        <p style={{ fontSize: "13px", color: "#334155", margin: "4px 0 0" }}>{r.text || r.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogDetail;