import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "VELYRA ERP — Next-Generation Enterprise Resource Planning",
    template: "%s | VELYRA ERP",
  },
  description:
    "AI-natives Enterprise Resource Planning System. Finance, HR, Supply Chain, Manufacturing, Sales & CRM — alles in einer Plattform.",
  keywords: [
    "ERP",
    "Enterprise Resource Planning",
    "AI",
    "Finance",
    "HR",
    "Supply Chain",
    "Manufacturing",
    "CRM",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
