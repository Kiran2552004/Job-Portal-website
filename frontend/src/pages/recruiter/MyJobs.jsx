import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jobsAPI } from "../../api";
import {
    Briefcase, PlusCircle, Edit2, Trash2, Users,
    Eye, EyeOff, AlertTriangle
} from "lucide-react";
import toast from "react-hot-toast";
import "./MyJobs.css";

const MyJobs = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await jobsAPI.getMyJobs();
            setJobs(res.data.jobs);
        } catch {
            toast.error("Failed to fetch jobs");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await jobsAPI.delete(id);
            setJobs((p) => p.filter((j) => j._id !== id));
            toast.success("Job deleted successfully");
            setDeleteId(null);
        } catch {
            toast.error("Failed to delete job");
        }
    };

    const toggleStatus = async (job) => {
        const newStatus = job.status === "active" ? "closed" : "active";
        try {
            await jobsAPI.update(job._id, { status: newStatus });
            setJobs((p) => p.map((j) => j._id === job._id ? { ...j, status: newStatus } : j));
            toast.success(`Job ${newStatus === "active" ? "reactivated" : "closed"}`);
        } catch {
            toast.error("Failed to update status");
        }
    };

    if (loading)
        return (
            <div className="page-wrapper page-loader">
                <div className="spinner" />
            </div>
        );

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container my-jobs-page">
                <div className="page-header">
                    <div>
                        <h1 className="section-title">My Job Postings</h1>
                        <p style={{ color: "var(--text-secondary)", marginTop: 6 }}>
                            {jobs.length} job{jobs.length !== 1 ? "s" : ""} posted
                        </p>
                    </div>
                    <Link to="/recruiter/post-job" className="btn btn-primary">
                        <PlusCircle size={16} /> Post New Job
                    </Link>
                </div>

                {jobs.length === 0 ? (
                    <div className="empty-state card" style={{ padding: "64px 24px" }}>
                        <div className="empty-state-icon"><Briefcase size={28} /></div>
                        <h3>No jobs posted yet</h3>
                        <p>Create your first job listing to start receiving applications.</p>
                        <Link to="/recruiter/post-job" className="btn btn-primary btn-sm">
                            <PlusCircle size={14} /> Post Your First Job
                        </Link>
                    </div>
                ) : (
                    <div className="jobs-cards">
                        {jobs.map((job) => (
                            <div key={job._id} className="my-job-card card">
                                <div className="my-job-header">
                                    <div className="my-job-info">
                                        <div className="my-job-logo">
                                            {job.company.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="my-job-title">{job.title}</h3>
                                            <div className="my-job-company">{job.company}</div>
                                        </div>
                                    </div>
                                    <div className="my-job-status">
                                        <span
                                            className={`badge ${job.status === "active"
                                                    ? "badge-success"
                                                    : job.status === "draft"
                                                        ? "badge-warning"
                                                        : "badge-secondary"
                                                }`}
                                        >
                                            {job.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="my-job-meta">
                                    <span>{job.location}</span>
                                    <span className="meta-dot">•</span>
                                    <span style={{ textTransform: "capitalize" }}>{job.employmentType?.replace("-", " ")}</span>
                                    <span className="meta-dot">•</span>
                                    <span className="badge badge-secondary" style={{ fontSize: "11px" }}>{job.locationType}</span>
                                    <span className="meta-dot">•</span>
                                    <span><Users size={12} /> {job.applicationsCount || 0} applicants</span>
                                </div>

                                <div className="my-job-skills">
                                    {job.skills?.slice(0, 4).map((s) => (
                                        <span key={s} className="skill-tag">{s}</span>
                                    ))}
                                </div>

                                <div className="my-job-footer">
                                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                                        Posted {new Date(job.createdAt).toLocaleDateString()}
                                    </span>
                                    <div className="my-job-actions">
                                        <button
                                            className="btn btn-secondary btn-sm"
                                            onClick={() => navigate(`/recruiter/jobs/${job._id}/applicants`)}
                                        >
                                            <Users size={13} /> Applicants
                                        </button>
                                        <button
                                            className="btn btn-secondary btn-sm btn-icon"
                                            onClick={() => toggleStatus(job)}
                                            title={job.status === "active" ? "Close job" : "Reopen job"}
                                        >
                                            {job.status === "active" ? <EyeOff size={14} /> : <Eye size={14} />}
                                        </button>
                                        <Link
                                            to={`/recruiter/edit-job/${job._id}`}
                                            className="btn btn-secondary btn-sm btn-icon"
                                            title="Edit"
                                        >
                                            <Edit2 size={14} />
                                        </Link>
                                        <button
                                            className="btn btn-danger btn-sm btn-icon"
                                            onClick={() => setDeleteId(job._id)}
                                            title="Delete"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Delete Confirm Modal */}
            {deleteId && (
                <div className="modal-overlay" onClick={() => setDeleteId(null)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420 }}>
                        <div className="modal-header">
                            <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <AlertTriangle size={18} color="#f59e0b" /> Confirm Delete
                            </h3>
                            <button className="modal-close" onClick={() => setDeleteId(null)}>✕</button>
                        </div>
                        <div className="modal-body">
                            <p style={{ color: "var(--text-secondary)" }}>
                                Are you sure you want to delete this job? All associated applications
                                will also be permanently deleted. This action cannot be undone.
                            </p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
                            <button className="btn btn-danger" onClick={() => handleDelete(deleteId)}>
                                <Trash2 size={14} /> Delete Job
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyJobs;
