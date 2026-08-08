"use client";

import { useState, type FormEvent } from "react";
import { login } from "@/lib/auth";

type Status = "idle" | "pending" | "error" | "success";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("pending");
    setError(null);

    const result = await login(email, password);

    if (result.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setError(result.error);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {status === "error" && error && <p className="error">{error}</p>}
      {status === "success" && <p className="success">Signed in ✔</p>}

      <button type="submit" disabled={status === "pending"}>
        {status === "pending" ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
