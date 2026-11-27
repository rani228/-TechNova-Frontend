import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaCheck, FaUser, FaGraduationCap, FaLaptopCode, FaClock, FaFileAlt, FaEye, FaBriefcase, FaMapMarkerAlt, FaCloudUploadAlt, FaExclamationCircle, FaInfoCircle } from "react-icons/fa";
import { getJobByIdOrSlug } from "../api/job";
import { submitApplication } from "../api/jobApply";
import "./JobApply.css";

const FALLBACK_JOBS = [
  { _id: "fallback-1", title: "Frontend Developer", category: "IT DEVELOPMENT", location: "Pune", type: "FULL TIME", salary: "Based on Experience", description: "Join TechNova as a Frontend Developer." },
  { _id: "fallback-2", title: "Backend Developer", category: "IT DEVELOPMENT", location: "Pune", type: "FULL TIME", salary: "Based on Experience", description: "Join TechNova as a Backend Developer." },
  { _id: "fallback-3", title: "UI/UX Designer", category: "DESIGN", location: "Pune", type: "FULL TIME", salary: "Based on Experience", description: "Join TechNova as a UI/UX Designer." },
];

const DEFAULT_JOB = { title: "React Native App Developer", category: "IT Development", type: "Internship, Full-time", location: "Pune", salary: "Based on Experience" };

function JobApply() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [job, setJob] = useState(location.state?.job || null);
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", mobile: "", whatsapp: "", sameAsMobile: false, gender: "", dob: "", country: "India", state: "", city: "", address: "", linkedin: "", portfolio: "", candidateType: "Fresher", education: "", otherEducation: "", college: "", otherCollege: "", year: "", skills: "", experience: "", availability: "Immediately", notice: "", resume: "", coverLetter: "" });

  useEffect(() => {
    if (job) return;
    if (!id) { setJob(DEFAULT_JOB); return; }
    if (id.startsWith("fallback-")) { setJob(FALLBACK_JOBS.find(j => j._id === id) || DEFAULT_JOB); return; }
    getJobByIdOrSlug(id).then((d) => { if (d) setJob(d); else setJob(DEFAULT_JOB); }).catch(() => setJob(DEFAULT_JOB));
  }, [id, job]);

  const displayJob = job || DEFAULT_JOB;
  const onlyAlpha = (v) => v.replace(/[^A-Za-z\s'-]/g, "").replace(/\s{2,}/g, " ");
  const onlyAlphaEdu = (v) => v.replace(/[^A-Za-z\s'./-]/g, "").replace(/\s{2,}/g, " ");
  const onlyDigit10 = (v) => v.replace(/\D/g, "").slice(0, 10);
  const addressClean = (v) => v.replace(/[^A-Za-z0-9\s,./#-]/g, "");
  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setError(""); };
  const setName = (k, v) => set(k, onlyAlpha(v));
  const setEdu = (k, v) => set(k, onlyAlphaEdu(v));
  const setPhone = (k, v) => set(k, onlyDigit10(v));

  const handleMobileChange = (v) => {
    const mobile = onlyDigit10(v);
    setForm(p => ({ ...p, mobile, whatsapp: p.sameAsMobile ? mobile : p.whatsapp }));
    setError("");
  };
  const handleSameAsMobile = (checked) => {
    setForm(p => ({ ...p, sameAsMobile: checked, whatsapp: checked ? p.mobile : "" }));
    setError("");
  };

  const steps = [
    { n: 1, label: "Personal Info", icon: <FaUser /> },
    { n: 2, label: "Candidate Type", icon: <FaBriefcase /> },
    { n: 3, label: "Education", icon: <FaGraduationCap /> },
    { n: 4, label: "Skills", icon: <FaLaptopCode /> },
    { n: 5, label: "Availability", icon: <FaClock /> },
    { n: 6, label: "Documents", icon: <FaFileAlt /> },
    { n: 7, label: "Review & Submit", icon: <FaEye /> },
  ];
  const progress = Math.round(((step - 1) / 6) * 100);
  const isLink = (v) => !v.trim() || /^https?:\/\/.+\..+/.test(v.trim());
  const finalEducation = form.education === "Other" ? form.otherEducation : form.education;
  const finalCollege = form.college === "Other" ? form.otherCollege : form.college;

  const validate = () => {
    if (step === 1) {
      if (!form.firstName.trim() || form.firstName.trim().length < 2) return "First Name is required - Only characters, no numbers.";
      if (!/^[A-Za-z\s'-]{2,}$/.test(form.firstName.trim())) return "First Name madhe fakt characters chaltil, number nako.";
      if (!form.lastName.trim() || form.lastName.trim().length < 2) return "Last Name is required - Only characters, no numbers.";
      if (!/^[A-Za-z\s'-]{2,}$/.test(form.lastName.trim())) return "Last Name madhe fakt characters chaltil, number nako.";
      if (!form.email.trim()) return "Email Address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return "Please enter a valid Email Address - Ex: jane@gmail.com";
      if (!form.mobile) return "Mobile Number is required.";
      if (form.mobile.length !== 10) return "Mobile Number must be exactly 10 digits.";
      if (!/^[6-9]\d{9}$/.test(form.mobile)) return "Mobile Number must start with 6, 7, 8 or 9.";
      if (form.whatsapp && form.whatsapp.length !== 10) return "WhatsApp Number must be exactly 10 digits or leave it empty.";
      if (form.whatsapp && !/^[6-9]\d{9}$/.test(form.whatsapp)) return "WhatsApp Number must start with 6, 7, 8 or 9.";
      if (!form.gender) return "Gender is required.";
      if (!form.dob) return "Date of Birth is required.";
      if (!form.country) return "Country is required.";
      if (!form.state.trim()) return "State is required.";
      if (!/^[A-Za-z\s'-]+$/.test(form.state.trim())) return "State madhe fakt characters chaltil, number nako.";
      if (!form.city.trim()) return "City is required.";
      if (!/^[A-Za-z\s'-]+$/.test(form.city.trim())) return "City madhe fakt characters chaltil, number nako.";
      if (form.address && form.address.trim().length < 5) return "Current Address thoda complete liha.";
      if (!isLink(form.linkedin)) return "LinkedIn Link must start with http:// or https:// - Ex: https://linkedin.com/in/jane";
      if (!isLink(form.portfolio)) return "Portfolio Link must start with http:// or https:// - Ex: https://myportfolio.com";
    }
    if (step === 2 && !form.candidateType) return "Please select Candidate Type.";
    if (step === 3) {
      if (!form.education) return "Highest Education is required.";
      if (form.education === "Other" && !form.otherEducation.trim()) return "Please type your Education.";
      if (form.education === "Other" && !/^[A-Za-z\s'./-]{2,}$/.test(form.otherEducation.trim())) return "Other Education madhe fakt characters chaltil, number nako.";
      if (!form.college) return "College / University is required.";
      if (form.college === "Other" && !form.otherCollege.trim()) return "Please type your College / University name.";
      if (form.college === "Other" && !/^[A-Za-z\s'./-]{2,}$/.test(form.otherCollege.trim())) return "Other College madhe fakt characters chaltil, number nako.";
      if (!form.year) return "Passing Year is required.";
    }
    if (step === 4) {
      if (!form.skills.trim()) return "Please add at least one Skill.";
      if (!form.experience) return "Please select Experience.";
    }
    if (step === 5 && !form.availability) return "Please select Availability.";
    if (step === 6 && !form.resume) return "Resume upload is required - PDF only.";
    return "";
  };

  const next = async () => {
    const e = validate();
    if (e) { setError(e); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (step === 7) {
      setSending(true);
      try { await submitApplication({ ...form, resumeFile }, displayJob); setSent(true); window.scrollTo(0, 0); }
      catch (err) { console.error(err); setError("Submit zala nahi. Sanity Token / Internet check kara ani parat try kara."); window.scrollTo({ top: 0, behavior: "smooth" }); }
      finally { setSending(false); }
      return;
    }
    setStep(step + 1); window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const prev = () => { setStep(step - 1); window.scrollTo({ top: 0, behavior: "smooth" }); };

  if (sent) return (
    <div className="apply-page"><div className="apply-success-page"><div className="apply-success-icon"><FaCheck /></div><span className="apply-success-badge">APPLICATION RECEIVED</span><h1>Application Submitted!</h1><p>Thanks <b>{form.firstName} {form.lastName}</b>! Your application for <b>{displayJob.title}</b> has been received.<br />Our team will contact you within 24 working hours on <b>{form.email}</b> / <b>{form.mobile}</b>.</p><div className="apply-success-actions"><button onClick={() => navigate("/careers")}>Back to Careers <FaArrowRight /></button><button className="outline" onClick={() => navigate(-1)}>View Job Again</button></div></div></div>
  );

  return (
    <div className="apply-page">
      {/* ✅ INNER BLACK REMOVE - WHATSAPP + PERSONAL INFO STARTING */}
      <style>{`
        .apply-page .whatsapp-field{
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          background: transparent !important;
          box-sizing: border-box !important;
          margin: 0 0 16px !important;
          min-width: 0 !important;
          padding: 0 !important;
          width: 100% !important;
        }
        .apply-page .whatsapp-field input{
          box-sizing: border-box !important;
          border: 1px solid #cbd5e1 !important;
          border-radius: 10px !important;
          display: block !important;
          height: 48px !important;
          min-width: 0 !important;
          outline: none !important;
          box-shadow: none !important;
          background: #ffffff !important;
          color: #111827 !important;
          padding: 0 12px !important;
          width: 100% !important;
        }
        .apply-page .whatsapp-field input:focus{
          border-color: #2563eb !important;
          outline: none !important;
          box-shadow: 0 0 0 3px rgba(37,99,235,.12) !important;
        }
        .apply-page .whatsapp-field input:disabled{
          background: #f9fafb !important;
          color: #6b7280 !important;
          opacity: 1 !important;
        }
        .apply-page .whatsapp-top{
          align-items: center !important;
          display: flex !important;
          gap: 8px !important;
          justify-content: space-between !important;
          margin-bottom: 8px !important;
          width: 100% !important;
        }
        .apply-page .apply-check{
          align-items: center !important;
          display: flex !important;
          gap: 6px !important;
          margin: 0 !important;
          white-space: nowrap !important;
        }
        .apply-page .apply-check input[type="checkbox"]{
          accent-color: #2563eb !important;
          outline: none !important;
          box-shadow: none !important;
        }
        .apply-page .whatsapp-top{
          border: none !important;
          outline: none !important;
          background: transparent !important;
        }
        /* ✅ PERSONAL INFO - STARTING BOX */
        .personal-info-start{
          display: flex !important;
          align-items: flex-start !important;
          gap: 12px !important;
          background: #eef5ff !important;
          border: 1.5px solid #cfe2ff !important;
          border-radius: 12px !important;
          padding: 14px 16px !important;
          margin: 0 0 4px 0 !important;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        .personal-info-start .pi-icon{
          width: 36px !important;
          height: 36px !important;
          min-width: 36px !important;
          border-radius: 50% !important;
          background: #0a6cff !important;
          color: #fff !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          font-size: 16px !important;
        }
        .personal-info-start h3{
          margin: 0 0 4px 0 !important;
          font-size: 15px !important;
          font-weight: 800 !important;
          color: #0a1931 !important;
          line-height: 1.3 !important;
        }
        .personal-info-start p{
          margin: 0 !important;
          font-size: 13.5px !important;
          line-height: 1.5 !important;
          color: #4a5a6a !important;
        }
        /* ✅ 1 TO 7 - PROPERLY */
        .apply-page .apply-stepper{
          display: flex !important;
          justify-content: space-between !important;
          width: 100% !important;
          gap: 0 !important;
        }
        .apply-page .apply-step{
          flex: 1 1 0 !important;
          min-width: 0 !important;
        }
        /* ✅ LAYOUT - FORM LEFT + SIDEBAR RIGHT */
        .apply-page .apply-page-body{
          display: flex !important;
          flex-direction: row !important;
          align-items: flex-start !important;
          gap: 24px !important;
          width: 100% !important;
        }
        .apply-page .apply-page-main{
          flex: 1 1 auto !important;
          min-width: 0 !important;
        }
        .apply-page .apply-sidebar{
          width: 320px !important;
          min-width: 320px !important;
          flex-shrink: 0 !important;
        }
        @media (max-width: 768px){
          .apply-page .apply-page-body{ flex-direction: column !important; }
          .apply-page .apply-sidebar{ width: 100% !important; min-width: 0 !important; }
        }
        @media (max-width: 480px){
          .apply-page .whatsapp-top{
            align-items: flex-start !important;
            flex-direction: column !important;
            gap: 8px !important;
          }
        }
      `}</style>

      <div className="apply-page-head">
        <button onClick={() => navigate(-1)} aria-label="Back"><FaArrowLeft /></button>
        <div className="apply-page-head-main"><h1>Apply for <span>{displayJob.title}</span></h1><p><FaBriefcase /> {displayJob.category || "IT Development"} <i>•</i> {displayJob.type || "Internship, Full-time"} <i>•</i> <FaMapMarkerAlt /> {displayJob.location || "Pune"}</p></div>
        <span className="apply-job-id">Job ID: <b>{id ? String(id).toUpperCase() : "TN-16"}</b></span>
      </div>

      <div className="apply-progress-wrap">
        <div className="apply-progress-top"><span>Step {step} of 7 — {steps[step - 1].label}</span><span>{progress}% Complete</span></div>
        <div className="apply-progress-bar"><div style={{ width: `${progress}%` }} /></div>
        <div className="apply-stepper">{steps.map((s) => (
          <button key={s.n} type="button" className={`apply-step ${step === s.n ? "active" : ""} ${step > s.n ? "done" : ""}`} onClick={() => s.n < step && setStep(s.n)}>
            <span>{step > s.n ? <FaCheck /> : s.icon}</span><label>{s.label}</label>{s.n < 7 && <em />}
          </button>
        ))}</div>
      </div>

      {error && <div className="apply-error"><FaExclamationCircle /> {error}</div>}

      <div className="apply-page-body">
        <div className="apply-page-main">
          {step === 1 && <div className="apply-card">
            <div className="apply-card-head"><div><h2>Personal Information</h2><p>Basic details so we know who you are and how to reach you.</p></div><span className="apply-step-badge">STEP 1 / 7</span></div>

            {/* ✅ PERSONAL INFO - STARTING ADD - ITE ADD KELAY */}
            <div className="personal-info-start">
              <span className="pi-icon"><FaUser /></span>
              <div>
                <h3>Let's start with Personal Information</h3>
             
              </div>
            </div>

            <p className="apply-sec">BASIC DETAILS</p>
            <div className="apply-grid-2">
              <div className="apply-field"><label>First Name * <span>- Only characters</span></label><input placeholder="Ex: Jane" value={form.firstName} onChange={e => setName("firstName", e.target.value)} autoComplete="given-name" /></div>
              <div className="apply-field"><label>Last Name * <span>- Only characters</span></label><input placeholder="Ex: Doe" value={form.lastName} onChange={e => setName("lastName", e.target.value)} autoComplete="family-name" /></div>
            </div>
            <div className="apply-grid-2">
              <div className="apply-field"><label>Email Address *</label><input type="email" placeholder="jane@gmail.com" value={form.email} onChange={e => set("email", e.target.value.trimStart())} autoComplete="email" /></div>
              <div className="apply-field"><label>Mobile Number * <span>- 10 digits only</span></label><input type="tel" inputMode="numeric" placeholder="98765 43210" value={form.mobile} onChange={e => handleMobileChange(e.target.value)} maxLength={10} autoComplete="tel" /><small className="apply-count">{form.mobile.length}/10 digits</small></div>
            </div>

            <div className="apply-field whatsapp-field">
              <div className="whatsapp-top"><label>WhatsApp Number <span>(Optional)</span></label><label className="apply-check"><input type="checkbox" checked={form.sameAsMobile} onChange={e => handleSameAsMobile(e.target.checked)} /> Same as Mobile</label></div>
              <input type="tel" inputMode="numeric" placeholder="876543210" value={form.whatsapp} onChange={e => setPhone("whatsapp", e.target.value)} maxLength={10} disabled={form.sameAsMobile} />
              {form.whatsapp && <small className="apply-count">{form.whatsapp.length}/10 digits</small>}
            </div>

            <div className="apply-grid-2">
              <div className="apply-field"><label>Gender *</label><select value={form.gender} onChange={e => set("gender", e.target.value)}><option value="">Select Gender</option><option>Male</option><option>Female</option><option>Other</option></select></div>
              <div className="apply-field"><label>Date of Birth *</label><input type="date" value={form.dob} onChange={e => set("dob", e.target.value)} /></div>
            </div>
            <div className="apply-field"><label>Country *</label><select value={form.country} onChange={e => set("country", e.target.value)}><option>India</option><option>USA</option><option>UK</option><option>Other</option></select></div>
            <p className="apply-sec">CURRENT LOCATION</p>
            <div className="apply-grid-2">
              <div className="apply-field"><label>State * <span>- Only characters</span></label><input placeholder="Ex: Maharashtra" value={form.state} onChange={e => setName("state", e.target.value)} /></div>
              <div className="apply-field"><label>City * <span>- Only characters</span></label><input placeholder="Ex: Pune" value={form.city} onChange={e => setName("city", e.target.value)} /></div>
            </div>
            <div className="apply-field"><label>Current Address <span>(Optional - Number + Characters allowed)</span></label><textarea placeholder="Ex: Flat 101, MG Road, Pune" value={form.address} onChange={e => set("address", addressClean(e.target.value))} /></div>
            <p className="apply-sec">PROFILES & PORTFOLIOS (OPTIONAL)</p>
            <div className="apply-grid-2">
              <div className="apply-field"><label>LinkedIn Profile Link <span>- Start with https://</span></label><input type="url" placeholder="https://linkedin.com/in/username" value={form.linkedin} onChange={e => set("linkedin", e.target.value.trimStart())} /></div>
              <div className="apply-field"><label>Portfolio Link <span>- Start with https://</span></label><input type="url" placeholder="https://myportfolio.com" value={form.portfolio} onChange={e => set("portfolio", e.target.value.trimStart())} /></div>
            </div>
          </div>}

          {step === 2 && <div className="apply-card"><div className="apply-card-head"><div><h2>Candidate Type</h2><p>Select the correct type so we show you the right questions.</p></div><span className="apply-step-badge">STEP 2 / 7</span></div><div className="apply-radio-grid">{[["Fresher", "Just completed studies, looking for first job"], ["Experienced", "1+ year of work experience"], ["Student / Intern", "Currently studying, looking for internship"], ["Working Professional", "Currently working, looking for change"]].map(([t, d]) => <label key={t} className={form.candidateType === t ? "active" : ""}><input type="radio" checked={form.candidateType === t} onChange={() => set("candidateType", t)} /><span className="apply-radio-dot" /><div><b>{t}</b><span>{d}</span></div>{form.candidateType === t && <FaCheck className="apply-radio-check" />}</label>)}</div></div>}

          {step === 3 && <div className="apply-card"><div className="apply-card-head"><div><h2>Education</h2><p>Your highest qualification and college details.</p></div><span className="apply-step-badge">STEP 3 / 7</span></div><div className="apply-grid-2"><div className="apply-field"><label>Highest Education *</label><select value={form.education} onChange={e => set("education", e.target.value)}><option value="">Select Education</option><option>B.E / B.Tech</option><option>BCA / MCA</option><option>B.Sc / M.Sc</option><option>Diploma</option><option>ITI</option><option>12th Pass</option><option>Other</option></select></div><div className="apply-field"><label>Passing Year *</label><select value={form.year} onChange={e => set("year", e.target.value)}><option value="">Select Year</option><option>2027</option><option>2026</option><option>2025</option><option>2024</option><option>2023</option><option>2022</option></select></div></div>{form.education === "Other" && <div className="apply-field"><label>Type Your Education * <span>- Only characters, no numbers</span></label><input placeholder="Ex: BA, B.Com, BBA, MBA" value={form.otherEducation} onChange={e => setEdu("otherEducation", e.target.value)} /></div>}<div className="apply-field"><label>College / University * <span>- Select from list</span></label><select value={form.college} onChange={e => set("college", e.target.value)}><option value="">Select College / University</option><option>SPPU - Savitribai Phule Pune University</option><option>Mumbai University</option><option>Shivaji University</option><option>BAMU - Dr. Babasaheb Ambedkar Marathwada University</option><option>Solapur University</option><option>Other</option></select></div>{form.college === "Other" && <div className="apply-field"><label>Type Your College / University * <span>- Only characters, no numbers</span></label><input placeholder="Ex: Fergusson College Pune" value={form.otherCollege} onChange={e => setEdu("otherCollege", e.target.value)} /></div>}</div>}

          {step === 4 && <div className="apply-card"><div className="apply-card-head"><div><h2>Skills</h2><p>Tell us what you are good at — be honest, we check in interview.</p></div><span className="apply-step-badge">STEP 4 / 7</span></div><div className="apply-field"><label>Your Skills * <span>(comma separated)</span></label><input placeholder="Ex: React Native, JavaScript, Firebase" value={form.skills} onChange={e => set("skills", e.target.value)} /></div><p className="apply-hint">Tap to add:</p><div className="apply-tags">{["React Native", "React", "JavaScript", "Firebase", "Node.js", "UI / UX", "Flutter", "Python"].map(s => <button key={s} type="button" className={form.skills.includes(s) ? "selected" : ""} onClick={() => set("skills", form.skills.includes(s) ? form.skills : form.skills ? form.skills + ", " + s : s)}>{s} +</button>)}</div><div className="apply-field"><label>Experience *</label><select value={form.experience} onChange={e => set("experience", e.target.value)}><option value="">Select Experience</option><option>Fresher</option><option>0 - 1 Year</option><option>1 - 2 Years</option><option>2+ Years</option></select></div></div>}

          {step === 5 && <div className="apply-card"><div className="apply-card-head"><div><h2>Availability</h2><p>When can you join TechNova?</p></div><span className="apply-step-badge">STEP 5 / 7</span></div><div className="apply-radio-grid">{["Immediately", "In 15 Days", "In 30 Days", "In 2 Months"].map(t => <label key={t} className={form.availability === t ? "active" : ""}><input type="radio" checked={form.availability === t} onChange={() => set("availability", t)} /><span className="apply-radio-dot" /><div><b>{t}</b></div>{form.availability === t && <FaCheck className="apply-radio-check" />}</label>)}</div><div className="apply-field"><label>Notice Period / Note <span>(Optional)</span></label><input placeholder="Ex: Currently in college, available after exams" value={form.notice} onChange={e => set("notice", e.target.value)} /></div></div>}

          {step === 6 && <div className="apply-card"><div className="apply-card-head"><div><h2>Documents</h2><p>Upload your resume in PDF format, file size under 5MB.</p></div><span className="apply-step-badge">STEP 6 / 7</span></div><label className="apply-upload"><input type="file" accept=".pdf" onChange={e => { const f = e.target.files[0]; if (!f) return; if (f.type !== "application/pdf" && !f.name.toLowerCase().endsWith(".pdf")) { setError("Only PDF file is allowed."); return; } if (f.size > 5 * 1024 * 1024) { setError("Resume must be under 5MB."); return; } set("resume", f.name); setResumeFile(f); }} /><div className="apply-upload-icon"><FaCloudUploadAlt /></div><div className="apply-upload-text"><b>{form.resume || "Upload Resume *"}</b><span>PDF only • Max 5MB • Click to browse</span></div><span className="apply-upload-btn">Choose File</span></label>{form.resume && <p className="apply-file-ok"><FaCheck /> {form.resume} selected</p>}<div className="apply-field"><label>Cover Letter <span>(Optional)</span></label><textarea placeholder="Why do you want to join TechNova? 2-3 lines are enough." value={form.coverLetter} onChange={e => set("coverLetter", e.target.value)} /></div></div>}

          {step === 7 && <div className="apply-card"><div className="apply-card-head"><div><h2>Review & Submit</h2><p>Please check your details before submitting. You can go back to edit.</p></div><span className="apply-step-badge">STEP 7 / 7</span></div><div className="apply-review"><div><span>Full Name</span><b>{form.firstName} {form.lastName}</b></div><div><span>Email</span><b>{form.email}</b></div><div><span>Mobile / WhatsApp</span><b>{form.mobile} {form.whatsapp ? `/ ${form.whatsapp}` : "(WhatsApp same / empty)"}</b></div><div><span>Gender / DOB</span><b>{form.gender} • {form.dob}</b></div><div><span>Location</span><b>{form.city}, {form.state}, {form.country}</b></div><div><span>Address</span><b>{form.address || "—"}</b></div><div><span>LinkedIn / Portfolio</span><b>{form.linkedin || "—"} {form.portfolio ? ` / ${form.portfolio}` : ""}</b></div><div><span>Candidate Type</span><b>{form.candidateType}</b></div><div><span>Education</span><b>{finalEducation} — {finalCollege} ({form.year})</b></div><div><span>Skills</span><b>{form.skills}</b></div><div><span>Experience</span><b>{form.experience || "—"}</b></div><div><span>Availability</span><b>{form.availability}</b></div><div><span>Resume</span><b>{form.resume || "Not uploaded"}</b></div></div><label className="apply-agree"><input type="checkbox" defaultChecked /> I confirm all details are correct and I agree to be contacted by TechNova.</label></div>}

          <div className="apply-footer"><button type="button" className="apply-back" onClick={prev} disabled={step === 1}><FaArrowLeft /> Back</button><span className="apply-footer-hint">Step {step} of 7</span><button type="button" className="apply-continue" onClick={next} disabled={sending}>{step === 7 ? (sending ? <>Submitting... <FaCheck /></> : <>Submit Application <FaCheck /></>) : <>Continue <FaArrowRight /></>}</button></div>
        </div>

        <aside className="apply-sidebar">
          <div className="apply-summary"><h3>Job Summary</h3><div><span>Position</span><b>{displayJob.title}</b></div><div><span>Department</span><b>{displayJob.category || "IT Development"}</b></div><div><span>Job Type</span><b>{displayJob.type || "Internship, Full-time"}</b></div><div><span>Location</span><b><FaMapMarkerAlt /> {displayJob.location || "Pune"}</b></div><div><span>Salary Range</span><b className="green">{displayJob.salary || "Based on Experience"}</b></div><div className="apply-summary-note">Your application is private. Only TechNova HR team can see it.</div></div>
          <div className="apply-tips"><h3>Application Tips</h3><div className="tip-item"><span className="tip-num">1</span><p>Keep your resume in <strong>PDF format</strong> under 5MB, with your latest project on top.</p></div><div className="tip-item"><span className="tip-num">2</span><p>Select the correct <strong>Candidate Type</strong> so we filter questions tailored to you.</p></div><div className="tip-item"><span className="tip-num">3</span><p>Fill all <strong>required fields</strong> to move to the next step.</p></div></div>
          <div className="apply-help"><b>Need help?</b><span>careers@technova.com</span><p>We reply within 24 working hours.</p></div>
        </aside>
      </div>
    </div>
  );
}
export default JobApply;