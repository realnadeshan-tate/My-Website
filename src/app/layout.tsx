import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Venura Nadeshan — Graphic Designer & 3D Visualizer",
  description:
    "Venura Nadeshan — Multidisciplinary creative specializing in graphic design, 3D product visualization, and video editing. 2.5+ years crafting visuals that capture attention and drive results.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
