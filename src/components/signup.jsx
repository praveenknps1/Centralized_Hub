import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "../stylingPart/signup.css"

function Signup() {
    const [formData, setFormData] = useState({ username: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Fetch existing users from localStorage or initialize as empty array
        const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

        // Check if username or email already exists
        const userExists = existingUsers.some(
            (user) => user.username === formData.username || user.email === formData.email
        );

        if (userExists) {
            toast.error("⚠️ Username or email already exists!", {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }

        // Add new user to the users array
        const updatedUsers = [...existingUsers, formData];
        localStorage.setItem("users", JSON.stringify(updatedUsers));

        toast.success("✅ Signup successful! Redirecting to login...", {
            position: "top-right",
            autoClose: 2500,
        });

        setTimeout(() => navigate("/"), 3000);
    };

    return (
        <div className="signup-container">
            <form className="signup-form" onSubmit={handleSubmit}>
                <input
                    className="signup-input"
                    type="text"
                    placeholder="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />
                <input
                    className="signup-input"
                    type="email"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    className="signup-input"
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <input className="signup-button" type="submit" value="Sign Up" />
            </form>

            <ToastContainer />
        </div>
    );
}

export default Signup;
