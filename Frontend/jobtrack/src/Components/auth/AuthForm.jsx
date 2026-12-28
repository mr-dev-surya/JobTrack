import { useLocation, Link } from "react-router-dom";
import background from "../../assets/desk.jpg";
import loginBack from "../../assets/loginBack.jpg";
import logo from "../../assets/head.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../auth/authService";
import { loginUser } from "../auth/authService";
import { useAuth } from "../../context/AuthContext";

export default function AuthForm() {
  const location = useLocation();
  const { login } = useAuth();
  const islogin = location.pathname === "/login";
  const [showPassword, setShowPassword] = useState(false);

  // Stores the values entered in the registration form.
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    password: "",
  });

  // Stores API error or success messages.
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Allows navigation after successful registration.
  const navigate = useNavigate();

  // Updates the corresponding form field whenever the user types.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // Sends registration details to the Spring Boot backend.
  const handleRegister = async (event) => {
    // Prevent the browser from refreshing the page.
    event.preventDefault();

    setMessage("");
    setIsSubmitting(true);

    try {
      // Send the entered details to POST /users/register.
      const response = await registerUser(formData);

      // Display the success message returned by the backend.
      setMessage(response.message || "Registration successful!");

      // Redirect to Login after successful registration.
      navigate("/login", {
        state: {
          message: response.message || "Registration successful!",
        },
      });
    } catch (error) {
      // Read the error message returned by Spring Boot.
      const errorMessage =
        error.response?.data?.message ||
        "Registration failed. Please try again.";
      console.log(error);

      setMessage(errorMessage);
    } finally {
      // Re-enable the submit button after the request finishes.
      setIsSubmitting(false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);
    try {
      const response = await loginUser({
        username: formData.username,
        password: formData.password,
      });
      const loginData = response.data;
      //stores the JWT token fr subsequent authenticated request
      localStorage.setItem("token", loginData.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: loginData.userId,
          username: loginData.username,
          fullName: loginData.fullName,
        }),
      );
      // Update the global authentication state and save login information.
      login(loginData);
      navigate("/");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        "Login failed. Please check your credentials.";

      setMessage(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Main split card: d-flex puts left and right halves side by side */}
      <div
        className="w-100 mx-3 rounded-5 overflow-hidden d-flex shadow"
        style={{
          maxWidth: "850px",
          background: "#f9f7f788",
          // background: "#abaaac70",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Left Half: Image */}
        <div className="w-50 d-none d-md-flex align-items-start justify-content-center pt-4 position-relative rounded-start-4 overflow-hidden">
          {/* Background Image */}
          <img
            src={loginBack}
            alt="Workspace"
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              objectFit: "cover",
              objectPosition: "65% center",
              zIndex: 0,
            }}
          />

          {/* Rounded Box Pinned at the Top */}
          {/* Full-Height Flex Column: Logo at Top, Text at Bottom */}
          <div
            className="position-relative p-4 text-white w-100 h-100 d-flex flex-column justify-content-between"
            style={{ zIndex: 1 }}
          >
            {/* Top: Logo */}
            <div>
              <img src={logo} alt="Logo" style={{ objectFit: "cover" }} />
            </div>

            {/* Bottom: Headings & Tagline */}
            <div>
              <h2 className="mb-3">Your next opportunity starts here</h2>

              <h6 style={{ color: "rgb(138, 152, 165)" }}>
                Keep track of applications, interviews and career progress in
                one place
              </h6>
              <div className="d-flex align-items-center m-3">
                <h4 className="mb-0">
                  <i className="bi bi-graph-up-arrow pe-2 text-success fw-bold"></i>
                </h4>
                <h5 className="mb-0">Every opportunity, one step closer.</h5>
              </div>
            </div>
          </div>
        </div>

        {/* Right Half: Form */}
        <div className="w-50 w-md-50 p-4 d-flex flex-column justify-content-center mb-3">
          <div className="text-center text-primary mt-3">
            <h2 className="mt-2 mb-1 fw-bold">
              <i
                className={`bi ${islogin ? "bi-box-arrow-in-right" : "bi-person-plus-fill"} me-2`}
              ></i>
              {islogin ? "Login" : "Register"}
            </h2>
            <small
              className="mb-4 fw-bold"
              style={{ color: "rgb(51, 52, 52)" }}
            >
              {islogin
                ? "Welcome back to Job Track"
                : "Create your Job Track account"}
            </small>
          </div>

          <form
            className="mt-3 auth-form"
            onSubmit={islogin ? handleLogin : handleRegister}
          >
            {/* Username */}
            <div className="mb-2">
              <label className="form-label fw-bold">Username</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-person-fill text-primary"></i>
                </span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter Username"
                />
              </div>
            </div>

            {!islogin && (
              <div>
                {/* Full Name */}
                <div className="mb-2">
                  <label className="form-label fw-bold">Full Name</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="bi bi-person-vcard-fill text-primary"></i>
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter Your Full name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-2">
                  <label className="form-label fw-bold">Email</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="bi bi-envelope-fill text-primary"></i>
                    </span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="Enter Your Email"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Password with View/Hide Eye Icon */}
            {/* Password with High-Contrast Eye Icon */}
            <div className="mb-2">
              <label className="form-label fw-bold">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-lock-fill text-primary"></i>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter Password"
                />
                <button
                  type="button"
                  className="input-group-text bg-light text-primary"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  style={{ cursor: "pointer" }}
                >
                  <i
                    className={`bi ${showPassword ? "bi-eye-slash-fill" : "bi-eye-fill"}`}
                  ></i>
                </button>
              </div>
            </div>

            {message && (
              <p className="text-danger text-center mt-3 mb-0">{message}</p>
            )}
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary w-100 mt-3 fw-semibold"
            >
              <i
                className={`bi ${islogin ? "bi-box-arrow-in-right" : "bi-check-circle-fill"} me-2`}
              ></i>
              {isSubmitting
                ? islogin
                  ? "Logging in..."
                  : "Registering..."
                : islogin
                  ? "Login"
                  : "Create Account"}
            </button>
          </form>

          <p className="text-center mt-3 mb-0 text-dark">
            {islogin ? "Don't have an account?" : "Already have an account?"}
            <Link
              to={islogin ? "/register" : "/login"}
              className="ms-1 text-primary fw-semibold text-decoration-underline"
            >
              {islogin ? "Register" : "Login"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
