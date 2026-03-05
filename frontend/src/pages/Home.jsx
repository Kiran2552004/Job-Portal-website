import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Search, MapPin, Briefcase, Users, TrendingUp, Star,
    ArrowRight, CheckCircle, Zap, Globe, Code, Palette,
    BarChart2, HeartPulse, GraduationCap
} from "lucide-react";
import "./Home.css";

const CATEGORIES = [
    { name: "Technology", icon: <Code size={22} />, color: "#6366f1", count: "2.4k+" },
    { name: "Design", icon: <Palette size={22} />, color: "#ec4899", count: "890+" },
    { name: "Marketing", icon: <TrendingUp size={22} />, color: "#f59e0b", count: "1.2k+" },
    { name: "Finance", icon: <BarChart2 size={22} />, color: "#10b981", count: "680+" },
    { name: "Healthcare", icon: <HeartPulse size={22} />, color: "#ef4444", count: "430+" },
    { name: "Education", icon: <GraduationCap size={22} />, color: "#0ea5e9", count: "320+" },
];

const STATS = [
    { icon: <Briefcase size={24} />, value: "12,000+", label: "Active Jobs" },
    { icon: <Users size={24} />, value: "50,000+", label: "Job Seekers" },
    { icon: <Globe size={24} />, value: "3,000+", label: "Companies" },
    { icon: <Star size={24} />, value: "98%", label: "Satisfaction Rate" },
];

const FEATURES = [
    { title: "Smart Job Matching", desc: "AI-powered recommendations based on your skills and preferences." },
    { title: "Easy Apply", desc: "One-click applications with your saved profile and resume." },
    { title: "Real-time Status", desc: "Track your applications and get notified on every update." },
    { title: "Verified Companies", desc: "All companies are verified to ensure authentic opportunities." },
];

const Home = () => {
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (keyword) params.set("keyword", keyword);
        if (location) params.set("location", location);
        navigate(`/jobs?${params.toString()}`);
    };

    return (
        <div className="home">
            {/* Background Orbs */}
            <div className="orb orb-1" />
            <div className="orb orb-2" />

            {/* ── Hero Section ──────────────────────────────────── */}
            <section className="hero">
                <div className="container hero-inner">
                    <div className="hero-badge animate-fade">
                        <Zap size={13} />
                        <span>The #1 Job Portal for professionals</span>
                    </div>

                    <h1 className="hero-title animate-fade" style={{ animationDelay: "0.1s" }}>
                        Find Your{" "}
                        <span className="gradient-text">Dream Career</span>
                        <br />
                        With TalentHub
                    </h1>

                    <p className="hero-subtitle animate-fade" style={{ animationDelay: "0.2s" }}>
                        Connect with top employers worldwide. Browse thousands of verified job
                        listings and take the next step in your career today.
                    </p>

                    {/* Search Bar */}
                    <form
                        className="hero-search animate-fade"
                        onSubmit={handleSearch}
                        style={{ animationDelay: "0.3s" }}
                    >
                        <div className="search-field">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Job title, keywords, or company..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                className="search-input"
                            />
                        </div>
                        <div className="search-divider" />
                        <div className="search-field">
                            <MapPin size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="City, state, or remote..."
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="search-input"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary search-btn">
                            <Search size={16} /> Search Jobs
                        </button>
                    </form>

                    <div className="hero-tags animate-fade" style={{ animationDelay: "0.4s" }}>
                        <span>Popular:</span>
                        {["React Developer", "UI Designer", "Product Manager", "Data Analyst"].map((tag) => (
                            <button
                                key={tag}
                                className="hero-tag"
                                onClick={() => navigate(`/jobs?keyword=${tag}`)}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Stats ─────────────────────────────────────────── */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {STATS.map((s) => (
                            <div key={s.label} className="stat-card">
                                <div className="stat-icon">{s.icon}</div>
                                <div className="stat-value">{s.value}</div>
                                <div className="stat-label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Categories ────────────────────────────────────── */}
            <section className="categories-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">
                            Browse by <span className="gradient-text">Category</span>
                        </h2>
                        <p className="section-subtitle">
                            Explore opportunities across the most in-demand industries
                        </p>
                    </div>

                    <div className="categories-grid">
                        {CATEGORIES.map((cat) => (
                            <Link
                                key={cat.name}
                                to={`/jobs?category=${cat.name}`}
                                className="category-card"
                            >
                                <div
                                    className="category-icon"
                                    style={{ background: `${cat.color}20`, color: cat.color }}
                                >
                                    {cat.icon}
                                </div>
                                <div className="category-info">
                                    <h3>{cat.name}</h3>
                                    <p>{cat.count} jobs</p>
                                </div>
                                <ArrowRight size={16} className="category-arrow" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Features ──────────────────────────────────────── */}
            <section className="features-section">
                <div className="container features-inner">
                    <div className="features-text">
                        <h2 className="section-title">
                            Why Choose{" "}
                            <span className="gradient-text">TalentHub?</span>
                        </h2>
                        <p className="section-subtitle">
                            We make the job search and hiring process seamless, fast, and
                            effective for both candidates and employers.
                        </p>

                        <div className="features-list">
                            {FEATURES.map((f) => (
                                <div className="feature-item" key={f.title}>
                                    <div className="feature-check">
                                        <CheckCircle size={18} />
                                    </div>
                                    <div>
                                        <h4>{f.title}</h4>
                                        <p>{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="features-actions">
                            <Link to="/register" className="btn btn-primary btn-lg">
                                Get Started Free <ArrowRight size={18} />
                            </Link>
                            <Link to="/jobs" className="btn btn-secondary btn-lg">
                                Browse Jobs
                            </Link>
                        </div>
                    </div>

                    <div className="features-visual">
                        <div className="visual-card card-glow card">
                            <div className="visual-job">
                                <div className="vj-logo">R</div>
                                <div>
                                    <div className="vj-title">Senior React Developer</div>
                                    <div className="vj-meta">Remote · $90k–$130k</div>
                                </div>
                                <span className="badge badge-success">Hiring</span>
                            </div>
                            <div className="visual-job">
                                <div className="vj-logo" style={{ background: "linear-gradient(135deg,#ec4899,#f59e0b)" }}>G</div>
                                <div>
                                    <div className="vj-title">Product Designer</div>
                                    <div className="vj-meta">San Francisco · $85k–$110k</div>
                                </div>
                                <span className="badge badge-primary">New</span>
                            </div>
                            <div className="visual-job">
                                <div className="vj-logo" style={{ background: "linear-gradient(135deg,#10b981,#0ea5e9)" }}>M</div>
                                <div>
                                    <div className="vj-title">Marketing Manager</div>
                                    <div className="vj-meta">Hybrid · $70k–$95k</div>
                                </div>
                                <span className="badge badge-warning">Urgent</span>
                            </div>
                            <div className="visual-stat-row">
                                <div className="vstat">
                                    <div className="vstat-num">48</div>
                                    <div className="vstat-label">Apps Today</div>
                                </div>
                                <div className="vstat">
                                    <div className="vstat-num">94%</div>
                                    <div className="vstat-label">Response Rate</div>
                                </div>
                                <div className="vstat">
                                    <div className="vstat-num">3d</div>
                                    <div className="vstat-label">Avg. Response</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ───────────────────────────────────────────── */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card">
                        <div className="cta-orb" />
                        <h2>Ready to Take the Next Step?</h2>
                        <p>
                            Join thousands of professionals who found their dream job through
                            TalentHub. Your next opportunity is just a click away.
                        </p>
                        <div className="cta-actions">
                            <Link to="/register" className="btn btn-primary btn-lg">
                                Find Your Job <ArrowRight size={18} />
                            </Link>
                            <Link
                                to="/register?role=recruiter"
                                className="btn btn-secondary btn-lg"
                            >
                                I'm Hiring
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Footer ────────────────────────────────────────── */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-inner">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <Briefcase size={18} />
                                <span>TalentHub</span>
                            </div>
                            <p>Connecting talent with opportunity — everywhere.</p>
                        </div>
                        <div className="footer-links">
                            <Link to="/jobs">Browse Jobs</Link>
                            <Link to="/register">Register</Link>
                            <Link to="/login">Login</Link>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>© 2025 TalentHub. Built with MERN Stack.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
