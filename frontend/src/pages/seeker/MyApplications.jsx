import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { applicationsAPI } from "../../api";
import {
    FileText, MapPin, Briefcase, Clock, Trash2, AlertTriangle
} from "lucide-react";
import toast from "react-hot-toast";
import "./MyApplications.css";

const statusBadge = (s) => {
    const m = {
        pending: "badge-warning",
        reviewing: "badge-info",
        shortlisted: "badge-primary",
        hired: "badge-success",
        rejected: "badge-danger",
    };
    return m[s] || "badge-secondary";
};

const statusMsg = (s) => {
    const m = {
        pending: "Waiting for recruiter review",
        reviewing: "Your application is being reviewed",
        shortlisted: "🎉 You've been shortlisted!",
        hired: "🎊 Congratulations! You've been hired!",
        rejected: "Unfortunately, not selected at this time",
    };
    return m[s] || "";
};

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [withdrawId, setWithdrawId] = useState(null);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await applicationsAPI.getMyApplications();
            setApplications(res.data.applications);
        } catch {
            toast.error("Failed to load applications");
        } finally {
            setLoading(false);
        }
    };

    const handleWithdraw = async (id) => {
        try {
            await applicationsAPI.withdraw(id);
            setApplications((p) => p.filter((a) => a._id !== id));
            toast.success("Application withdrawn");
            setWithdrawId(null);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to withdraw");
        }
    };

    if (loading)
        return <div className="page-wrapper page-loader"><div className="spinner" /></div>;

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container my-apps-page">
                <div className="page-header">
                    <div>
                        <h1 className="section-title">My Applications</h1>
                        <p style={{ color: "var(--text-secondary)", marginTop: 6 }}>
                            {applications.length} application{applications.length !== 1 ? "s" : ""} submitted
                        </p>
                    </div>
                    <Link to="/jobs" className="btn btn-primary btn-sm">
                        Browse More Jobs
                    </Link>
                </div>

                {applications.length === 0 ? (
                    <div className="empty-state card" style={{ padding: "64px 24px" }}>
                        <div className="empty-state-icon"><FileText size={28} /></div>
                        <h3>No applications yet</h3>
                        <p>Start applying to your dream jobs and track them here.</p>
                        <Link to="/jobs" className="btn btn-primary btn-sm">Browse Jobs</Link>
                    </div>
                ) : (
                    <div className="apps-list">
                        {applications.map((app) => (
                            <div key={app._id} className="app-card card">
                                <div className="app-card-main">
                                    {/* Company Logo */}
                                    <div className="app-logo">
                                        {app.job?.company?.charAt(0) || "?"}
                                    </div>

                                    {/* Info */}
                                    <div className="app-info">
                                        <Link to={`/jobs/${app.job?._id}`} className="app-title">
                                            {app.job?.title || "Position"}
                                        </Link>
                                        <div className="app-company">{app.job?.company}</div>
                                        <div className="app-meta">
                                            <span className="app-meta-item">
                                                <MapPin size={12} /> {app.job?.location}
                                            </span>
                                            <span className="app-meta-item">
                                                <Briefcase size={12} /> {app.job?.employmentType?.replace("-", " ")}
                                            </span>
                                            <span className="app-meta-item">
                                                <Clock size={12} /> Applied {new Date(app.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>

                                        {/* Status Message */}
                                        <div className={`status-message status-${app.status}`}>
                                            {statusMsg(app.status)}
                                        </div>
                                    </div>

                                    {/* Right */}
                                    <div className="app-right">
                                        <span className={`badge ${statusBadge(app.status)}`} style={{ textTransform: "capitalize" }}>
                                            {app.status}
                                        </span>
                                        {(app.status === "pending" || app.status === "reviewing") && (
                                            <button
                                                className="btn btn-danger btn-sm btn-icon"
                                                style={{ marginTop: 8 }}
                                                onClick={() => setWithdrawId(app._id)}
                                                title="Withdraw application"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {app.coverLetter && (
                                    <div className="app-cover-preview">
                                        <FileText size={12} />
                                        <span>
                                            {app.coverLetter.length > 120
                                                ? `${app.coverLetter.slice(0, 120)}...`
                                                : app.coverLetter}
                                        </span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Withdraw Confirmation */}
            {withdrawId && (
                <div className="modal-overlay" onClick={() => setWithdrawId(null)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 400 }}>
                        <div className="modal-header">
                            <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <AlertTriangle size={18} color="#f59e0b" /> Withdraw Application
                            </h3>
                            <button className="modal-close" onClick={() => setWithdrawId(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <p style={{ color: "var(--text-secondary)" }}>
                                Are you sure you want to withdraw this application? You can re-apply later if the job is still open.
                            </p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setWithdrawId(null)}>Cancel</button>
                            <button className="btn btn-danger" onClick={() => handleWithdraw(withdrawId)}>
                                Withdraw
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyApplications;
