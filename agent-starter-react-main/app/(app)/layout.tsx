'use client';

import { Button } from "@/components/ui/button";
import { useSession } from '@/components/SessionContext'; // adjust path if needed

interface AppLayoutProps {
  children: React.ReactNode;
  companyName?: string;
  logo?: string;
  logoDark?: string;
}

export default function AppLayout({ children, companyName = "Reva", logo = "/logo.png", logoDark }: AppLayoutProps) {
  const { sessionStarted } = useSession();

  return (
    <>
      {!sessionStarted && (
        <header className="fixed top-0 left-0 z-50 w-full border-b border-blue-100 bg-white/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            {/* Logo */}
            <a
              href="/"
              className="flex items-center gap-2 scale-100 transition-transform duration-300 hover:scale-105"
            >
              <img
                src={logo}
                alt={`${companyName} Logo`}
                className="block h-8 dark:hidden"
              />
              <img
                src={logoDark ?? logo}
                alt={`${companyName} Logo`}
                className="hidden h-8 dark:block"
              />
              <span className="font-bold text-blue-900 text-lg">{companyName}</span>
            </a>

            {/* Navigation (hidden on mobile) */}
            <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
              <a href="#features" className="hover:text-blue-600">
                Features
              </a>
              <a href="#how-it-works" className="hover:text-blue-600">
                How It Works
              </a>
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <a
                href="https://doctorevs-web.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="rounded-xl bg-blue-600 text-white hover:bg-blue-500">
                  Launch App
                </Button>
              </a>
            </div>

            {/* Mobile Menu (hamburger) */}
            <div className="md:hidden">
              <button className="text-blue-900 hover:text-blue-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Page Content */}
      <main className="pt-20">{children}</main>
    </>
  );
}