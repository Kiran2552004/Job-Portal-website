import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { jobsAPI, applicationsAPI } from "../api";
import { useAuth } from "../contexts/AuthContext";
import {
    MapPin, Clock, Briefcase, DollarSign, Users, Globe,
    ArrowLeft, Send, CheckCircle, Building2, Star, Share2
} from "lucide-react";
import toast from "react-hot-toast";
import "./JobDetail.css";

const formatSalary = (salary) => {
    if (!salary?.isDisclosed) return "Undisclosed";
    const fmt = (n) => (n >= 1000 ? `${(n / 1000).toFixed(0)}k` : String(n));
    const currency = salary.currency === "USD" ? "$" : salary.currency + " ";
    if (salary.min && salary.max) return `${currency}${fmt(salary.min)} – ${currency}${fmt(salary.max)}/year`;
    return "Disclosed on interview";
};

const timeAgo = (date) => {
    const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
    if (days === 0) return "Posted today";
    if (days === 1) return "Posted yesterday";
    if (days < 7) return `Posted ${days} days ago`;
    return `Posted ${Math.floor(days / 7)} weeks ago`;
};

const JobDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [coverLetter, setCoverLetter] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await jobsAPI.getById(id);
                setJob(res.data.job);
            } catch {
                toast.error("Job not found");
                navigate("/jobs");
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id, navigate]);

    const handleApply = async () => {
        if (!user) {
            toast.error("Please login to apply");
            navigate("/login", { state: { from: { pathname: `/jobs/${id}` } } });
            return;
        }
        setApplying(true);
        try {
            await applicationsAPI.apply(id, { coverLetter });
            setApplied(true);
            setShowModal(false);
            toast.success("Application submitted successfully! 🎉");
        } catch (err) {
            const msg = err.response?.data?.message || "Failed to apply";
            if (msg.includes("already applied")) {
                setApplied(true);
                toast("You already applied for this job", { icon: "ℹ️" });
            } else {
                toast.error(msg);
            }
        } finally {
            setApplying(false);
        }
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied!");
    };

    if (loading) {
        return (
            <div className="page-wrapper page-loader">
                <div className="spinner" />
            </div>
        );
    }
    if (!job) return null;

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container job-detail-page">
                {/* Back */}
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={16} /> Back to jobs
                </button>

                <div className="job-detail-layout">
                    {/* Main Content */}
                    <div className="job-detail-main">
                        {/* Header */}
                        <div className="card job-detail-header">
                            <div className="jd-header-top">
                                <div className="jd-logo">
                                    {job.company.charAt(0).toUpperCase()}
                                </div>
                                <div className="jd-header-info">
                                    <h1 className="jd-title">{job.title}</h1>
                                    <div className="jd-company">{job.company}</div>
                                    <div className="jd-badges">
                                        <span className={`badge ${job.locationType === "remote" ? "badge-success" : job.locationType === "hybrid" ? "badge-warning" : "badge-info"}`}>
                                            {job.locationType}
                                        </span>
                                        <span className="badge badge-primary">{job.category}</span>
                                        <span className="badge badge-secondary">{job.experienceLevel} level</span>
                                    </div>
                                </div>
                                <div className="jd-header-actions">
                                    <button className="btn btn-icon btn-secondary" onClick={handleShare} title="Share">
                                        <Share2 size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Meta */}
                            <div className="jd-meta-grid">
                                <div className="jd-meta-item">
                                    <MapPin size={16} />
                                    <div>
                                        <div className="meta-label">Location</div>
                                        <div className="meta-value">{job.location}</div>
                                    </div>
                                </div>
                                <div className="jd-meta-item">
                                    <Briefcase size={16} />
                                    <div>
                                        <div className="meta-label">Type</div>
                                        <div className="meta-value" style={{ textTransform: "capitalize" }}>
                                            {job.employmentType?.replace("-", " ")}
                                        </div>
                                    </div>
                                </div>
                                <div className="jd-meta-item">
                                    <DollarSign size={16} />
                                    <div>
                                        <div className="meta-label">Salary</div>
                                        <div className="meta-value">{formatSalary(job.salary)}</div>
                                    </div>
                                </div>
                                <div className="jd-meta-item">
                                    <Users size={16} />
                                    <div>
                                        <div className="meta-label">Applicants</div>
                                        <div className="meta-value">{job.applicationsCount || 0}</div>
                                    </div>
                                </div>
                                <div className="jd-meta-item">
                                    <Clock size={16} />
                                    <div>
                                        <div className="meta-label">Posted</div>
                                        <div className="meta-value">{timeAgo(job.createdAt)}</div>
                                    </div>
                                </div>
                                {job.deadline && (
                                    <div className="jd-meta-item">
                                        <Star size={16} />
                                        <div>
                                            <div className="meta-label">Deadline</div>
                                            <div className="meta-value">
                                                {new Date(job.deadline).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="card">
                            <h2 className="section-h2">About this role</h2>
                            <p className="jd-description">{job.description}</p>
                        </div>

                        {/* Requirements */}
                        {job.requirements?.length > 0 && (
                            <div className="card">
                                <h2 className="section-h2">Requirements</h2>
                                <ul className="jd-list">
                                    {job.requirements.map((r, i) => (
                                        <li key={i}>
                                            <CheckCircle size={14} className="list-icon" />
                                            {r}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Responsibilities */}
                        {job.responsibilities?.length > 0 && (
                            <div className="card">
                                <h2 className="section-h2">Responsibilities</h2>
                                <ul className="jd-list">
                                    {job.responsibilities.map((r, i) => (
                                        <li key={i}>
                                            <Star size={14} className="list-icon" />
                                            {r}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Skills */}
                        {job.skills?.length > 0 && (
                            <div className="card">
                                <h2 className="section-h2">Skills Required</h2>
                                <div className="jd-skills">
                                    {job.skills.map((s) => (
                                        <span key={s} className="skill-pill">{s}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="job-detail-sidebar">
                        {/* Apply Card */}
                        <div className="card apply-card">
                            {job.status !== "active" ? (
                                <div className="closed-notice">
                                    <div className="empty-state-icon" style={{ width: 40, height: 40 }}>
                                        <Briefcase size={18} />
                                    </div>
                                    <p>This position is no longer accepting applications.</p>
                                </div>
                            ) : applied ? (
                                <div className="applied-notice">
                                    <CheckCircle size={28} />
                                    <h3>Application Submitted!</h3>
                                    <p>You've applied for this position. Good luck!</p>
                                    <Link to="/seeker/applications" className="btn btn-secondary btn-sm btn-full">
                                        View My Applications
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <h3 className="apply-title">Apply for this position</h3>
                                    <p className="apply-subtitle">
                                        {job.applicationsCount || 0} people have already applied
                                    </p>
                                    {user?.role === "recruiter" ? (
                                        <p className="text-muted-sm">
                                            Recruiters cannot apply. Switch to a job seeker account.
                                        </p>
                                    ) : (
                                        <button
                                            className="btn btn-primary btn-full btn-lg"
                                            onClick={() => user ? setShowModal(true) : navigate("/login")}
                                        >
                                            <Send size={16} /> Apply Now
                                        </button>
                                    )}
                                    {!user && (
                                        <p className="apply-login">
                                            <Link to="/login">Login</Link> or{" "}
                                            <Link to="/register">Register</Link> to apply
                                        </p>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Company Card */}
                        <div className="card company-card">
                            <h3>About the Company</h3>
                            <div className="company-info">
                                <div className="jd-logo" style={{ width: 40, height: 40, fontSize: 16 }}>
                                    {job.company.charAt(0)}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>{job.company}</div>
                                    {job.postedBy?.email && (
                                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                            {job.postedBy.email}
                                        </div>
                                    )}
                                </div>
                            </div>
                            {job.companyWebsite && (
                                <a
                                    href={job.companyWebsite}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-secondary btn-full btn-sm"
                                    style={{ marginTop: 12 }}
                                >
                                    <Globe size={14} /> Visit Website
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Apply Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Apply for {job.title}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <div className="modal-job-info">
                                <div className="jd-logo" style={{ width: 36, height: 36, fontSize: 14 }}>
                                    {job.company.charAt(0)}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>{job.title}</div>
                                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                        {job.company} · {job.location}
                                    </div>
                                </div>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Cover Letter (optional)</label>
                                <textarea
                                    className="form-textarea"
                                    rows={5}
                                    placeholder="Tell the recruiter why you're a great fit for this role..."
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                />
                            </div>
                            <p className="modal-note">
                                Your profile information and resume will be shared with the recruiter.
                            </p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={handleApply}
                                disabled={applying}
                            >
                                {applying ? (
                                    <><div className="spinner spinner-sm" /> Submitting...</>
                                ) : (
                                    <><Send size={15} /> Submit Application</>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobDetail;
