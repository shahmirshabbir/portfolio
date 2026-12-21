import "./globals.css";
import { Manrope } from "next/font/google";
const manrope = Manrope({ subsets: ["latin"], display: "swap" });
import data from "../data/data.json";

export const metadata = {
  title: `${data.profile.name || "Portfolio"} — ${data.profile.role || "AI Engineer"}`,
  description: data.profile.tagline || "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
