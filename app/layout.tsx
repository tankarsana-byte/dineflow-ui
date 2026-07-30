import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/dashboard/theme-provider";

export const metadata: Metadata = {
  title: "DineFlow AI | Smart Restaurant Management System",
  description:
    "DineFlow AI is a restaurant operating system for real-time orders, kitchen load, table occupancy, inventory and AI-powered restaurant intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
