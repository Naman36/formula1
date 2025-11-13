import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "F1 Analysis",
  description: "Formula 1 Race Analysis and Statistics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-f1-black text-white antialiased`}>
        <nav className="border-b border-f1-darkGray bg-f1-black/95 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <a href="/" className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-f1-red rounded-lg flex items-center justify-center font-bold text-xl">
                    F1
                  </div>
                  <span className="font-bold text-xl">Analysis</span>
                </a>
              </div>
              <div className="flex space-x-4">
                <a
                  href="/"
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-f1-darkGray transition-colors"
                >
                  Home
                </a>
                <a
                  href="/meetings"
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-f1-darkGray transition-colors"
                >
                  Meetings
                </a>
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">{children}</main>
        <footer className="border-t border-f1-darkGray mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-center text-f1-silver text-sm">
              Data provided by OpenF1 API
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

