import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCareersPage } from "../api/Careers";
import { makeSlug } from "../api/job";
import "./Careers.css";
import { FaMapMarkerAlt, FaLightbulb, FaUsers, FaChartLine, FaArrowRight, FaHome, FaWallet, FaBookOpen, FaUmbrellaBeach, FaLaptopCode, FaFileAlt, FaPhoneAlt, FaUserTie, FaCheckCircle, FaSearch, FaPhone, FaCheck } from "react-icons/fa";

const FALLBACK = {
  bannerTitle: "Career.", bannerDesc: "Be part of a passionate team building the future of technology. Learn, grow, and make a real impact your next big opportunity starts here.",
  whyLabel: "— WHY TECHNOVA", whyHeading: "More than a workplace.", whyHeadingBlue: "A place to build.", whyRightText: "We bring together ambitious people, meaningful technology, and an environment where your work can actually make a difference.",
  whyCards: [
    { num: "I", title: "Think beyond the obvious.", desc: "We encourage curiosity, experimentation and ideas that challenge the expected.", tag: "Live Projects • Real Clients" },
    { num: "II", title: "Build together.", desc: "Great products are created when different perspectives work toward one shared goal.", tag: "Mentorship • Hands-On" },
    { num: "III", title: "Own your growth.", desc: "Take ownership, learn continuously and turn every challenge into your next opportunity.", tag: "Intern → Lead • No Ceiling" },
  ],
  oppLabel: "— OPPORTUNITIES", oppHeading: "Find your next role.",
  perksTitle: "Perks & Benefits", perksSub: "We take care of our team", perksDescription: "Build your career in a supportive workplace with the flexibility, learning resources, and thoughtful benefits you need to do your best work.", perks: ["Work From Home", "Competitive Salary", "Learning & Courses", "Paid Leaves", "Team Outings", "Latest Tools"],
  processTitle: "How Hiring Works", processSub: "From the first conversation to your first day, we keep the process simple, transparent and human.",
  processSteps: [{ step: "1", title: "Apply", desc: "Send your resume" }, { step: "2", title: "Screening", desc: "Short call with HR" }, { step: "3", title: "Interview", desc: "Skill + Culture round" }, { step: "4", title: "Offer", desc: "Welcome to TechNova!" }],
  lifeLabel: "— LIFE AT TECHNOVA", lifeTitle: "Our culture, our people, our energy.", lifeSub: "Learn, Build & Grow Together — this is what life at TechNova looks like.",
  cultureHeading: "We build people, not just products.", cultureDesc: "At TechNova, culture is not a poster on the wall. It's how we work every day — openly, honestly, and together. No politics, no fear to ask questions, no boss culture. Just a team that helps each other grow.",
  cultureCards: [
    { num: "01", title: "Open & Honest", desc: "Ask anything. Share any idea. Juniors talk directly with founders. Every voice matters here." },
    { num: "02", title: "Learn Every Day", desc: "Weekly learning sessions, code reviews, and mentorship. You will learn faster here than anywhere else." },
    { num: "03", title: "Work + Fun Balance", desc: "Serious work, but fun team. Team outings, celebrations, chai breaks, and birthday surprises." },
    { num: "04", title: "Ownership, Not Orders", desc: "You own your work from day one. No micromanagement. Your idea can become a live feature." },
  ],
  cultureStats: [{ value: "50+", label: "Projects Shipped" }, { value: "15+", label: "Team Members" }, { value: "100%", label: "Learning Focus" }, { value: "4.9 / 5", label: "Team Happiness" }],
  cultureQuote: "At TechNova, I came as an Intern and grew as a Developer. Here, everyone teaches you, everyone supports you.", cultureQuoteBy: "— TechNova Team Member",
  ctaTitle: "Don't See Your Role?", ctaDesc: "We are always looking for talented people. Send us your resume!",
};

const FALLBACK_JOBS = [
  { _id: "fallback-1", slug: "frontend-developer", title: "Frontend Developer", category: "IT DEVELOPMENT", location: "Pune", type: "FULL TIME", level: "Entry Level", createdAt: new Date().toISOString(), description: "Join TechNova as a Frontend Developer. Work on live projects, learn from experts and grow your career with a fast-growing IT team." },
  { _id: "fallback-2", slug: "backend-developer", title: "Backend Developer", category: "IT DEVELOPMENT", location: "Pune", type: "FULL TIME", level: "Entry Level", createdAt: new Date().toISOString(), description: "Join TechNova as a Backend Developer. Work on live client projects, build real APIs and grow with mentorship from senior developers." },
  { _id: "fallback-3", slug: "software-developer", title: "Software Developer", category: "DESIGN", location: "Pune", type: "FULL TIME", level: "Entry Level", createdAt: new Date().toISOString(), description: "Join TechNova as a UI/UX Designer. Design real websites and apps for real clients, learn design systems and grow your career." },
];

function Careers() {
  const [page, setPage] = useState(FALLBACK);
  const [jobs, setJobs] = useState(FALLBACK_JOBS);
  const navigate = useNavigate();
  const whyIcons = [FaLightbulb, FaUsers, FaChartLine];
  const perkIcons = [FaHome, FaWallet, FaBookOpen, FaUmbrellaBeach, FaUsers, FaLaptopCode];
  const processIcons = [FaSearch, FaPhone, FaUsers, FaCheck];

  useEffect(() => {
    getCareersPage().then((data) => {
      if (!data) return;
      setPage({ ...FALLBACK, ...data, whyCards: data.whyCards?.length ? data.whyCards.filter(Boolean) : FALLBACK.whyCards, perks: data.perks?.length ? data.perks.filter(Boolean) : FALLBACK.perks, processSteps: data.processSteps?.length ? data.processSteps.filter(Boolean) : FALLBACK.processSteps, cultureCards: data.cultureCards?.length ? data.cultureCards.filter(Boolean) : FALLBACK.cultureCards, cultureStats: data.cultureStats?.length ? data.cultureStats.filter(Boolean) : FALLBACK.cultureStats });
      if (data.jobs && data.jobs.length > 0) {
        const cleanJobs = data.jobs.filter(Boolean);
        if (cleanJobs.length > 0) setJobs(cleanJobs);
      }
    }).catch(() => {});
  }, []);

  const scrollToJobs = () => { const el = document.querySelector(".opportunity-list"); if (el) el.scrollIntoView({ behavior: "smooth" }); };
  const openJob = (job) => {
    if (!job) return;
    const baseSlug = (typeof job.slug === "string" ? job.slug : job.slug?.current) || makeSlug(job.title);
    const slug = baseSlug && !baseSlug.endsWith("-real-estate-job-description")
      ? `${baseSlug}-real-estate-job-description`
      : baseSlug;
    const jobPath = slug || job._id;
    if (!jobPath) return;
    navigate("/careers/job/" + jobPath, { state: { job: { ...job, slug: slug || undefined } } });
  };
  const getPostedDate = (job) => { if (!job?.createdAt) return "Recently"; return new Date(job.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }); };
  const getJobDesc = (job) => { if (job?.description) return job.description.slice(0, 190) + "..."; return "Join TechNova as a " + (job?.title || "Developer") + ". Work on live projects, learn from experts and grow your career."; };
  const getBannerFirst = () => { return ((page.bannerTitle || "Career").split(".")[0] || "Career"); };
  const getBannerSecond = () => { const parts = (page.bannerTitle || "").split("."); if (parts[1]) return parts[1] + "."; return "Opportunities."; };

  return (
    <div className="careers-page">
      <div className="careers-above-strip"><span className="careers-above-dot"></span></div>
      <div className="careers-banner"><div className="careers-banner-overlay">
        <h1 className="careers-banner-title">{getBannerFirst()} <span>{getBannerSecond()}</span></h1>
        <p className="careers-banner-desc">{page.bannerDesc}</p>
      </div></div>

      <section className="why-tech">
        <div className="why-tech-wrap">
          <div className="why-tech-top">
            <div className="why-tech-left">
              <p className="why-tech-label">{page.whyLabel}</p>
              <h2>{page.whyHeading}<br /><span className="why-tech-blue">{page.whyHeadingBlue}</span></h2>
            </div>
            <div className="why-tech-right"><p>{page.whyRightText}</p></div>
          </div>
          <div className="why-tech-cards">
            {(page.whyCards || []).filter(Boolean).map((c, i) => {
              const Icon = whyIcons[i % 3];
              return (
                <div key={i} className="why-card" onClick={scrollToJobs} style={{ cursor: "pointer" }}>
                  <span className="why-num">{c.num}</span>
                  <span className="why-icon"><Icon /></span>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  {c.tag && <div className="why-tag">{c.tag}</div>}
                  <span className="why-arrow"><FaArrowRight /></span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="opportunity-section">
        <div className="opportunity-head"><div><p className="opportunity-label">{page.oppLabel}</p><h2 className="opportunity-heading">{(page.oppHeading || "Find your next role.").split(" ").slice(0, 2).join(" ")}<br /><span className="opp-blue">{(page.oppHeading || "Find your next role.").split(" ").slice(2).join(" ")}</span></h2></div><button type="button" onClick={scrollToJobs} className="opportunity-view-btn">View all roles <FaArrowRight /></button></div>
        <div className="opportunity-list">{(jobs || []).filter(Boolean).map((job, i) => (
          <div className="opportunity-row" key={job._id || i} onClick={() => openJob(job)}>
            <span className="opportunity-num">0{i + 1}</span>
            <div className="opportunity-main"><div className="opportunity-meta"><span className="opportunity-cat">{job.category || "IT DEVELOPMENT"}</span><span className="opportunity-posted">Posted {getPostedDate(job)}</span></div>
            <h3 className="opportunity-title">{job.title}</h3>
            <div className="opportunity-info"><span><FaMapMarkerAlt /> {job.location || "Pune"}</span><span><FaUsers /> {job.level || "Entry Level"}</span></div>
            <p className="opportunity-desc">{getJobDesc(job)}</p></div>
            <div className="opportunity-right"><span className="opportunity-type">{job.type || "FULL TIME"}</span><span className="opportunity-arrow"><FaArrowRight /></span></div>
          </div>))}
        </div>
      </section>

      <section className="careers-perks">
        <div className="careers-perks-layout">
          <div className="careers-perks-intro-card">
            <p className="careers-perks-eyebrow careers-section-kicker">{page.perksTitle}</p>
            <h2 className="careers-perks-title">{page.perksSub}</h2>
            <p className="careers-perks-description">{page.perksDescription}</p>
            <span className="careers-perks-note"><FaCheckCircle /> Built for balance, growth &amp; wellbeing</span>
          </div>
          <div className="careers-perks-grid">
            {(page.perks || []).filter(Boolean).map((p, i) => {
              const Icon = perkIcons[i % perkIcons.length];
              return <div key={i} className="perk-card"><Icon /><span>{p}</span></div>;
            })}
          </div>
        </div>
      </section>

      <section className="careers-process">
        <div className="process-top">
          <div className="process-top-left">
            <p className="process-label">— OUR PROCESS</p>
            <h2 className="careers-process-title">No mystery.<br /><span className="process-blue">Just clarity.</span></h2>
          </div>
          <p className="process-top-right">{page.processSub}</p>
        </div>
        <div className="careers-process-grid">
          {(page.processSteps || []).filter(Boolean).map((s, i) => {
            const Icon = processIcons[i % 4];
            return (
              <div key={i} className="careers-process-card">
                <span className="process-num">0{s.step}</span>
                <span className="process-icon"><Icon /></span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="process-arrow"><FaArrowRight /></span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="careers-life">
        <div className="culture-info">
          <div className="culture-info-top">
            <p className="culture-info-eyebrow careers-section-kicker">CULTURE OF TECHNOVA</p>
            <h2 className="culture-info-label">{page.cultureHeading}</h2>
            <p className="culture-info-desc">{page.cultureDesc}</p>
          </div>
          <div className="culture-content">
            <div className="culture-grid">
              {(page.cultureCards || []).filter(Boolean).map((c, i) => (
                <div key={i} className="culture-card">
                  <span className="culture-num">{c.num}</span>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
            <div className="culture-stats">
              {(page.cultureStats || []).filter(Boolean).map((s, i) => (
                <div key={i}><b>{s.value}</b><span>{s.label}</span></div>
              ))}
            </div>
          </div>
        </div>
        <p className="culture-quote">"{page.cultureQuote}" <span>{page.cultureQuoteBy}</span></p>
      </section>

      <section className="careers-cta"><h2>{page.ctaTitle}</h2><p>{page.ctaDesc}</p></section>
    </div>
  );
}
export default Careers;