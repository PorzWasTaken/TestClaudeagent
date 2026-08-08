import { LoginForm } from "@/components/LoginForm";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LoginPage() {
  return (
    <>
      <div className="topbar">
        <ThemeToggle />
      </div>
      <main>
        <h1>Sign in</h1>
        <LoginForm />
      </main>
    </>
  );
}
