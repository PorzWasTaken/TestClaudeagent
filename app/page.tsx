import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <>
      <div className="topbar">
        <ThemeToggle />
      </div>
      <main>
        <h1>TestClaudeagent</h1>
        <p>
          <Link href="/login">Go to login</Link>
        </p>
      </main>
    </>
  );
}
