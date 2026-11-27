import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import Careers from "./pages/Careers";
import JobDetail from "./pages/Job";
import JobApply from "./pages/jobAppy";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/blog" element={<Blogs />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />

            {/* Careers */}
            <Route path="/careers" element={<Careers />} />
            <Route path="/career" element={<Careers />} />

            {/* NAVIN - Barobar URL */}
            <Route path="/careers/job/:id/apply" element={<JobApply />} />
            <Route path="/careers/job/:id" element={<JobDetail />} />
            <Route path="/careers/apply/:id" element={<JobApply />} />
            <Route path="/career/job/:id/apply" element={<JobApply />} />
            <Route path="/career/job/:id" element={<JobDetail />} />
            <Route path="/career/apply/:id" element={<JobApply />} />

            {/* JUNA - Juna link tutu naye mhanun thevla */}
            <Route path="/job/:id" element={<JobDetail />} />
            <Route path="/apply/:id" element={<JobApply />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;