import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      if (!email || !password) {
        alert("Please enter email and password");
        return;
      }

      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/dashboard");

    } catch (err) {
    console.log("LOGIN ERROR:", err);

    if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Backend response:", err.response.data);

        alert(
            err.response.data.message ||
            "Login failed. Please check your credentials."
        );

    }  else {
        alert("Something went wrong: " + err.message);
    }
}

  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card p-4">

            <h3 className="text-center mb-3">
              Login
            </h3>

            <input
              className="form-control mb-2"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="form-control mb-3"
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <div
              className="mt-3 text-center">
              <Link to ="/forgot-password">
                Forgot Password
              </Link>
            </div>
            <button
              className="btn btn-primary w-100"
              onClick={handleLogin}
            >
              Login
            </button>

            <p className="mt-3 text-center">

              Don't have an account?

              <Link to="/register"> Register</Link>

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;