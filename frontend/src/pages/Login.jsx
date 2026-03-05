import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
    Mail, Lock, Eye, EyeOff, Briefcase, ArrowRight, Loader
} from "lucide-react";
import toast from "react-hot-toast";
import "./Auth.css";

const Login = () => {
    const { login, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const [form, setForm] = useState({ email: "", password: "" });
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            if (user.role === "recruiter") navigate("/recruiter/dashboard");
            else navigate("/jobs");
        }
    }, [user, navigate]);

    const handleChange = (e) =>
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = await login(form);
            toast.success(data.message || "Welcome back!");
            if (data.user.role === "recruiter") navigate("/recruiter/dashboard");
            else navigate(from !== "/" ? from : "/jobs");
        } catch (err) {
            toast.error(err.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="orb orb-1" />
            <div className="orb orb-2" />

            <div className="auth-container animate-fade">
                {/* Left Panel */}
                <div className="auth-panel auth-panel-left">
                    <div className="auth-brand">
                        <Briefcase size={32} />
                        <span>TalentHub</span>
                    </div>
                    <h2>Welcome back to your career journey</h2>
                    <p>
                        Log in to discover thousands of opportunities tailored just for
                        you — or manage your job listings as a recruiter.
                    </p>
                    <div className="auth-bullets">
                        {["Access thousands of job listings", "Track your applications in real-time", "Connect with top companies"].map((b) => (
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
                        <h1>Sign In</h1>
                        <p>
                            Don't have an account?{" "}
                            <Link to="/register" className="auth-link">
                                Create one <ArrowRight size={13} />
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <div className="input-icon-wrap">
                                <Mail size={16} className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input with-icon"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="input-icon-wrap">
                                <Lock size={16} className="input-icon" />
                                <input
                                    type={showPass ? "text" : "password"}
                                    name="password"
                                    className="form-input with-icon with-action"
                                    placeholder="Min. 6 characters"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="input-action"
                                    onClick={() => setShowPass(!showPass)}
                                    aria-label="Toggle password"
                                >
                                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                            style={{ marginTop: "8px", padding: "13px" }}
                        >
                            {loading ? (
                                <><div className="spinner spinner-sm" /> Signing in...</>
                            ) : (
                                <>Sign In <ArrowRight size={16} /></>
                            )}
                        </button>
                    </form>

                    <div className="auth-demo">
                        <p>Quick demo logins:</p>
                        <div className="demo-row">
                            <button
                                className="demo-btn"
                                type="button"
                                onClick={() => setForm({ email: "seeker@demo.com", password: "demo123" })}
                            >
                                Job Seeker Demo
                            </button>
                            <button
                                className="demo-btn"
                                type="button"
                                onClick={() => setForm({ email: "recruiter@demo.com", password: "demo123" })}
                            >
                                Recruiter Demo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
