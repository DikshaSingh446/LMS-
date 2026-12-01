
import { useState } from "react";
import API from "../api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleForgotPassword = async () => {
    if (!email) {
      setMessage("Please enter your registered email.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await API.post("/auth/forgot-password", {
        email
      });

      setMessage(res.data.message || "Reset link sent successfully!");

    } catch (error) {
      console.log("FORGOT PASSWORD ERROR:", error);

      setMessage(
        error.response?.data?.message ||
        "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
        <h3>Forgot Password</h3>

        <p>Enter your registered email address.</p>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={handleForgotPassword}
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        {message && (
          <p className="mt-3 text-center">{message}</p>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
