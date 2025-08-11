import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/Providers";



export const metadata: Metadata = {
  title: "TCC - The Compassion Collaborative",
  description: "The Compassion Collaborative",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/proxima-nova" />
      </head>

      <body
        suppressHydrationWarning
        className={`antialiased`}

      >
        <Providers >
          {children}

        </Providers>
      </body>
    </html>
  );
}
