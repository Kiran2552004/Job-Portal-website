import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { jobsAPI } from "../../api";
import PostJob from "./PostJob";
import toast from "react-hot-toast";

const EditJob = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await jobsAPI.getById(id);
                setJob(res.data.job);
            } catch {
                toast.error("Job not found");
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    if (loading) return <div className="page-wrapper page-loader"><div className="spinner" /></div>;
    if (!job) return null;

    return <PostJob editJob={job} />;
};

export default EditJob;
