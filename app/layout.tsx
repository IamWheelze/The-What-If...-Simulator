import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The What If...? Simulator",
  description: "Explore the paths not taken. See your future based on the choices you make today.",
  keywords: ["life choices", "decision making", "future simulation", "what if"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
