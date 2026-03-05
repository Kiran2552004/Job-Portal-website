import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { jobsAPI, applicationsAPI } from "../../api";
import {
    Briefcase, Users, Eye, TrendingUp, PlusCircle,
    Clock, ChevronRight, BarChart2
} from "lucide-react";
import "./RecruiterDashboard.css";

const RecruiterDashboard = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobsRes, appsRes] = await Promise.all([
                    jobsAPI.getMyJobs(),
                    applicationsAPI.getRecruiterApplications(),
                ]);
                setJobs(jobsRes.data.jobs);
                setApplications(appsRes.data.applications);
            } catch {
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const stats = {
        totalJobs: jobs.length,
        activeJobs: jobs.filter((j) => j.status === "active").length,
        totalApps: applications.length,
        pending: applications.filter((a) => a.status === "pending").length,
        shortlisted: applications.filter((a) => a.status === "shortlisted").length,
        hired: applications.filter((a) => a.status === "hired").length,
    };

    const recentJobs = jobs.slice(0, 5);
    const recentApps = applications.slice(0, 5);

    if (loading)
        return (
            <div className="page-wrapper page-loader">
                <div className="spinner" />
            </div>
        );

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container dashboard-page">
                {/* Header */}
                <div className="dashboard-header">
                    <div>
                        <h1 className="section-title">
                            Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0]}</span>
                        </h1>
                        <p style={{ color: "var(--text-secondary)", marginTop: 6 }}>
                            {user?.company || "Your company"} · Recruiter Dashboard
                        </p>
                    </div>
                    <Link to="/recruiter/post-job" className="btn btn-primary">
                        <PlusCircle size={16} /> Post New Job
                    </Link>
                </div>

                {/* Stats */}
                <div className="stats-grid-4">
                    <StatCard icon={<Briefcase />} label="Total Jobs" value={stats.totalJobs} sub={`${stats.activeJobs} active`} color="primary" />
                    <StatCard icon={<Users />} label="Total Applicants" value={stats.totalApps} sub={`${stats.pending} pending review`} color="blue" />
                    <StatCard icon={<Eye />} label="Shortlisted" value={stats.shortlisted} sub="candidates" color="purple" />
                    <StatCard icon={<TrendingUp />} label="Hired" value={stats.hired} sub="this month" color="green" />
                </div>

                {/* Recent Jobs */}
                <div className="dashboard-section">
                    <div className="section-row-header">
                        <h2><Briefcase size={18} /> Recent Job Postings</h2>
                        <Link to="/recruiter/my-jobs" className="btn btn-secondary btn-sm">
                            View All <ChevronRight size={14} />
                        </Link>
                    </div>
                    {recentJobs.length === 0 ? (
                        <div className="empty-state" style={{ padding: "40px" }}>
                            <div className="empty-state-icon"><Briefcase size={24} /></div>
                            <h3>No jobs posted yet</h3>
                            <p>Start posting jobs to attract top talent.</p>
                            <Link to="/recruiter/post-job" className="btn btn-primary btn-sm">
                                <PlusCircle size={14} /> Post your first job
                            </Link>
                        </div>
                    ) : (
                        <div className="table-wrap">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Type</th>
                                        <th>Location</th>
                                        <th>Applicants</th>
                                        <th>Status</th>
                                        <th>Posted</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentJobs.map((job) => (
                                        <tr key={job._id}>
                                            <td>
                                                <Link to={`/recruiter/jobs/${job._id}/applicants`} className="table-link">
                                                    {job.title}
                                                </Link>
                                            </td>
                                            <td><span className="badge badge-secondary">{job.employmentType?.replace("-", " ")}</span></td>
                                            <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>{job.location}</td>
                                            <td>
                                                <div className="app-count">
                                                    <Users size={13} /> {job.applicationsCount || 0}
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`badge ${job.status === "active" ? "badge-success" : "badge-secondary"}`}>
                                                    {job.status}
                                                </span>
                                            </td>
                                            <td style={{ color: "var(--text-muted)", fontSize: 12 }}>
                                                {new Date(job.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Recent Applications */}
                <div className="dashboard-section">
                    <div className="section-row-header">
                        <h2><BarChart2 size={18} /> Recent Applications</h2>
                    </div>
                    {recentApps.length === 0 ? (
                        <div className="empty-state" style={{ padding: "40px" }}>
                            <div className="empty-state-icon"><Users size={24} /></div>
                            <h3>No applications yet</h3>
                            <p>Applications will appear here once candidates apply.</p>
                        </div>
                    ) : (
                        <div className="table-wrap">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Applicant</th>
                                        <th>Position</th>
                                        <th>Status</th>
                                        <th>Applied</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentApps.map((app) => (
                                        <tr key={app._id}>
                                            <td>
                                                <div className="applicant-cell">
                                                    <div className="applicant-avatar">
                                                        {app.applicant?.name?.charAt(0) || "?"}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: 600, fontSize: 14 }}>{app.applicant?.name}</div>
                                                        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{app.applicant?.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ fontSize: 13 }}>{app.job?.title}</td>
                                            <td>
                                                <span className={`badge ${statusBadge(app.status)}`} style={{ textTransform: "capitalize" }}>
                                                    {app.status}
                                                </span>
                                            </td>
                                            <td style={{ color: "var(--text-muted)", fontSize: 12 }}>
                                                <Clock size={12} /> {new Date(app.createdAt).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <Link
                                                    to={`/recruiter/jobs/${app.job?._id}/applicants`}
                                                    className="btn btn-secondary btn-sm"
                                                >
                                                    Review
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const statusBadge = (status) => {
    const map = {
        pending: "badge-warning",
        reviewing: "badge-info",
        shortlisted: "badge-primary",
        hired: "badge-success",
        rejected: "badge-danger",
    };
    return map[status] || "badge-secondary";
};

const StatCard = ({ icon, label, value, sub, color }) => {
    const colors = {
        primary: ["rgba(99,102,241,0.12)", "#6366f1"],
        blue: ["rgba(14,165,233,0.12)", "#0ea5e9"],
        purple: ["rgba(139,92,246,0.12)", "#a78bfa"],
        green: ["rgba(16,185,129,0.12)", "#10b981"],
    };
    const [bg, fg] = colors[color] || colors.primary;
    return (
        <div className="stat-card-dash">
            <div className="stat-card-icon" style={{ background: bg, color: fg }}>
                {icon}
            </div>
            <div className="stat-card-body">
                <div className="stat-card-value">{value}</div>
                <div className="stat-card-label">{label}</div>
                <div className="stat-card-sub">{sub}</div>
            </div>
        </div>
    );
};

export default RecruiterDashboard;
