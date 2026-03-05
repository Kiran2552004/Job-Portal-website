import { useState, useEffect, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { jobsAPI } from "../api";
import JobCard from "../components/JobCard";
import {
    Search, Filter, MapPin, ChevronDown, X, SlidersHorizontal
} from "lucide-react";
import "./Jobs.css";

const CATEGORIES = [
    "Technology", "Marketing", "Finance", "Design", "Sales",
    "Healthcare", "Education", "Engineering", "HR", "Operations", "Legal", "Other",
];
const EMPLOYMENT_TYPES = ["full-time", "part-time", "contract", "internship", "freelance"];
const EXPERIENCE_LEVELS = ["entry", "mid", "senior", "lead", "executive"];
const LOCATION_TYPES = ["remote", "onsite", "hybrid"];

const Jobs = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const [filters, setFilters] = useState({
        keyword: searchParams.get("keyword") || "",
        location: searchParams.get("location") || "",
        category: searchParams.get("category") || "",
        employmentType: "",
        experienceLevel: "",
        locationType: "",
        page: 1,
    });

    const fetchJobs = useCallback(async () => {
        setLoading(true);
        try {
            const params = Object.fromEntries(
                Object.entries(filters).filter(([_, v]) => v !== "")
            );
            const res = await jobsAPI.getAll(params);
            setJobs(res.data.jobs);
            setTotal(res.data.total);
            setPages(res.data.pages);
        } catch {
            setJobs([]);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    const handleFilterChange = (key, value) => {
        setFilters((p) => ({ ...p, [key]: value, page: 1 }));
        const newParams = new URLSearchParams(searchParams);
        if (value) newParams.set(key, value);
        else newParams.delete(key);
        setSearchParams(newParams);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    const clearFilters = () => {
        setFilters({
            keyword: "", location: "", category: "",
            employmentType: "", experienceLevel: "", locationType: "", page: 1,
        });
        setSearchParams({});
    };

    const activeFilterCount = [
        filters.category, filters.employmentType, filters.experienceLevel, filters.locationType,
    ].filter(Boolean).length;

    return (
        <div className="page-wrapper">
            <div className="orb orb-1" />

            <div className="container jobs-page">
                {/* Search Header */}
                <div className="jobs-header">
                    <div>
                        <h1 className="section-title">
                            Find Your <span className="gradient-text">Next Role</span>
                        </h1>
                        <p className="section-subtitle" style={{ margin: "8px 0 0" }}>
                            {total > 0 ? `${total} jobs available` : "Explore opportunities that match your skills"}
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="jobs-search-bar">
                        <div className="jobs-search-field">
                            <Search size={16} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Job title, keywords..."
                                className="search-input"
                                value={filters.keyword}
                                onChange={(e) => handleFilterChange("keyword", e.target.value)}
                            />
                        </div>
                        <div className="search-divider-sm" />
                        <div className="jobs-search-field">
                            <MapPin size={16} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Location..."
                                className="search-input"
                                value={filters.location}
                                onChange={(e) => handleFilterChange("location", e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary btn-sm">
                            Search
                        </button>
                    </form>
                </div>

                <div className="jobs-layout">
                    {/* Sidebar Filters */}
                    <aside className={`filters-sidebar ${showFilters ? "mobile-open" : ""}`}>
                        <div className="filters-header">
                            <h3>
                                <Filter size={16} /> Filters
                                {activeFilterCount > 0 && (
                                    <span className="filter-count">{activeFilterCount}</span>
                                )}
                            </h3>
                            {activeFilterCount > 0 && (
                                <button className="clear-btn" onClick={clearFilters}>
                                    <X size={13} /> Clear all
                                </button>
                            )}
                        </div>

                        <FilterGroup title="Category">
                            <select
                                className="form-select"
                                value={filters.category}
                                onChange={(e) => handleFilterChange("category", e.target.value)}
                            >
                                <option value="">All Categories</option>
                                {CATEGORIES.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </FilterGroup>

                        <FilterGroup title="Employment Type">
                            {EMPLOYMENT_TYPES.map((t) => (
                                <label key={t} className="filter-checkbox">
                                    <input
                                        type="radio"
                                        name="employmentType"
                                        checked={filters.employmentType === t}
                                        onChange={() =>
                                            handleFilterChange(
                                                "employmentType",
                                                filters.employmentType === t ? "" : t
                                            )
                                        }
                                    />
                                    <span>{t.replace("-", " ")}</span>
                                </label>
                            ))}
                        </FilterGroup>

                        <FilterGroup title="Work Location">
                            {LOCATION_TYPES.map((t) => (
                                <label key={t} className="filter-checkbox">
                                    <input
                                        type="radio"
                                        name="locationType"
                                        checked={filters.locationType === t}
                                        onChange={() =>
                                            handleFilterChange(
                                                "locationType",
                                                filters.locationType === t ? "" : t
                                            )
                                        }
                                    />
                                    <span>{t}</span>
                                </label>
                            ))}
                        </FilterGroup>

                        <FilterGroup title="Experience Level">
                            {EXPERIENCE_LEVELS.map((t) => (
                                <label key={t} className="filter-checkbox">
                                    <input
                                        type="radio"
                                        name="experienceLevel"
                                        checked={filters.experienceLevel === t}
                                        onChange={() =>
                                            handleFilterChange(
                                                "experienceLevel",
                                                filters.experienceLevel === t ? "" : t
                                            )
                                        }
                                    />
                                    <span>{t}</span>
                                </label>
                            ))}
                        </FilterGroup>
                    </aside>

                    {/* Jobs List */}
                    <div className="jobs-list">
                        {/* Mobile filter toggle */}
                        <div className="mobile-filters-toggle">
                            <button
                                className="btn btn-secondary btn-sm"
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <SlidersHorizontal size={15} />
                                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                            </button>
                            <span className="results-count">{total} results</span>
                        </div>

                        {loading ? (
                            <div className="page-loader">
                                <div className="spinner" />
                            </div>
                        ) : jobs.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">
                                    <Search size={28} />
                                </div>
                                <h3>No jobs found</h3>
                                <p>
                                    Try adjusting your search criteria or clearing filters to see more
                                    results.
                                </p>
                                <button className="btn btn-secondary btn-sm" onClick={clearFilters}>
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="jobs-grid">
                                    {jobs.map((job) => (
                                        <JobCard key={job._id} job={job} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pages > 1 && (
                                    <div className="pagination">
                                        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                                            <button
                                                key={p}
                                                className={`page-btn ${filters.page === p ? "active" : ""}`}
                                                onClick={() => setFilters((prev) => ({ ...prev, page: p }))}
                                            >
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const FilterGroup = ({ title, children }) => {
    const [open, setOpen] = useState(true);
    return (
        <div className="filter-group">
            <button className="filter-group-title" onClick={() => setOpen(!open)}>
                {title}
                <ChevronDown size={14} className={`chevron ${open ? "open" : ""}`} />
            </button>
            {open && <div className="filter-group-body">{children}</div>}
        </div>
    );
};

export default Jobs;
