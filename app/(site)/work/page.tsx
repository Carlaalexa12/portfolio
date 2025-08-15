
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";
import { getProjects } from "@/lib";


export default function Work() {
  const projects = getProjects();

  // Palette background classes for each project
  const bgColors = [
    "bg-[#364455] text-white",
    "bg-[#568495] text-white",
    "bg-white text-[#364455]"
  ];

  return (
<div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-gray-50">

    <Header />
<main className="font-alata">
      {/* Hero */}
      <section className="bg-[#364455] text-white text-center relative">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h1
            className="text-5xl font-bold mb-4"
            style={{ fontFamily: "ITC Motter Corpus, sans-serif" }}
          >
            My Work
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            A journey through my projects — from first prototypes to high
            fidelity designs.
          </p>
        </div>
      
      </section>

      {/* Projects */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {projects.map((project, idx) => (
          <ProjectCard
            key={idx}
            {...project}
            reverse={idx % 2 !== 0}
            bgColor={bgColors[idx % bgColors.length]}
          />
        ))}
      </div>
    </main>
    <Footer />
    </div>
    
  );
}
