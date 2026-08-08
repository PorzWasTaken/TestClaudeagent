import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";

// `login()` has a randomized artificial delay (see lib/auth.ts) to model a
// real network call. Asserting on its result with a fixed `setTimeout` +
// synchronous assertion is what makes a login test flaky: the wait can
// finish before the request resolves under load, or after it in a fast
// run. Every assertion below instead uses `findBy*`/`waitFor`, which polls
// until the expectation holds (or a generous default timeout elapses),
// so the test is deterministic regardless of how long the mock call takes.

describe("LoginForm", () => {
  it("shows an error for an invalid email", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.type(screen.getByLabelText(/password/i), "password123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
  });

  it("shows an error for a short password", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "user@example.com");
    await user.type(screen.getByLabelText(/password/i), "short");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText(/at least 8 characters/i)).toBeInTheDocument();
  });

  it("signs in with valid credentials", async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText(/email/i), "user@example.com");
    await user.type(screen.getByLabelText(/password/i), "password123");

    const submitButton = screen.getByRole("button", { name: /sign in/i });
    await user.click(submitButton);

    // Pending state is visible immediately...
    expect(screen.getByRole("button", { name: /signing in/i })).toBeDisabled();

    // ...and resolves to success once the mock request completes.
    expect(await screen.findByText(/signed in/i)).toBeInTheDocument();
  });
});
