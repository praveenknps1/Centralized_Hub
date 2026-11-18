import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../stylingPart/login.css";

function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Match the user from the list
    const matchedUser = storedUsers.find(
      (user) =>
        user.username === formData.username &&
        user.password === formData.password,
    );

    if (matchedUser) {
      toast.success("🎉 Login successful! Redirecting to home...", {
        autoClose: 2000,
        position: "top-right",
      });
      setTimeout(() => navigate("/home"), 2500);
    } else {
      toast.error("🚫 Invalid credentials or user not registered.", {
        autoClose: 3000,
        position: "top-right",
      });
      setTimeout(() => navigate("/signup"), 3500);
    }
  };

  return (
    <>
      <div className="page-wrapper">
        {/* Heading */}
        <h1 className="hub-title">
          Welcome to the <span>Centralized Hub</span> to get Best Experience
        </h1>

        {/* Form + Image container */}
        <div className="page-container">
          {/* Left side: Login form */}
          <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
              <input
                className="login-input"
                type="text"
                placeholder="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <input
                className="login-input"
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <input className="login-button" type="submit" value="Login" />
            </form>

            <p className="login-register-text">
              Haven't registered yet?{" "}
              <Link to="/signup" className="login-link">
                Register
              </Link>
            </p>

            <ToastContainer />
          </div>

          {/* Right side: Image */}
          <div className="image-container">
            <img src="/hub.png" alt="Login illustration" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
