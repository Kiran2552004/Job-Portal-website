import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { applicationsAPI, jobsAPI } from "../../api";
import {
    ArrowLeft, Users, Mail, Phone, FileText, Download,
    ChevronDown, Clock
} from "lucide-react";
import toast from "react-hot-toast";
import "./Applicants.css";

const STATUSES = ["pending", "reviewing", "shortlisted", "rejected", "hired"];

const statusBadge = (s) => {
    const m = {
        pending: "badge-warning", reviewing: "badge-info",
        shortlisted: "badge-primary", hired: "badge-success", rejected: "badge-danger",
    };
    return m[s] || "badge-secondary";
};

const Applicants = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobRes, appsRes] = await Promise.all([
                    jobsAPI.getById(jobId),
                    applicationsAPI.getJobApplicants(jobId),
                ]);
                setJob(jobRes.data.job);
                setApplications(appsRes.data.applications);
                if (appsRes.data.applications.length > 0) {
                    setSelected(appsRes.data.applications[0]);
                }
            } catch {
                toast.error("Failed to load applicants");
                navigate("/recruiter/my-jobs");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [jobId, navigate]);

    const handleStatusChange = async (appId, status) => {
        try {
            await applicationsAPI.updateStatus(appId, { status });
            setApplications((p) =>
                p.map((a) => (a._id === appId ? { ...a, status } : a))
            );
            if (selected?._id === appId) setSelected((p) => ({ ...p, status }));
            toast.success(`Status updated to ${status}`);
        } catch {
            toast.error("Failed to update status");
        }
    };

    if (loading) return <div className="page-wrapper page-loader"><div className="spinner" /></div>;

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container applicants-page">
                <button className="back-btn" onClick={() => navigate("/recruiter/my-jobs")}>
                    <ArrowLeft size={16} /> Back to My Jobs
                </button>

                <div className="applicants-header">
                    <div>
                        <h1 className="section-title" style={{ fontSize: "clamp(22px,3vw,30px)" }}>
                            Applicants for <span className="gradient-text">{job?.title}</span>
                        </h1>
                        <p style={{ color: "var(--text-secondary)", marginTop: 6, fontSize: 14 }}>
                            {job?.company} · {applications.length} applicant{applications.length !== 1 ? "s" : ""}
                        </p>
                    </div>
                </div>

                {applications.length === 0 ? (
                    <div className="empty-state card" style={{ padding: "64px 24px" }}>
                        <div className="empty-state-icon"><Users size={28} /></div>
                        <h3>No applications yet</h3>
                        <p>Share your job listing to attract candidates.</p>
                        <Link to={`/jobs/${jobId}`} className="btn btn-secondary btn-sm">View Job Listing</Link>
                    </div>
                ) : (
                    <div className="applicants-layout">
                        {/* Left: List */}
                        <div className="applicants-list">
                            {applications.map((app) => (
                                <button
                                    key={app._id}
                                    className={`applicant-item ${selected?._id === app._id ? "active" : ""}`}
                                    onClick={() => setSelected(app)}
                                >
                                    <div className="applicant-avatar-lg">
                                        {app.applicant?.name?.charAt(0) || "?"}
                                    </div>
                                    <div className="applicant-item-info">
                                        <div className="applicant-name">{app.applicant?.name}</div>
                                        <div className="applicant-email">{app.applicant?.email}</div>
                                        <div className="applicant-time">
                                            <Clock size={11} />
                                            {new Date(app.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <span className={`badge ${statusBadge(app.status)}`} style={{ textTransform: "capitalize", flexShrink: 0 }}>
                                        {app.status}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Right: Detail */}
                        {selected && (
                            <div className="applicant-detail">
                                <div className="applicant-detail-header card">
                                    <div className="ad-top">
                                        <div className="applicant-avatar-lg" style={{ width: 56, height: 56, fontSize: 22 }}>
                                            {selected.applicant?.name?.charAt(0)}
                                        </div>
                                        <div>
                                            <h2 className="ad-name">{selected.applicant?.name}</h2>
                                            <div className="ad-email">
                                                <Mail size={13} /> {selected.applicant?.email}
                                            </div>
                                            {selected.applicant?.phone && (
                                                <div className="ad-email">
                                                    <Phone size={13} /> {selected.applicant.phone}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Status Change */}
                                    <div className="status-change-row">
                                        <label className="form-label" style={{ margin: 0 }}>Update Status:</label>
                                        <div className="status-select-wrap">
                                            <select
                                                className="form-select"
                                                value={selected.status}
                                                onChange={(e) => handleStatusChange(selected._id, e.target.value)}
                                            >
                                                {STATUSES.map((s) => (
                                                    <option key={s} value={s} style={{ textTransform: "capitalize" }}>
                                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Skills */}
                                {selected.applicant?.skills?.length > 0 && (
                                    <div className="card">
                                        <h3 className="ad-section-title">Skills</h3>
                                        <div className="jd-skills" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                            {selected.applicant.skills.map((s) => (
                                                <span key={s} className="skill-pill">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Bio */}
                                {selected.applicant?.bio && (
                                    <div className="card">
                                        <h3 className="ad-section-title">About Applicant</h3>
                                        <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>
                                            {selected.applicant.bio}
                                        </p>
                                    </div>
                                )}

                                {/* Cover Letter */}
                                {selected.coverLetter && (
                                    <div className="card">
                                        <h3 className="ad-section-title"><FileText size={15} /> Cover Letter</h3>
                                        <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-line" }}>
                                            {selected.coverLetter}
                                        </p>
                                    </div>
                                )}

                                {/* Resume */}
                                {selected.resume?.url && (
                                    <div className="card">
                                        <h3 className="ad-section-title">Resume</h3>
                                        <a href={selected.resume.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                                            <Download size={14} /> Download Resume
                                        </a>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Applicants;
