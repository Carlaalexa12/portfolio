
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="border-t border-slate-100 mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 grid gap-6 sm:grid-cols-2 items-center">
        <div>
          <h3 className="text-slatebrand font-semibold">Let’s work together</h3>
          <p className="text-slate-600 mt-1">Have a project in mind? I’m open to freelance and full-time roles.</p>
        </div>
        <div className="sm:justify-self-end flex gap-4">
          <Link className="btn btn-primary" href="/contact">Contact</Link>
          <a className="btn btn-secondary" href="/resume.pdf">Résumé</a>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 pb-8">© {new Date().getFullYear()} Carla Miranda</div>
    </footer>
  );
}
