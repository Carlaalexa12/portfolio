'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-30 flex items-center justify-between">
        
        <Link href="/">
          <img src="/logo.svg" alt="Carla Miranda logo" className="h-20 w-auto" />
        </Link>

        <ul className="flex gap-6 text-sm">
          <li>
            <Link
              href="/"
              className={
                "transition duration-200 ease-quick hover:text-[#568495] " +
                (pathname === "/" ? "text-[#568495] underline underline-offset-8" : "text-[#364455]")
              }
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/work"
              className={
                "transition duration-200 ease-quick hover:text-[#568495] " +
                (pathname === "/work" ? "text-[#568495] underline underline-offset-8" : "text-[#364455]")
              }
            >
              Work
            </Link>
          </li>

          <li>
            <Link
              href="/about"
              className={
                "transition duration-200 ease-quick hover:text-[#568495] " +
                (pathname === "/about" ? "text-[#568495] underline underline-offset-8" : "text-[#364455]")
              }
            >
              About
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              className={
                "transition duration-200 ease-quick hover:text-[#568495] " +
                (pathname === "/contact" ? "text-[#568495] underline underline-offset-8" : "text-[#364455]")
              }
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}


