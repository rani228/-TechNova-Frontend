import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getJobByIdOrSlug, makeSlug, getJobCode } from "../api/job";
import { FaMapMarkerAlt, FaBriefcase, FaWallet, FaCalendarAlt, FaArrowRight, FaArrowLeft, FaCheck, FaUsers, FaClock, FaBuilding, FaTasks, FaUserCheck, FaGift, FaClipboardList, FaEnvelope, FaPhoneAlt, FaPaperPlane, FaLaptopCode, FaRocket, FaHandshake } from "react-icons/fa";

function Job() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [job, setJob] = useState(location.state?.job || null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (job) return;
    if (!id) return;
    getJobByIdOrSlug(id).then((data) => { if (data) setJob(data); }).catch(() => {});
  }, [id]);

  const formatDate = (d) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  if (!job) return <p className="careers-loading">Loading...</p>;

  const getSlug = (j) => {
    if (!j) return "job";
    if (typeof j.slug === "string" && j.slug) return j.slug;
    if (j.slug?.current) return j.slug.current;
    return makeSlug(j.title);
  };

  const slug = getSlug(job);
  const jobCode = job.jobCode || getJobCode(job.title);
  const goApply = () => navigate("/careers/job/" + slug + "/apply", { state: { job: { ...job, slug, jobCode } } });

  return (
    <div className="job-detail-page">
      <style>{`
        .job-detail-page .job-detail-header{
          display:flex !important; flex-direction:column !important; align-items:center !important;
          justify-content:center !important; text-align:center !important; width:100% !important;
        }
        .job-detail-page .job-detail-header-left{
          display:flex !important; flex-direction:column !important; align-items:center !important;
          justify-content:center !important; text-align:center !important; width:100% !important;
          max-width:100% !important; margin:0 auto !important; padding:0 !important;
        }
        .job-detail-page .job-detail-cat,
        .job-detail-page .job-detail-header-left h1,
        .job-detail-page .job-detail-tagline{
          display:block !important; width:100% !important; max-width:100% !important;
          text-align:center !important; margin-left:auto !important; margin-right:auto !important;
        }
        .job-detail-page .job-detail-cat{
          display:flex !important; justify-content:center !important; align-items:center !important; margin-bottom:10px !important;
        }
        .job-detail-page .job-detail-header-left h1{ margin-bottom:12px !important; }
        .job-detail-page .job-detail-badges{
          justify-content:center !important; align-items:center !important; margin-left:auto !important; margin-right:auto !important;
        }
        #root .job-detail-page .job-detail-badges {
          border:0 !important;
        }
        #root .job-detail-page .job-detail-badges span {
          border:0 !important; outline:0 !important; box-shadow:none !important;
        }
        #root .job-detail-page .job-detail-main > .job-detail-block,
        #root .job-detail-page .job-detail-main > .job-detail-two-grid > .job-detail-block {
          border:1px solid #dbe3eb !important;
          border-radius:18px !important;
          box-sizing:border-box !important;
        }
        #root .job-detail-page > .job-detail-hiring-full {
          border:1px solid #dbe3eb !important;
          border-radius:18px !important;
          box-sizing:border-box !important;
        }

        /* ===== BODY - FAKT MAIN ===== */
        .job-detail-page .job-detail-body{
          display:block !important; height:auto !important; max-height:none !important;
          overflow:visible !important; margin-bottom:20px !important;
        }
        .job-detail-page .job-detail-main{
          width:100% !important; height:auto !important; overflow:visible !important;
        }

        /* ===== 01 BLOCK - 02 SARKHA SAME STRUCTURE ===== */
        .job-detail-apply-block {
          margin-bottom:20px !important; border:0 !important; border-bottom:0 !important;
        }
        .job-detail-apply-block .job-detail-label,
        .job-detail-apply-block .job-detail-label svg { color:#2563eb !important; }
        #root .job-detail-page .job-detail-main > .job-detail-block:nth-child(1) .job-detail-label,
        #root .job-detail-page .job-detail-main > .job-detail-block:nth-child(1) .job-detail-label svg,
        #root .job-detail-page .job-detail-main > .job-detail-block:nth-child(2) .job-detail-label,
        #root .job-detail-page .job-detail-main > .job-detail-block:nth-child(2) .job-detail-label svg {
          color:#2563eb !important;
        }
        .job-detail-apply-block > div { width:100% !important; }
        .job-detail-apply-block .job-top-info {
          display:flex !important; align-items:center !important; gap:28px !important;
          background:#fff !important; border-radius:12px !important; padding:14px 18px !important;
          margin:16px 0 14px !important; border:1px solid #e2e8f0 !important;
          box-shadow:0 2px 10px rgba(0,0,0,0.06) !important; flex-wrap:wrap !important;
        }
        .job-detail-apply-block .job-top-item {
          display:flex !important; align-items:center !important; gap:8px !important;
          min-width:0 !important; padding:10px !important; border:1px solid #dbe3eb !important;
          border-radius:10px !important; background:#f8fafc !important;
          font-size:14px !important; color:#475569 !important;
        }
        .job-detail-apply-block .job-top-item svg {
          background:#eff6ff !important; color:#2563eb !important; padding:7px !important;
          border-radius:8px !important; width:28px !important; height:28px !important;
        }
        .job-detail-apply-block .job-detail-apply {
          width:100% !important; background:#007bff !important; color:#fff !important; border:none !important;
          padding:14px !important; border-radius:999px !important; font-size:15px !important; font-weight:700 !important;
          display:flex !important; align-items:center !important; justify-content:center !important; gap:8px !important; cursor:pointer !important;
        }

        /* ===== OVERVIEW - BODY BAHER - FULL WIDTH ===== */
        .job-detail-page .job-overview-full{
          width:100% !important; height:auto !important; min-height:0 !important; max-height:none !important;
          overflow:visible !important; display:block !important; background:#ffffff !important;
          border:1px solid #e5e7eb !important; border-radius:16px !important;
          padding:18px 20px 20px 20px !important; margin:0 0 20px 0 !important; box-sizing:border-box !important;
        }
        .job-detail-page .job-overview-full h4{
          margin:0 0 8px 0 !important; padding-bottom:10px !important;
          display:flex !important; align-items:center !important; gap:8px !important;
          font-size:16px !important; font-weight:700 !important; color:#111827 !important;
          border-bottom:1px solid #e5e7eb !important;
        }
        .job-detail-page .job-overview-full .ov-row{
          display:flex !important; justify-content:space-between !important; align-items:center !important;
          gap:12px !important; padding:11px 0 !important; min-height:40px !important; height:auto !important;
          overflow:visible !important; border-bottom:1px solid #f1f5f9 !important; box-sizing:border-box !important;
        }
        .job-detail-page .job-overview-full .ov-row span{
          color:#64748b !important; font-size:14px !important; flex-shrink:0 !important;
        }
        .job-detail-page .job-overview-full .ov-row b{
          text-align:right !important; font-size:14px !important; color:#111827 !important; font-weight:600 !important;
        }
        .job-detail-page .job-overview-full .ov-row.last{
          border-bottom:none !important; padding-bottom:0 !important;
        }

        /* ===== HIRING ===== */
        .job-detail-page .job-detail-hiring-full{
          position:relative !important; z-index:1 !important; clear:both !important;
          margin:0 0 20px 0 !important; height:auto !important; overflow:visible !important;
        }

        /* ===== BOTTOM CTA - INNER BLACK REMOVE ===== */
        .job-detail-page .job-detail-bottom-cta{
          background:#ffffff !important; background-color:#ffffff !important; background-image:none !important;
          border:1px solid #dbe3eb !important; border-radius:16px !important; padding:36px 28px !important; overflow:hidden !important;
          box-shadow:none !important; outline:none !important;
        }
        .job-detail-page .job-detail-bottom-cta::before,
        .job-detail-page .job-detail-bottom-cta::after{ display:none !important; background:none !important; content:none !important; }
        .job-detail-page .job-detail-bottom-cta > div{
          background:#ffffff !important; background-color:#ffffff !important; background-image:none !important;
          border:none !important; box-shadow:none !important;
        }
        .job-detail-page .job-detail-bottom-cta h2,
        .job-detail-page .job-detail-bottom-cta h2 span,
        .job-detail-page .job-detail-bottom-cta p{ color:#111827 !important; background:transparent !important; }

        /* ===== 1024px RESPONSIVE - PURN PATI ===== */
        @media (max-width: 1024px) {
          .job-detail-page { padding:20px 20px 30px !important; overflow-x:hidden !important; }
          .job-detail-topbar { flex-wrap:wrap !important; gap:10px !important; font-size:12px !important; }
          .job-detail-topbar span { font-size:11px !important; letter-spacing:0.5px !important; }
          .job-detail-page .job-detail-header { flex-direction:column !important; gap:20px !important; padding:24px 20px !important; text-align:center !important; }
          .job-detail-page .job-detail-header-left h1 { font-size:32px !important; line-height:1.15 !important; }
          .job-detail-page .job-detail-tagline { font-size:15px !important; line-height:1.6 !important; max-width:640px !important; }
          .job-detail-page .job-detail-badges { justify-content:center !important; flex-wrap:wrap !important; gap:8px !important; }
          .job-detail-page .job-detail-badges span { font-size:13px !important; padding:7px 12px !important; }
          .job-detail-page .job-detail-body, .job-detail-page .job-detail-main { width:100% !important; }
          .job-detail-page .job-detail-block { padding:22px 20px !important; gap:14px !important; }
          .job-detail-page .job-detail-block h2 { font-size:24px !important; line-height:1.25 !important; }
          .job-detail-page .job-detail-two-col { grid-template-columns:1fr 1fr !important; gap:16px !important; }
          .job-detail-page .job-detail-two-grid { grid-template-columns:1fr !important; gap:18px !important; }
          .job-detail-page .job-detail-list li, .job-detail-page .job-detail-check li { font-size:14.5px !important; line-height:1.6 !important; }
          .job-detail-page .job-overview-full { padding:18px 20px !important; }
          .job-detail-page .job-detail-hiring-full { padding:22px 20px !important; }
          .job-detail-page .job-detail-steps { display:grid !important; grid-template-columns:1fr 1fr !important; gap:16px !important; }
          .job-detail-page .job-detail-steps > div { padding:18px 16px !important; }
          .job-detail-page .job-detail-bottom-cta { padding:28px 22px !important; text-align:center !important; }
          .job-detail-page .job-detail-bottom-cta h2 { font-size:30px !important; line-height:1.15 !important; }
          .job-detail-page .job-detail-bottom-cta p { font-size:15px !important; max-width:520px !important; margin:10px auto 0 !important; }
          .job-detail-apply-block .job-top-info { gap:16px !important; }
        }

        /* ===== 360px ===== */
        @media (max-width: 360px) {
          .job-detail-badges span{ border:none !important; outline:none !important; box-shadow:none !important; background:#f1f5f9 !important; }
          .job-detail-tagline{ border-bottom:none !important; padding-bottom:0 !important; }
          .job-detail-topbar{ border-bottom:none !important; }
          .job-detail-help{
            border:2px solid #111827 !important; outline:1px solid #111827 !important; outline-offset:-1px !important;
            border-radius:16px !important; background:#ffffff !important; box-shadow:none !important; padding:16px 14px !important;
            text-align:center !important; display:flex !important; flex-direction:column !important; align-items:center !important; gap:6px !important;
          }
          .job-detail-bottom-cta{ background:#ffffff !important; border:2px solid #111827 !important; margin:0 12px !important; width:calc(100% - 24px) !important; }
          .job-detail-apply-block .job-top-info { gap:10px !important; padding:12px !important; }
          .job-detail-apply-block .job-top-item { font-size:13px !important; }
          .job-detail-page .job-detail-steps { grid-template-columns:1fr !important; }
          .job-detail-page .job-detail-two-col { grid-template-columns:1fr !important; }
        }

        @media (max-width: 480px) {
          #root .job-detail-page {
            padding:16px 16px 28px !important;
          }
          #root .job-detail-page .job-detail-header {
            width:100% !important;
            max-width:100% !important;
            margin-left:auto !important;
            margin-right:auto !important;
            padding:20px 12px !important;
          }
          #root .job-detail-page .job-detail-tagline {
            max-width:100% !important;
            margin-left:auto !important;
            margin-right:auto !important;
            padding:0 4px !important;
            font-size:14px !important;
            line-height:1.55 !important;
          }
          #root .job-detail-page .job-detail-badges {
            display:grid !important;
            grid-template-columns:repeat(2, minmax(0, 1fr)) !important;
            gap:8px !important;
            width:100% !important;
            max-width:100% !important;
            margin-left:auto !important;
            margin-right:auto !important;
          }
          #root .job-detail-page .job-detail-badges span {
            display:flex !important;
            align-items:center !important;
            justify-content:flex-start !important;
            width:auto !important;
            min-width:0 !important;
            max-width:100% !important;
            min-height:38px !important;
            padding:8px 10px !important;
            border:0 !important;
            border-radius:999px !important;
            background:#f1f5f9 !important;
            white-space:normal !important;
            overflow-wrap:anywhere !important;
            box-sizing:border-box !important;
          }
          #root .job-detail-page .job-detail-badges span:last-child {
            grid-column:1 / -1 !important;
          }
          #root .job-detail-page .job-detail-badges span svg {
            flex:0 0 auto !important;
          }
          #root .job-detail-page .job-detail-apply-block .job-top-info {
            display:grid !important;
            grid-template-columns:minmax(0, 1fr) !important;
            gap:8px !important;
            padding:12px !important;
          }
          #root .job-detail-page .job-detail-apply-block .job-top-item {
            width:100% !important;
            min-width:0 !important;
            flex:none !important;
            align-items:center !important;
            white-space:normal !important;
            overflow-wrap:anywhere !important;
          }
          #root .job-detail-page .job-detail-apply-block .job-top-item span {
            min-width:0 !important;
            white-space:normal !important;
            overflow-wrap:anywhere !important;
          }
          #root .job-detail-page .job-detail-bottom-cta {
            padding:24px 18px !important;
          }
        }
      `}</style>

      <div className="job-detail-topbar">
        <button type="button" onClick={() => navigate("/careers")}><FaArrowLeft /> All Opportunities</button>
        <span>CAREERS / OPEN  :  POSITION / {jobCode}</span>
      </div>

      <header className="job-detail-header">
        <div className="job-detail-header-left">
          <p className="job-detail-cat"><FaBuilding /> {job.category || job.department || "TECHNOVA • CAREERS"}</p>
          <h1>{job.title}</h1>
          <p className="job-detail-tagline">At TechNova, you won't just fill a role — you'll own real work, ship real products, and grow with a team that values clarity, ownership, and craft.</p>
          <div className="job-detail-badges">
            <span><FaBriefcase /> {job.type || "Full Time"}</span>
            <span><FaMapMarkerAlt /> {job.location || "Pune, Maharashtra"}</span>
            <span><FaWallet /> {job.salary || "Competitive • As per skills"}</span>
            <span><FaClock /> {job.experience || job.level || "Fresher to 2+ Years"}</span>
            <span><FaCalendarAlt /> Apply Before {job.deadline ? formatDate(job.deadline) : "30 Nov 2026"}</span>
          </div>
        </div>
      </header>

      {/* ===== 01 - 02 SARKHA SAME STRUCTURE ===== */}
      <div className="job-detail-block job-detail-apply-block">
        <span>01</span>
        <div>
          <p className="job-detail-label"><FaUsers /> APPLY FOR THIS JOB</p>
          <h2>Ready to join TechNova?</h2>
          <div className="job-top-info">
            <div className="job-top-item"><FaUsers /> <span>{job.vacancy || "2"} Open : <b>Positions</b></span></div>
            <div className="job-top-item"><FaCalendarAlt /> <span>Posted : <b>{job.createdAt ? formatDate(job.createdAt) : "24 Nov 2026"}</b></span></div>
            <div className="job-top-item"><span>Job ID : <b>{jobCode}</b></span></div>
          </div>
          <button type="button" onClick={goApply} className="job-detail-apply">Apply for this role <FaArrowRight /></button>
        </div>
      </div>

      {/* ===== BODY - FAKT MAIN ===== */}
      <div className="job-detail-body">
        <div className="job-detail-main">
          <div className="job-detail-block">
            <span>02</span>
            <div>
              <p className="job-detail-label"><FaBuilding /> ABOUT TECHNOVA</p>
              <h2>Why work with us?</h2>
              <div className="job-detail-two-col">
                <p>TechNova is a fast-growing IT company based in Pune, building websites, mobile apps, and digital products for startups and growing businesses across India. We are a small, focused team — so your work directly reaches real users.</p>
                <p>We don't believe in dummy tasks or long hierarchies. You will work directly with developers, designers, and founders, get honest feedback, and see your work go live within weeks, not months.</p>
              </div>
            </div>
          </div>

          <div className="job-detail-block">
            <span>03</span>
            <div>
              <p className="job-detail-label"><FaTasks /> THE ROLE</p>
              <h2>What you will do as a {job.title}</h2>
              <ul className="job-detail-list">
                {(job.responsibilities || [
                  "Own and deliver day-to-day tasks for live " + job.title + " projects — from planning to final delivery",
                  "Work closely with design, development, and client teams to understand requirements clearly",
                  "Write clean, structured, and maintainable work that meets TechNova quality standards",
                  "Test your own work, fix issues proactively, and ensure a smooth user experience",
                  "Suggest improvements in process, design, and performance — your ideas are welcome here",
                  "Manage deadlines, communicate progress clearly, and take full ownership of your work"
                ]).map((r, i) => <li key={i}><FaCheck /> {r}</li>)}
              </ul>
              <p className="job-detail-note">Your exact day-to-day work will be explained in detail during the interview, based on your skills and current live projects.</p>
            </div>
          </div>

          <div className="job-detail-two-grid">
            <div className="job-detail-block">
              <span>04</span>
              <div>
                <p className="job-detail-label"><FaUserCheck /> WHO WE ARE LOOKING FOR</p>
                <h2>Requirements</h2>
                <ul className="job-detail-list small">
                  {(job.requirements || [
                    "Strong fundamentals relevant to " + job.title + " — concepts should be clear, not just copied",
                    "A portfolio, GitHub, live project, or internship work to show what you have built",
                    "Good communication — you can explain your work in simple words",
                    "Willingness to learn new tools, take feedback, and improve quickly",
                    "Ability to work independently and also as a part of a team",
                    "Attention to detail, consistency, and a sense of ownership"
                  ]).map((r, i) => <li key={i}><FaCheck /> {r}</li>)}
                </ul>
              </div>
            </div>
            <div className="job-detail-block">
              <span>05</span>
              <div>
                <p className="job-detail-label"><FaGift /> WHAT YOU GET</p>
                <h2>What you'll gain</h2>
                <ul className="job-detail-check">
                  <li><FaLaptopCode /> Live client projects, not dummy practice tasks</li>
                  <li><FaUsers /> 1-on-1 mentorship from experienced developers & designers</li>
                  <li><FaRocket /> Clear growth path — Intern to Junior to Lead</li>
                  <li><FaHandshake /> Flexible work culture and supportive team</li>
                  <li><FaWallet /> Performance-based growth & salary revision</li>
                  <li><FaClipboardList /> Certificate + Recommendation on successful completion</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ===== HIRING - OVERVIEW KHALI ===== */}
      <div className="job-detail-block job-detail-hiring-full">
        <span>06</span>
        <div>
          <p className="job-detail-label"><FaClipboardList /> HIRING PROCESS</p>
          <h2>How we hire — Simple & Fast</h2>
          <div className="job-detail-steps">
            <div><b><FaPaperPlane /></b><h4>Apply</h4><p>Fill the form below with your details & portfolio link.</p></div>
            <div><b><FaPhoneAlt /></b><h4>Screening Call</h4><p>Short 10-15 min call with our team to know you better.</p></div>
            <div><b><FaLaptopCode /></b><h4>Skill Round</h4><p>Practical task / discussion based on real work, not theory.</p></div>
            <div><b><FaHandshake /></b><h4>Offer</h4><p>If selected, you get your offer within 2-3 working days.</p></div>
          </div>
        </div>
      </div>

      {/* ===== OVERVIEW - BODY BAHER - FULL WIDTH ===== */}
      <div className="job-overview-new job-overview-full">
        <h4><FaBriefcase /> Role overview</h4>
        <div className="ov-row"><span>Company</span><b>TechNova, Pune</b></div>
        <div className="ov-row"><span>Department</span><b>{job.category || job.department || "IT Development"}</b></div>
        <div className="ov-row"><span>Role</span><b>{job.title}</b></div>
        <div className="ov-row"><span>Type</span><b>{job.type || "Full Time"}</b></div>
        <div className="ov-row"><span>Location</span><b>{job.location || "Pune, Maharashtra"}</b></div>
        <div className="ov-row"><span>Experience</span><b>{job.experience || job.level || "Fresher to 2+ Years"}</b></div>
        <div className="ov-row"><span>Salary</span><b>{job.salary || "Competitive • As per skills"}</b></div>
        <div className="ov-row"><span>Vacancy</span><b>{job.vacancy || "2"} Positions</b></div>
        <div className="ov-row"><span>Job ID</span><b>{jobCode}</b></div>
        <div className="ov-row last"><span>Posted</span><b>{job.createdAt ? formatDate(job.createdAt) : "24 Nov 2026"}</b></div>
      </div>

      

      <section className="job-detail-bottom-cta">
        <div>
          <h2>Let's build something<br /><span>great together.</span></h2>
          <p>Your skills deserve real projects. Apply today and start your journey with TechNova.</p>
        </div>
      </section>
    </div>
  );
}

export default Job;