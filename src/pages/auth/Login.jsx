import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axiosConfig";
import { saveAuth } from "../../utils/auth";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await API.post("/auth/login", form);

            saveAuth(response.data);

            const role = response.data.role;

            if (role === "ADMIN") {
                navigate("/admin");
            } 
            else if (role === "DOCTOR") {
                navigate("/doctor");
            } 
            else {
                navigate("/reception");
            }

        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Invalid username or password"
            );
        }
    };

    return (
        <div className="auth-container">

            <form className="auth-box" onSubmit={handleSubmit}>

                <h2>Hospital Login</h2>

                {error && <p className="error">{error}</p>}

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?{" "}
                    <span
                        className="link"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </span>
                </p>

            </form>

        </div>
    );
}

export default Login;