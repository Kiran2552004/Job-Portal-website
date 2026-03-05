import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
    Mail, Lock, Eye, EyeOff, User, Phone, Building2,
    Briefcase, ArrowRight, UserCheck, Users
} from "lucide-react";
import toast from "react-hot-toast";
import "./Auth.css";

const Register = () => {
    const { register, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        name: "", email: "", password: "", confirmPassword: "",
        role: "jobseeker", phone: "", company: "", companyWebsite: "",
    });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);

    // Read initial role from URL query param
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const role = params.get("role");
        if (role === "recruiter") setForm((p) => ({ ...p, role: "recruiter" }));
    }, [location.search]);

    useEffect(() => {
        if (user) navigate("/");
    }, [user, navigate]);

    const handleChange = (e) =>
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            return toast.error("Passwords do not match");
        }
        if (form.password.length < 6) {
            return toast.error("Password must be at least 6 characters");
        }

        setLoading(true);
        try {
            const { confirmPassword, ...submitData } = form;
            const data = await register(submitData);
            toast.success(data.message || "Account created!");
            if (data.user.role === "recruiter") navigate("/recruiter/dashboard");
            else navigate("/jobs");
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="orb orb-1" />
            <div className="orb orb-2" />

            <div className="auth-container animate-fade" style={{ maxWidth: "900px" }}>
                {/* Left Panel */}
                <div className="auth-panel auth-panel-left">
                    <div className="auth-brand">
                        <Briefcase size={32} />
                        <span>TalentHub</span>
                    </div>
                    <h2>Start your journey with us today</h2>
                    <p>
                        Whether you're looking for your next opportunity or searching for
                        top talent — TalentHub has you covered.
                    </p>
                    <div className="auth-bullets">
                        {[
                            "Free to use for job seekers",
                            "Post unlimited jobs as recruiter",
                            "Smart applicant tracking system",
                        ].map((b) => (
                            <div key={b} className="auth-bullet">
                                <div className="bullet-dot" />
                                <span>{b}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Panel – Form */}
                <div className="auth-panel auth-panel-right">
                    <div className="auth-form-header">
                        <h1>Create Account</h1>
                        <p>
                            Already have an account?{" "}
                            <Link to="/login" className="auth-link">
                                Sign in <ArrowRight size={13} />
                            </Link>
                        </p>
                    </div>

                    {/* Role Selector */}
                    <div className="role-selector">
                        <button
                            type="button"
                            className={`role-btn ${form.role === "jobseeker" ? "active" : ""}`}
                            onClick={() => setForm((p) => ({ ...p, role: "jobseeker" }))}
                        >
                            <Users size={18} /> Job Seeker
                        </button>
                        <button
                            type="button"
                            className={`role-btn ${form.role === "recruiter" ? "active" : ""}`}
                            onClick={() => setForm((p) => ({ ...p, role: "recruiter" }))}
                        >
                            <UserCheck size={18} /> Recruiter
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <div className="input-icon-wrap">
                                    <User size={16} className="input-icon" />
                                    <input
                                        type="text" name="name"
                                        className="form-input with-icon"
                                        placeholder="John Doe"
                                        value={form.name} onChange={handleChange} required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Phone (optional)</label>
                                <div className="input-icon-wrap">
                                    <Phone size={16} className="input-icon" />
                                    <input
                                        type="tel" name="phone"
                                        className="form-input with-icon"
                                        placeholder="+1 (555) 000-0000"
                                        value={form.phone} onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <div className="input-icon-wrap">
                                <Mail size={16} className="input-icon" />
                                <input
                                    type="email" name="email"
                                    className="form-input with-icon"
                                    placeholder="you@example.com"
                                    value={form.email} onChange={handleChange} required
                                />
                            </div>
                        </div>

                        {form.role === "recruiter" && (
                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Company Name</label>
                                    <div className="input-icon-wrap">
                                        <Building2 size={16} className="input-icon" />
                                        <input
                                            type="text" name="company"
                                            className="form-input with-icon"
                                            placeholder="Acme Corp"
                                            value={form.company} onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Company Website</label>
                                    <div className="input-icon-wrap">
                                        <Building2 size={16} className="input-icon" />
                                        <input
                                            type="url" name="companyWebsite"
                                            className="form-input with-icon"
                                            placeholder="https://company.com"
                                            value={form.companyWebsite} onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <div className="input-icon-wrap">
                                    <Lock size={16} className="input-icon" />
                                    <input
                                        type={showPass ? "text" : "password"} name="password"
                                        className="form-input with-icon with-action"
                                        placeholder="Min. 6 characters"
                                        value={form.password} onChange={handleChange} required
                                    />
                                    <button
                                        type="button" className="input-action"
                                        onClick={() => setShowPass(!showPass)}
                                    >
                                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Confirm Password</label>
                                <div className="input-icon-wrap">
                                    <Lock size={16} className="input-icon" />
                                    <input
                                        type="password" name="confirmPassword"
                                        className="form-input with-icon"
                                        placeholder="Re-enter password"
                                        value={form.confirmPassword} onChange={handleChange} required
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                            style={{ marginTop: "8px", padding: "13px" }}
                        >
                            {loading ? (
                                <><div className="spinner spinner-sm" /> Creating account...</>
                            ) : (
                                <>Create Account <ArrowRight size={16} /></>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
