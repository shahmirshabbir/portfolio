import "./globals.css";
import data from "../data/data.json";

export const metadata = {
  title: `${data.profile.name || "Portfolio"} — ${data.profile.role || "AI Engineer"}`,
  description: data.profile.tagline || "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
