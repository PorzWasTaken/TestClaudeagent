export type LoginResult =
  | { ok: true; user: { email: string } }
  | { ok: false; error: string };

/**
 * Mock login call standing in for a real API request. Deliberately async
 * (with a small variable delay) so the UI/tests exercise a genuine pending
 * state instead of resolving synchronously.
 */
export async function login(email: string, password: string): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 50 + Math.random() * 100));

  if (!email.includes("@")) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (password.length < 8) {
    return { ok: false, error: "Password must be at least 8 characters." };
  }
  return { ok: true, user: { email } };
}
