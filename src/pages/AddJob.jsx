import { useState } from "react";
import axios from "axios";

function AddJob() {
    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");

    const handleAddJob = async () => {
        await axios.post("http://localhost:5000/api/jobs", {
            title,
            company,
            location,
            description
        });

        alert("Job Added");
    };

    return (
        <div className="container mt-4">
            <h2>Add Job</h2>

            <input className="form-control mb-2" placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
            <input className="form-control mb-2" placeholder="Company" onChange={(e) => setCompany(e.target.value)} />
            <input className="form-control mb-2" placeholder="Location" onChange={(e) => setLocation(e.target.value)} />
            <input className="form-control mb-2" placeholder="Description" onChange={(e) => setDescription(e.target.value)} />

            <button className="btn btn-success" onClick={handleAddJob}>
                Add Job
            </button>
        </div>
    );
}

export default AddJob;