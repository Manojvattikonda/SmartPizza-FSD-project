import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                "http://localhost:8081/api/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "userId",
                response.data.userId
            );

            localStorage.setItem(
                "userName",
                response.data.name
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            alert("Login Successful");

            navigate("/pizzas");

        } catch (error) {

            console.log(error);

            alert("Login Failed");
        }
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background:
                    "linear-gradient(135deg, #ff9a3c, #ff6b35)",
                fontFamily: "Arial, sans-serif"
            }}
        >

            <div
                style={{
                    backgroundColor: "white",
                    padding: "40px",
                    borderRadius: "20px",
                    width: "380px",
                    boxShadow:
                        "0 10px 30px rgba(0,0,0,0.2)",
                    textAlign: "center"
                }}
            >

                <h1
                    style={{
                        marginBottom: "10px",
                        color: "#ff6b35"
                    }}
                >
                    🍕 Smart Pizza
                </h1>

                <h3
                    style={{
                        color: "#555",
                        marginBottom: "30px"
                    }}
                >
                    Welcome Back
                </h3>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    style={{
                        width: "100%",
                        padding: "12px",
                        marginBottom: "15px",
                        borderRadius: "8px",
                        border: "1px solid #ccc"
                    }}
                />

                <div
                    style={{
                        position: "relative"
                    }}
                >

                    <input
                        type={
                            showPassword
                                ? "text"
                                : "password"
                        }
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        style={{
                            width: "100%",
                            padding: "12px",
                            borderRadius: "8px",
                            border: "1px solid #ccc"
                        }}
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(
                                !showPassword
                            )
                        }
                        style={{
                            position: "absolute",
                            right: "10px",
                            top: "10px",
                            border: "none",
                            background: "none",
                            cursor: "pointer"
                        }}
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </button>

                </div>

                <button
                    onClick={handleLogin}
                    style={{
                        width: "100%",
                        marginTop: "20px",
                        padding: "12px",
                        backgroundColor: "#ff6b35",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }}
                >
                    Login
                </button>

                <p
                    style={{
                        marginTop: "20px"
                    }}
                >
                    New User?{" "}
                    <Link
                        to="/register"
                        style={{
                            color: "#ff6b35",
                            fontWeight: "bold",
                            textDecoration: "none"
                        }}
                    >
                        Register Here
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default LoginPage;