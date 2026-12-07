import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Interactions } from "@/components/ui/interactions";

export const metadata: Metadata = {
  title: "Nikhil Jain | Frontend Developer",
  description:
    "Portfolio of Nikhil Jain — Frontend Developer specializing in React.js, Next.js and modern web experiences.",
  applicationName: "Nikhil Jain Portfolio",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    title: "Nikhil Jain | Frontend Developer",
    description:
      "Building thoughtful digital experiences with React.js and Next.js.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070812",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Interactions />
        {children}
      </body>
    </html>
  );
}
