import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { jobsAPI } from "../../api";
import { PlusCircle, Minus, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import "./PostJob.css";

const CATEGORIES = [
    "Technology", "Marketing", "Finance", "Design", "Sales",
    "Healthcare", "Education", "Engineering", "HR", "Operations", "Legal", "Other",
];

const PostJob = ({ editJob = null }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        title: editJob?.title || "",
        description: editJob?.description || "",
        location: editJob?.location || "",
        locationType: editJob?.locationType || "onsite",
        employmentType: editJob?.employmentType || "full-time",
        experienceLevel: editJob?.experienceLevel || "entry",
        category: editJob?.category || "Technology",
        company: editJob?.company || user?.company || "",
        companyWebsite: editJob?.companyWebsite || user?.companyWebsite || "",
        salaryMin: editJob?.salary?.min || "",
        salaryMax: editJob?.salary?.max || "",
        salaryCurrency: editJob?.salary?.currency || "USD",
        salaryDisclosed: editJob?.salary?.isDisclosed ?? true,
        deadline: editJob?.deadline ? new Date(editJob.deadline).toISOString().split("T")[0] : "",
        skills: editJob?.skills?.join(", ") || "",
        requirements: editJob?.requirements?.join("\n") || "",
        responsibilities: editJob?.responsibilities?.join("\n") || "",
        status: editJob?.status || "active",
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title || !form.description || !form.location || !form.category) {
            return toast.error("Please fill in all required fields");
        }
        setLoading(true);
        try {
            const payload = {
                ...form,
                salary: {
                    min: Number(form.salaryMin) || 0,
                    max: Number(form.salaryMax) || 0,
                    currency: form.salaryCurrency,
                    isDisclosed: form.salaryDisclosed,
                },
            };
            delete payload.salaryMin; delete payload.salaryMax;
            delete payload.salaryCurrency; delete payload.salaryDisclosed;

            if (editJob) {
                await jobsAPI.update(editJob._id, payload);
                toast.success("Job updated successfully!");
            } else {
                await jobsAPI.create(payload);
                toast.success("Job posted successfully! 🎉");
            }
            navigate("/recruiter/my-jobs");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to save job");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container post-job-page">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={16} /> Back
                </button>

                <div className="post-job-header">
                    <h1 className="section-title">
                        {editJob ? "Edit Job" : "Post a New Job"}
                    </h1>
                    <p className="section-subtitle">
                        Fill in the details below to {editJob ? "update this" : "publish your"} job listing.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="post-job-form">
                    {/* Basic Info */}
                    <div className="form-section card">
                        <h2 className="form-section-title">Basic Information</h2>
                        <div className="form-group">
                            <label className="form-label">Job Title *</label>
                            <input
                                type="text" name="title" className="form-input"
                                placeholder="e.g. Senior React Developer"
                                value={form.title} onChange={handleChange} required
                            />
                        </div>
                        <div className="form-row-3">
                            <div className="form-group">
                                <label className="form-label">Category *</label>
                                <select name="category" className="form-select" value={form.category} onChange={handleChange}>
                                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Employment Type *</label>
                                <select name="employmentType" className="form-select" value={form.employmentType} onChange={handleChange}>
                                    {["full-time", "part-time", "contract", "internship", "freelance"].map((t) => (
                                        <option key={t} value={t}>{t.replace("-", " ")}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Experience Level</label>
                                <select name="experienceLevel" className="form-select" value={form.experienceLevel} onChange={handleChange}>
                                    {["entry", "mid", "senior", "lead", "executive"].map((t) => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="form-row-2">
                            <div className="form-group">
                                <label className="form-label">Location *</label>
                                <input
                                    type="text" name="location" className="form-input"
                                    placeholder="e.g. New York, NY or Remote"
                                    value={form.location} onChange={handleChange} required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Work Mode</label>
                                <select name="locationType" className="form-select" value={form.locationType} onChange={handleChange}>
                                    {["remote", "onsite", "hybrid"].map((t) => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Company */}
                    <div className="form-section card">
                        <h2 className="form-section-title">Company Details</h2>
                        <div className="form-row-2">
                            <div className="form-group">
                                <label className="form-label">Company Name *</label>
                                <input
                                    type="text" name="company" className="form-input"
                                    placeholder="Acme Corp"
                                    value={form.company} onChange={handleChange} required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Company Website</label>
                                <input
                                    type="url" name="companyWebsite" className="form-input"
                                    placeholder="https://company.com"
                                    value={form.companyWebsite} onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Salary */}
                    <div className="form-section card">
                        <h2 className="form-section-title">Compensation</h2>
                        <div className="form-row-3">
                            <div className="form-group">
                                <label className="form-label">Min Salary</label>
                                <input
                                    type="number" name="salaryMin" className="form-input"
                                    placeholder="50000"
                                    value={form.salaryMin} onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Max Salary</label>
                                <input
                                    type="number" name="salaryMax" className="form-input"
                                    placeholder="80000"
                                    value={form.salaryMax} onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Currency</label>
                                <select name="salaryCurrency" className="form-select" value={form.salaryCurrency} onChange={handleChange}>
                                    {["USD", "EUR", "GBP", "INR", "CAD", "AUD"].map((c) => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>
                        <label className="form-checkbox">
                            <input
                                type="checkbox" name="salaryDisclosed"
                                checked={form.salaryDisclosed} onChange={handleChange}
                            />
                            Display salary publicly
                        </label>
                    </div>

                    {/* Description */}
                    <div className="form-section card">
                        <h2 className="form-section-title">Job Details</h2>
                        <div className="form-group">
                            <label className="form-label">Job Description *</label>
                            <textarea
                                name="description" className="form-textarea" rows={6}
                                placeholder="Describe the role, team, and what it's like to work here..."
                                value={form.description} onChange={handleChange} required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Requirements (one per line)</label>
                            <textarea
                                name="requirements" className="form-textarea" rows={4}
                                placeholder="3+ years React experience&#10;Experience with RESTful APIs&#10;Strong communication skills"
                                value={form.requirements} onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Responsibilities (one per line)</label>
                            <textarea
                                name="responsibilities" className="form-textarea" rows={4}
                                placeholder="Build and maintain React components&#10;Collaborate with design team&#10;Write unit tests"
                                value={form.responsibilities} onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Required Skills (comma-separated)</label>
                            <input
                                type="text" name="skills" className="form-input"
                                placeholder="React, TypeScript, Node.js, GraphQL"
                                value={form.skills} onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Settings */}
                    <div className="form-section card">
                        <h2 className="form-section-title">Additional Settings</h2>
                        <div className="form-row-2">
                            <div className="form-group">
                                <label className="form-label">Application Deadline</label>
                                <input
                                    type="date" name="deadline" className="form-input"
                                    value={form.deadline} onChange={handleChange}
                                    min={new Date().toISOString().split("T")[0]}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Status</label>
                                <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                                    <option value="active">Active (Published)</option>
                                    <option value="draft">Draft (Hidden)</option>
                                    <option value="closed">Closed</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="form-actions">
                        <button type="button" className="btn btn-secondary btn-lg" onClick={() => navigate(-1)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                            {loading ? (
                                <><div className="spinner spinner-sm" /> Saving...</>
                            ) : (
                                <><PlusCircle size={18} /> {editJob ? "Update Job" : "Publish Job"}</>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PostJob;
