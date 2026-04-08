import { useState } from "react";
import axios from "axios";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () => {
        await axios.post("http://localhost:5000/api/auth/register", {
            name,
            email,
            password
        });

        alert("User Registered");
    };

    return (
        <div className="container mt-5">
            <div className="card p-4 shadow">
                <h2 className="text-center">Register</h2>

                <input className="form-control mb-2" placeholder="Name" onChange={(e) => setName(e.target.value)} />
                <input className="form-control mb-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                <input className="form-control mb-2" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

                <button className="btn btn-success w-100" onClick={handleRegister}>
                    Register
                </button>
            </div>
        </div>
    );
}

export default Register;