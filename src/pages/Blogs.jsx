
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogs } from "../api/Blogs";
import  "./Blogs.css";
import {
  FaStar, FaBolt, FaTimes, FaThLarge, FaList,
  FaShieldAlt, FaGlobe, FaMobileAlt, FaRobot, FaCloud,
  FaPalette, FaCog, FaFileAlt, FaSearch, FaArrowRight
} from "react-icons/fa";
import { FiTrendingUp, FiClock } from "react-icons/fi";
import { MdCategory } from "react-icons/md";

const TOP_IMAGE = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600&q=80";

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [filter, setFilter] = useState("Most Popular");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Most Popular");
  const [view, setView] = useState("grid");

  // ✅ API CONVERTED - Sanity madhun Title, Description, ImageUrl yetil
  useEffect(() => {
    document.title = "Our Latest News & Blog | TechNova";
    const loadBlogs = async () => {
      try {
        const data = await getBlogs();
        setBlogs(data || []);
      } catch (err) {
        console.log("Sanity Error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadBlogs();
  }, []);

  const categories = [
    { name: "All", icon: <FaFileAlt /> },
    { name: "Web Dev", icon: <FaGlobe /> },
    { name: "Mobile", icon: <FaMobileAlt /> },
    { name: "AI/ML", icon: <FaRobot /> },
    { name: "Cloud", icon: <FaCloud /> },
    { name: "Security", icon: <FaShieldAlt /> },
    { name: "Design", icon: <FaPalette /> },
    { name: "DevOps", icon: <FaCog /> },
  ];

  const quickFilters = [
    { name: "Latest", icon: <FiClock /> },
    { name: "Most Popular", icon: <FaStar /> },
    { name: "Trending", icon: <FiTrendingUp /> },
  ];

  const normalize = (s) => (s || "").toLowerCase().replace(/[^a-z]/g, "");
  const isSameCategory = (blogCat, selected) => {
    if (selected === "All") return true;
    const b = normalize(blogCat), s = normalize(selected);
    if (b === s) return true;
    if (selected === "Web Dev" && b.includes("web")) return true;
    if (selected === "AI/ML" && (b.includes("ai") || b.includes("ml"))) return true;
    return false;
  };

  const getCount = (name) => name === "All" ? blogs.length : blogs.filter((b) => isSameCategory(b.category, name)).length;

  let filtered = blogs.filter((b) => {
    const matchCategory = isSameCategory(b.category, category);
    const matchSearch = (b.title || "").toLowerCase().includes(search.toLowerCase()) || (b.description || "").toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });
  if (sort === "Latest") filtered = [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  const handleSearch = () => setSearch(searchInput);

  if (loading) return <p style={{ textAlign: "center", marginTop: "120px", color: "#fff" }}>Loading...</p>;

  return (
    <div className="blogs-page-dark">
      <section className="blogs-top-banner">
        <img src={TOP_IMAGE} alt="TechNova Blogs" className="blogs-top-img" />
        <div className="blogs-top-overlay"></div>
        <div className="blogs-top-content">
          <span className="blogs-top-label">— INSIGHTS & IDEAS</span>
          <h1 className="blogs-top-heading">Our Latest <span className="blogs-top-script">News & Blog</span></h1>
          <p className="blogs-top-para">Explore expert insights, emerging trends, and cutting-edge innovations shaping the future of technology.</p>
        </div>
        <span className="blogs-top-scroll">SCROLL <i></i></span>
      </section>

      <div className="blogs-layout">
        <aside className="blogs-sidebar">
          <div className="blogs-box">
            <h3><FaBolt /> Quick Filters</h3>
            {quickFilters.map((f) => (
              <button key={f.name} onClick={() => { setFilter(f.name); setSort(f.name); }} className={filter === f.name ? "blogs-filter-btn active" : "blogs-filter-btn"}><span>{f.icon} {f.name}</span></button>
            ))}
          </div>
          <div className="blogs-box">
            <h3><MdCategory /> Categories</h3>
            {categories.map((c) => (
              <button key={c.name} onClick={() => setCategory(c.name)} className={category === c.name ? "blogs-cat-btn active" : "blogs-cat-btn"}><span>{c.icon} {c.name}</span><span className="blogs-cat-count">{getCount(c.name)}</span></button>
            ))}
          </div>
        </aside>

        <main className="blogs-main">
          <div className="blogs-search-row">
            <div className="blogs-search-box">
              <FaSearch />
              <input type="text" placeholder="Search articles..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
              {searchInput && <button className="blogs-search-clear" onClick={() => { setSearchInput(""); setSearch(""); }}><FaTimes /></button>}
            </div>
            <button className="blogs-search-btn" onClick={handleSearch}><FaSearch /> Search</button>
          </div>

          <div className="blogs-topbar">
            <div className="blogs-tabs">
              {["Latest", "Trending", "Popular"].map((t) => (
                <button key={t} onClick={() => setFilter(t === "Popular" ? "Most Popular" : t)} className={filter.includes(t) ? "active" : ""}>{t}</button>
              ))}
            </div>
            <div className="blogs-topbar-right">
              <select value={sort} onChange={(e) => setSort(e.target.value)}><option>Most Popular</option><option>Latest</option><option>Trending</option></select>
              <button onClick={() => setView("grid")} className={view === "grid" ? "blogs-view-btn active" : "blogs-view-btn"}><FaThLarge /></button>
              <button onClick={() => setView("list")} className={view === "list" ? "blogs-view-btn active" : "blogs-view-btn"}><FaList /></button>
            </div>
          </div>

          {(category !== "All" || search) && (
            <div className="blogs-active-bar">
              <span>Active: {category !== "All" && <b>{category}</b>} {search && <b>Search: {search}</b>}</span>
              <button onClick={() => { setCategory("All"); setSearch(""); setSearchInput(""); }}><FaTimes /> Clear</button>
            </div>
          )}

          <p className="blogs-count">{filtered.length} articles</p>

          <div className={view === "grid" ? "blogs-cards-dark" : "blogs-cards-list"}>
            {filtered.length === 0 ? <p style={{ color: "#94a3b8" }}>No blogs found {category !== "All" && `in ${category}`}</p> : filtered.map((blog) => (
              <Link to={`/blog/${blog.slug?.current || blog._id}`} className="blog-card-dark" key={blog._id} style={{ border: "1px solid #1e293b", borderRadius: "16px", overflow: "hidden", display: "block", textDecoration: "none" }}>
                <div className="blog-card-dark-img" style={{ position: "relative", height: "210px", overflow: "hidden" }}>
                  <img src={blog.imageUrl || TOP_IMAGE} alt={blog.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  <span style={{ position: "absolute", top: "12px", left: "12px", background: "#2563eb", color: "#fff", fontSize: "12px", fontWeight: "700", padding: "6px 14px", borderRadius: "999px" }}>{blog.category}</span>
                </div>
                <div style={{ padding: "16px", display: "block" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <span style={{ width: "36px", height: "36px", minWidth: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: blog.authorColor || "#8b5cf6", color: "#fff", fontWeight: "800", fontSize: "16px", flexShrink: 0 }}>{blog.authorLetter || blog.author?.charAt(0)}</span>
                    <div style={{ display: "flex", flexDirection: "column", lineHeight: "1.2" }}>
                      <b style={{ color: "#fff", fontSize: "14px" }}>{blog.author}</b>
                      <small style={{ color: "#94a3b8", fontSize: "12px" }}>{blog.authorRole}</small>
                    </div>
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: "12px", display: "block", marginBottom: "8px" }}>{blog.date} • {blog.readTime}</span>
                  <h3 style={{ color: "#ffffff", fontSize: "18px", fontWeight: "800", lineHeight: "1.35", margin: "0 0 8px 0", display: "block", visibility: "visible", opacity: 1 }}>{blog.title}</h3>
                  <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: "1.6", margin: "0 0 12px 0", display: "block", visibility: "visible" }}>{blog.description}</p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
                    {(blog.tags || []).map((t) => (<span key={t} style={{ background: "#1e293b", color: "#cbd5e1", fontSize: "12px", padding: "4px 10px", borderRadius: "999px" }}>{t}</span>))}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #1e293b", paddingTop: "12px" }}>
                    <span style={{ color: "#94a3b8", fontSize: "12px" }}>{blog.likes}</span>
                    <span style={{ color: "#60a5fa", fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", gap: "5px" }}><FaArrowRight /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
export default Blogs;









