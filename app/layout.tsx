import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TestClaudeagent",
  description: "Scaffolded app with login and dark mode",
};

// Runs before React hydrates so the correct theme is set on <html> with no
// flash of the wrong theme. Falls back to the OS preference when the user
// hasn't chosen one yet.
const themeBootstrapScript = `
(function () {
  try {
    var stored = window.localStorage.getItem('theme');
    var theme = stored === 'dark' || stored === 'light'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
