
'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
export default function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-30 flex items-center justify-between">
        
        <Link href="/">
  <img src="/logo.svg" alt="Carla Miranda logo" className="h-20 w-auto" />
</Link>
        <ul className="flex gap-6 text-sm">
          {nav.map(item => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={"transition duration-200 ease-quick hover:text-tealbrand " + (active ? "text-tealbrand underline underline-offset-8" : "text-slate-700")}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
