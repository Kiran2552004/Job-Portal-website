import { Link } from "react-router-dom";
import {
    MapPin, Clock, Briefcase, DollarSign, Users, ArrowRight
} from "lucide-react";
import "./JobCard.css";

const formatSalary = (salary) => {
    if (!salary?.isDisclosed || (!salary?.min && !salary?.max)) return null;
    const fmt = (n) =>
        n >= 1000 ? `${(n / 1000).toFixed(0)}k` : String(n);
    const currency = salary.currency === "USD" ? "$" : salary.currency + " ";
    if (salary.min && salary.max)
        return `${currency}${fmt(salary.min)} – ${currency}${fmt(salary.max)}`;
    if (salary.max) return `Up to ${currency}${fmt(salary.max)}`;
    return `From ${currency}${fmt(salary.min)}`;
};

const timeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    return `${Math.floor(days / 30)}mo ago`;
};

const locationTypeColor = {
    remote: "badge-success",
    hybrid: "badge-warning",
    onsite: "badge-info",
};

const JobCard = ({ job }) => {
    const salaryStr = formatSalary(job.salary);

    return (
        <Link to={`/jobs/${job._id}`} className="job-card">
            <div className="job-card-main">
                {/* Company Logo */}
                <div className="job-logo">
                    {job.company ? job.company.charAt(0).toUpperCase() : "?"}
                </div>

                {/* Info */}
                <div className="job-info">
                    <div className="job-title-row">
                        <h3 className="job-title">{job.title}</h3>
                        {job.status === "active" && (
                            <span className="badge badge-success" style={{ fontSize: "10px" }}>Active</span>
                        )}
                    </div>

                    <div className="job-company">{job.company}</div>

                    <div className="job-meta">
                        <span className="job-meta-item">
                            <MapPin size={13} /> {job.location}
                        </span>
                        <span className="job-meta-item">
                            <Briefcase size={13} /> {job.employmentType?.replace("-", " ")}
                        </span>
                        <span className="job-meta-item">
                            <Clock size={13} /> {timeAgo(job.createdAt)}
                        </span>
                        {salaryStr && (
                            <span className="job-meta-item">
                                <DollarSign size={13} /> {salaryStr}
                            </span>
                        )}
                        {job.applicationsCount > 0 && (
                            <span className="job-meta-item">
                                <Users size={13} /> {job.applicationsCount} applicants
                            </span>
                        )}
                    </div>

                    {/* Skills */}
                    {job.skills?.length > 0 && (
                        <div className="job-skills">
                            {job.skills.slice(0, 4).map((skill) => (
                                <span key={skill} className="skill-tag">{skill}</span>
                            ))}
                            {job.skills.length > 4 && (
                                <span className="skill-tag more">+{job.skills.length - 4}</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Right side */}
                <div className="job-right">
                    <span className={`badge ${locationTypeColor[job.locationType] || "badge-secondary"}`}>
                        {job.locationType}
                    </span>
                    <span className="badge badge-secondary" style={{ marginTop: "6px" }}>
                        {job.category}
                    </span>
                    <div className="job-arrow">
                        <ArrowRight size={16} />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default JobCard;
