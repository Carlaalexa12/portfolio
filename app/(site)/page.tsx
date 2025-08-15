
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";
import { getProjects } from "@/lib";

export default function Page(){
  const projects = getProjects();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24">
            <p className="eyebrow">Portfolio</p>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-slatebrand">Carla Miranda</h1>
            <p className="text-slate-600 mt-4 max-w-2xl">Web designer crafting minimal, functional interfaces with a strong typographic foundation and clear systems thinking.</p>
            <div className="mt-6 flex gap-3">
              <a href="/work" className="btn btn-primary">View Work</a>
              <a href="/about" className="btn btn-secondary">About</a>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-3xl font-semibold">My Brand Guidelines</h2>
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <img src="/variant.png" alt="Logo variant" />
      <img src="/color.png" alt="Color palette" />
      <img src="/typography.png" alt="Typography" />
    </div>
  </div>
</section>

      
      </main>
      <Footer />
    </div>
  );
}
