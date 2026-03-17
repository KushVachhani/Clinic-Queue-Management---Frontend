"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../lib/auth";
import { loginAPI } from "../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setsubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setsubmitting(true);

    try {
      const data = await loginAPI(email, password);
      login(data.token, data.user);

      const role = data.user.role;
      if (role === "admin") router.push("/admin");
      else if (role === "patient") router.push("/patient");
      else if (role === "doctor") router.push("/doctor");
      else if (role === "receptionist") router.push("/receptionist");
      else router.push("/");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login failed");
      }
    } finally {
      setsubmitting(false);
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h1 className="text-black">Clinic Queue</h1>
        <p className="subtitle">Sign in</p>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="text-black">Email</label>
            <input
              type="email"
              className="form-input text-black"
              placeholder="so@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="text-black">Password</label>
            <input
              type="password"
              placeholder="123456"
              className="form-input text-black"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={submitting}
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
