import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Login.css";

import loginBackground from "../../assets/images/login_bg_3.svg";
import gapLogo from "../../assets/images/gap-logo.svg";
import emailIcon from "../../assets/images/email.svg";
import passwordIcon from "../../assets/images/password.svg";

import { API_URLS } from "../../api/apiUrls";

function Login() {
    const navigate = useNavigate();
    const emailInputRef = useRef(null);
    const toastTimerRef = useRef(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [toast, setToast] = useState({
        show: false,
        message: "",
        isError: false,
    });

    const showToast = (message, isError = false) => {
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }

        setToast({
            show: true,
            message,
            isError,
        });

        toastTimerRef.current = setTimeout(() => {
            setToast((previousToast) => ({
                ...previousToast,
                show: false,
            }));
        }, 2800);
    };

    useEffect(() => {
        const rememberedEmail = localStorage.getItem("rememberedEmail");
        const rememberFlag = localStorage.getItem("rememberFlag");

        if (rememberedEmail && rememberFlag === "true") {
            setEmail(rememberedEmail);
            setRememberMe(true);

            showToast("Welcome back! We filled your email.");
        }

        emailInputRef.current?.focus();

        return () => {
            if (toastTimerRef.current) {
                clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    const validateCredentials = () => {
        let isValid = true;

        const trimmedEmail = email.trim();

        setEmailError("");
        setPasswordError("");

        const emailRegex =
            /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;

        // Email validation
        if (!trimmedEmail) {
            setEmailError("Please enter your email.");
            isValid = false;
        } else if (!emailRegex.test(trimmedEmail)) {
            setEmailError("Please enter a valid email.");
            isValid = false;
        }

        // Password validation
        if (!password.trim()) {
            setPasswordError("Please enter your password.");
            isValid = false;
        }

        return isValid;
    };

    const handleLogin = async (event) => {
        event.preventDefault();

        // Hide any old toast before validating
        setToast({
            show: false,
            message: "",
            isError: false,
        });

        const isValid = validateCredentials();

        // Do not call API and do not show toast
        // when email/password validation fails
        if (!isValid) {
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(API_URLS.ADMIN_LOGIN, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },

                body: JSON.stringify({
                    email: email.trim(),
                    password: password,
                }),
            });

            const data = await response.json();

            console.log("Login API Response:", data);

            if (
                Number(data.status_code) === 200 &&
                data.status === true
            ) {
                if (rememberMe) {
                    localStorage.setItem(
                        "rememberedEmail",
                        email.trim()
                    );

                    localStorage.setItem(
                        "rememberFlag",
                        "true"
                    );
                } else {
                    localStorage.removeItem(
                        "rememberedEmail"
                    );

                    localStorage.setItem(
                        "rememberFlag",
                        "false"
                    );
                }

                showToast(
                    data.message || "Login successfully."
                );

                setTimeout(() => {
                    navigate("/dashboard", {
                        replace: true,
                    });
                }, 800);

                return;
            }

            // API credential error only
            showToast("Invalid credentials.", true);

            setIsLoading(false);

        } catch (error) {
            console.error("Login API Error:", error);

            // Network/server error only
            showToast(
                "Unable to connect to the server.",
                true
            );

            setIsLoading(false);
        }
    };
    const handleClearEmail = () => {
        setEmail("");

        setTimeout(() => {
            emailInputRef.current?.focus();
        }, 0);
    };

    return (
        <div className="login_page_wraper_bg">
            <div className="login_page_wraper">
                {/* LEFT SECTION */}

                <div className="login_page_wraper_l">
                    <img
                        className="login_bg_image"
                        src={loginBackground}
                        alt="Login background"
                    />

                    <div className="welcome_text">
                        <h4>Welcome to</h4>

                        <h1>UFL Admin Portal</h1>

                        <p>Sign in to monitor your platform efficiently</p>
                    </div>
                </div>

                {/* RIGHT SECTION */}

                <div className="login_page_wraper_r">
                    <div className="login-container">
                        <div className="login-card">
                            <div className="brand">
                                <span className="logo-bg">
                                    <img
                                        className="logo-img"
                                        src={gapLogo}
                                        alt="Global Admin Portal"
                                    />
                                </span>

                                <h1>UFL Global Admin Portal</h1>

                                <p>
                                    Enter your credentials to access the Global Admin Portal
                                </p>
                            </div>

                            <form onSubmit={handleLogin} noValidate>
                                {/* EMAIL */}

                                <div className="input-label">
                                    Email Address <span className="required">*</span>
                                </div>

                                <div
                                    className={`input-group ${emailError ? "has-error" : ""
                                        }`}
                                >
                                    <img
                                        src={emailIcon}
                                        alt="Email icon"
                                        className="input-icon"
                                    />

                                    <input
                                        ref={emailInputRef}
                                        type="email"
                                        id="email"
                                        className={`input-field ${emailError ? "input-error" : ""
                                            }`}
                                        placeholder="Enter Your Email Address"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(event) => {
                                            const value = event.target.value;

                                            setEmail(value);

                                            if (emailError) {
                                                setEmailError("");
                                            }
                                        }}
                                    />

                                    {email.length > 0 && (
                                        <i
                                            className="fa-solid fa-xmark"
                                            id="clearEmail"
                                            onClick={() => {
                                                setEmail("");
                                                setEmailError("");
                                                emailInputRef.current?.focus();
                                            }}
                                        ></i>
                                    )}

                                    {emailError && (
                                        <span className="error-message">
                                            {emailError}
                                        </span>
                                    )}
                                </div>

                                {/* PASSWORD */}

                                <div className="input-label">
                                    Password <span className="required">*</span>
                                </div>

                                <div
                                    className={`input-group ${passwordError ? "has-error" : ""
                                        }`}
                                >
                                    <img
                                        src={passwordIcon}
                                        alt="Password icon"
                                        className="input-icon"
                                    />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        className={`input-field ${passwordError ? "input-error" : ""
                                            }`}
                                        placeholder="Enter Your Password"
                                        autoComplete="current-password"
                                        value={password}
                                        onChange={(event) => {
                                            setPassword(event.target.value);

                                            if (passwordError) {
                                                setPasswordError("");
                                            }
                                        }}
                                    />

                                    <i
                                        className={
                                            showPassword
                                                ? "fas fa-eye toggle-icon fa-eye-slash"
                                                : "fas fa-eye toggle-icon"
                                        }
                                        onClick={() =>
                                            setShowPassword(
                                                (previous) => !previous
                                            )
                                        }
                                    ></i>

                                    {passwordError && (
                                        <span className="error-message">
                                            {passwordError}
                                        </span>
                                    )}
                                </div>

                                {/* KEEP ME SIGNED IN */}

                                <div className="options">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            id="rememberCheckbox"
                                            checked={rememberMe}
                                            onChange={(event) =>
                                                setRememberMe(event.target.checked)
                                            }
                                        />

                                        <span>Keep me signed in</span>
                                    </label>
                                </div>

                                {/* SIGN IN BUTTON */}

                                <button
                                    type="submit"
                                    className="login-btn"
                                    id="loginButton"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <i className="fas fa-spinner fa-pulse"></i>
                                            Welcome!
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-lock"></i>
                                            Sign In
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    <footer className="login-footer">
                        <p className="copyright_text">
                            © 2026{" "}
                            <a
                                href="https://www.unfoldlabs.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                UnfoldLabs Inc.
                            </a>{" "}
                            All Rights Reserved.
                        </p>
                    </footer>
                </div>
            </div>

            {/* TOAST */}

            <div
                className={`message-toast ${toast.show ? "show" : ""}`}
                style={{
                    borderLeftColor: toast.isError
                        ? "#f97316"
                        : "#38bdf8",
                }}
            >
                <i
                    className="fas fa-circle-info"
                    style={{ marginRight: "6px" }}
                ></i>

                <span>{toast.message}</span>
            </div>
        </div>
    );
}

export default Login;