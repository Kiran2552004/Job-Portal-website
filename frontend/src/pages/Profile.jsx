import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { authAPI } from "../api";
import {
    User, Mail, Phone, Building2, Globe, BookOpen,
    Save, Lock, Tag, Briefcase
} from "lucide-react";
import toast from "react-hot-toast";
import "./Profile.css";

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [profileLoading, setProfileLoading] = useState(false);
    const [passLoading, setPassLoading] = useState(false);

    const [form, setForm] = useState({
        name: user?.name || "",
        phone: user?.phone || "",
        bio: user?.bio || "",
        skills: user?.skills?.join(", ") || "",
        company: user?.company || "",
        companyWebsite: user?.companyWebsite || "",
    });

    const [passwords, setPasswords] = useState({
        currentPassword: "", newPassword: "", confirmPassword: "",
    });

    const handleFormChange = (e) =>
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handlePassChange = (e) =>
        setPasswords((p) => ({ ...p, [e.target.name]: e.target.value }));

    const handleProfileSave = async (e) => {
        e.preventDefault();
        setProfileLoading(true);
        try {
            const res = await authAPI.updateProfile(form);
            updateUser(res.data.user);
            toast.success("Profile updated successfully!");
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to update profile");
        } finally {
            setProfileLoading(false);
        }
    };

    const handlePasswordSave = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            return toast.error("New passwords don't match");
        }
        if (passwords.newPassword.length < 6) {
            return toast.error("Password must be at least 6 characters");
        }
        setPassLoading(true);
        try {
            await authAPI.changePassword({
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword,
            });
            toast.success("Password changed successfully!");
            setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to change password");
        } finally {
            setPassLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />
            <div className="container profile-page">
                <h1 className="section-title" style={{ marginBottom: 8 }}>
                    My Profile
                </h1>
                <p style={{ color: "var(--text-secondary)", marginBottom: 28 }}>
                    Manage your account information and settings
                </p>

                <div className="profile-layout">
                    {/* Left: Avatar Card */}
                    <div className="profile-sidebar">
                        <div className="card avatar-card">
                            <div className="profile-avatar">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="profile-name">{user?.name}</h2>
                            <p className="profile-email">{user?.email}</p>
                            <span className={`badge ${user?.role === "recruiter" ? "badge-primary" : "badge-info"}`} style={{ marginTop: 4 }}>
                                {user?.role}
                            </span>
                            {user?.company && (
                                <div className="profile-company">
                                    <Building2 size={13} />
                                    {user.company}
                                </div>
                            )}
                        </div>

                        <div className="card profile-info-card">
                            <h3>Account Info</h3>
                            <div className="info-row">
                                <Mail size={14} />
                                <span>{user?.email}</span>
                            </div>
                            {user?.phone && (
                                <div className="info-row">
                                    <Phone size={14} />
                                    <span>{user.phone}</span>
                                </div>
                            )}
                            {user?.role === "jobseeker" && user?.skills?.length > 0 && (
                                <div className="info-row skills-row">
                                    <Tag size={14} />
                                    <div className="mini-skills">
                                        {user.skills.slice(0, 5).map((s) => (
                                            <span key={s} className="mini-skill">{s}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Forms */}
                    <div className="profile-forms">
                        {/* Profile Form */}
                        <form className="card profile-form-card" onSubmit={handleProfileSave}>
                            <h2 className="form-section-title">
                                <User size={17} /> Personal Information
                            </h2>

                            <div className="form-row-2">
                                <div className="form-group">
                                    <label className="form-label">Full Name</label>
                                    <input
                                        type="text" name="name" className="form-input"
                                        value={form.name} onChange={handleFormChange} required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Phone Number</label>
                                    <input
                                        type="tel" name="phone" className="form-input"
                                        placeholder="+1 (555) 000-0000"
                                        value={form.phone} onChange={handleFormChange}
                                    />
                                </div>
                            </div>

                            <div className="form-group" style={{ marginTop: 16 }}>
                                <label className="form-label"><BookOpen size={13} /> Bio</label>
                                <textarea
                                    name="bio" className="form-textarea" rows={3}
                                    placeholder="Tell recruiters about yourself..."
                                    value={form.bio} onChange={handleFormChange}
                                />
                            </div>

                            {user?.role === "jobseeker" && (
                                <div className="form-group" style={{ marginTop: 16 }}>
                                    <label className="form-label"><Tag size={13} /> Skills (comma-separated)</label>
                                    <input
                                        type="text" name="skills" className="form-input"
                                        placeholder="React, TypeScript, Node.js..."
                                        value={form.skills} onChange={handleFormChange}
                                    />
                                </div>
                            )}

                            {user?.role === "recruiter" && (
                                <div className="form-row-2" style={{ marginTop: 16 }}>
                                    <div className="form-group">
                                        <label className="form-label"><Building2 size={13} /> Company</label>
                                        <input
                                            type="text" name="company" className="form-input"
                                            value={form.company} onChange={handleFormChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label"><Globe size={13} /> Company Website</label>
                                        <input
                                            type="url" name="companyWebsite" className="form-input"
                                            placeholder="https://company.com"
                                            value={form.companyWebsite} onChange={handleFormChange}
                                        />
                                    </div>
                                </div>
                            )}

                            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
                                <button type="submit" className="btn btn-primary" disabled={profileLoading}>
                                    {profileLoading ? <><div className="spinner spinner-sm" /> Saving...</> : <><Save size={15} /> Save Changes</>}
                                </button>
                            </div>
                        </form>

                        {/* Password Form */}
                        <form className="card profile-form-card" onSubmit={handlePasswordSave}>
                            <h2 className="form-section-title">
                                <Lock size={17} /> Change Password
                            </h2>
                            <div className="form-group">
                                <label className="form-label">Current Password</label>
                                <input
                                    type="password" name="currentPassword" className="form-input"
                                    placeholder="Enter current password"
                                    value={passwords.currentPassword} onChange={handlePassChange} required
                                />
                            </div>
                            <div className="form-row-2" style={{ marginTop: 16 }}>
                                <div className="form-group">
                                    <label className="form-label">New Password</label>
                                    <input
                                        type="password" name="newPassword" className="form-input"
                                        placeholder="Min. 6 characters"
                                        value={passwords.newPassword} onChange={handlePassChange} required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Confirm New Password</label>
                                    <input
                                        type="password" name="confirmPassword" className="form-input"
                                        placeholder="Re-enter new password"
                                        value={passwords.confirmPassword} onChange={handlePassChange} required
                                    />
                                </div>
                            </div>
                            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
                                <button type="submit" className="btn btn-primary" disabled={passLoading}>
                                    {passLoading ? <><div className="spinner spinner-sm" /> Updating...</> : <><Lock size={15} /> Update Password</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
