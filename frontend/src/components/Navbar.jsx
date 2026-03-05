import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
    Briefcase, User, LogOut, Menu, X, ChevronDown,
    LayoutDashboard, PlusCircle, FileText, Search
} from "lucide-react";
import toast from "react-hot-toast";
import "./Navbar.css";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout();
        toast.success("Logged out successfully");
        navigate("/");
    };

    const isActive = (path) => location.pathname === path;

    const recruiterLinks = [
        { to: "/recruiter/dashboard", label: "Dashboard", icon: <LayoutDashboard size={15} /> },
        { to: "/recruiter/post-job", label: "Post Job", icon: <PlusCircle size={15} /> },
        { to: "/recruiter/my-jobs", label: "My Jobs", icon: <Briefcase size={15} /> },
    ];

    const seekerLinks = [
        { to: "/jobs", label: "Browse Jobs", icon: <Search size={15} /> },
        { to: "/seeker/applications", label: "My Applications", icon: <FileText size={15} /> },
    ];

    const navLinks = user
        ? user.role === "recruiter"
            ? recruiterLinks
            : seekerLinks
        : [];

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon">
                        <Briefcase size={20} />
                    </div>
                    <span className="logo-text">
                        Talent<span className="logo-accent">Hub</span>
                    </span>
                </Link>

                {/* Desktop Nav Links */}
                <div className="navbar-links desktop-only">
                    {!user && (
                        <Link to="/jobs" className={`nav-link ${isActive("/jobs") ? "nav-link-active" : ""}`}>
                            Browse Jobs
                        </Link>
                    )}
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`nav-link ${isActive(link.to) ? "nav-link-active" : ""}`}
                        >
                            {link.icon}
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Auth Buttons / User Dropdown */}
                <div className="navbar-actions desktop-only">
                    {user ? (
                        <div className="user-dropdown" ref={dropdownRef}>
                            <button
                                className="user-toggle"
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                            >
                                <div className="user-avatar">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="user-name">{user.name.split(" ")[0]}</span>
                                <ChevronDown size={14} className={`chevron ${dropdownOpen ? "open" : ""}`} />
                            </button>

                            {dropdownOpen && (
                                <div className="dropdown-menu animate-fade">
                                    <div className="dropdown-header">
                                        <p className="dropdown-name">{user.name}</p>
                                        <p className="dropdown-email">{user.email}</p>
                                        <span className={`badge ${user.role === "recruiter" ? "badge-primary" : "badge-info"}`}>
                                            {user.role}
                                        </span>
                                    </div>
                                    <div className="divider" style={{ margin: "8px 0" }} />
                                    <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                                        <User size={15} /> Profile
                                    </Link>
                                    <button className="dropdown-item danger" onClick={handleLogout}>
                                        <LogOut size={15} /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div style={{ display: "flex", gap: "12px" }}>
                            <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
                            <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="mobile-menu animate-fade">
                    <div className="container">
                        {!user && (
                            <Link to="/jobs" className="mobile-nav-link">
                                <Search size={16} /> Browse Jobs
                            </Link>
                        )}
                        {navLinks.map((link) => (
                            <Link key={link.to} to={link.to} className="mobile-nav-link">
                                {link.icon} {link.label}
                            </Link>
                        ))}
                        {user ? (
                            <>
                                <Link to="/profile" className="mobile-nav-link">
                                    <User size={16} /> Profile
                                </Link>
                                <button className="mobile-nav-link danger" onClick={handleLogout}>
                                    <LogOut size={16} /> Logout
                                </button>
                            </>
                        ) : (
                            <div style={{ display: "flex", gap: "12px", paddingTop: "8px" }}>
                                <Link to="/login" className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: "center" }}>Login</Link>
                                <Link to="/register" className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: "center" }}>Register</Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
