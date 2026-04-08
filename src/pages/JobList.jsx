import { useEffect, useState } from "react";
import axios from "axios";

function JobList() {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    useEffect(() => {
        getJobs();
    }, []);

    const getJobs = async () => {
        const res = await axios.get("http://localhost:5000/api/jobs");
        setJobs(res.data);
    };
    const deleteJob = async (id) => {
        await axios.delete(`http://localhost:5000/api/jobs/${id}`);
        getJobs(); // refresh
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-3">All Jobs</h2>

            <input
                className="form-control mb-3"
                placeholder="Search job..."
                onChange={(e) => setSearch(e.target.value)}
            />

            {jobs
                .filter(job =>
                    (job.title || "").toLowerCase().includes(search.toLowerCase())
                )
                .map((job) => (
                    <div className="card p-3 mb-3 shadow" key={job._id}>
                        <h4>{job.title}</h4>

                        <button
                            className="btn btn-danger btn-sm mt-2"
                            onClick={() => deleteJob(job._id)}
                        >
                            Delete
                        </button>
                    </div>
               ))}
        </div>
    );
}

export default JobList;