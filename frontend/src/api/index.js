import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});

// Attach token from localStorage to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle global 401 responses
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

// ─── Auth ──────────────────────────────────────────────────────────────────
export const authAPI = {
    register: (data) => API.post("/auth/register", data),
    login: (data) => API.post("/auth/login", data),
    logout: () => API.post("/auth/logout"),
    getMe: () => API.get("/auth/me"),
    updateProfile: (data) => API.put("/auth/profile", data),
    changePassword: (data) => API.put("/auth/password", data),
};

// ─── Jobs ──────────────────────────────────────────────────────────────────
export const jobsAPI = {
    getAll: (params) => API.get("/jobs", { params }),
    getById: (id) => API.get(`/jobs/${id}`),
    create: (data) => API.post("/jobs", data),
    update: (id, data) => API.put(`/jobs/${id}`, data),
    delete: (id) => API.delete(`/jobs/${id}`),
    getMyJobs: () => API.get("/jobs/my-jobs"),
};

// ─── Applications ──────────────────────────────────────────────────────────
export const applicationsAPI = {
    apply: (jobId, data) => API.post(`/applications/${jobId}/apply`, data),
    getMyApplications: () => API.get("/applications/my-applications"),
    getJobApplicants: (jobId) => API.get(`/applications/job/${jobId}`),
    updateStatus: (id, data) => API.put(`/applications/${id}/status`, data),
    withdraw: (id) => API.delete(`/applications/${id}`),
    getRecruiterApplications: () => API.get("/applications/recruiter"),
};

export default API;
