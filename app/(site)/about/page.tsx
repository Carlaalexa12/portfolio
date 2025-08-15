import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-alata">
      <Header />

      {/* Full Hero */}
      <section className="relative h-screen bg-[#364455] text-white flex items-center justify-center overflow-hidden">
        {/* Background Image - Aviation blueprint style */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('/images/aviation-blueprint.jpg')"
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <div className="w-40 h-40 mx-auto mb-6 rounded-full border-4 border-[#568495] overflow-hidden shadow-lg">
            <Image
              src="/profile.jpg"
              alt="My portrait"
              width={160}
              height={160}
              className="object-cover"
            />
          </div>
          <h1
            className="text-6xl font-bold mb-4"
            style={{ fontFamily: "ITC Motter Corpus, sans-serif" }}
          >
            Carla Miranda
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Designing experiences that soar above the ordinary — blending code,
            design, and aviation-inspired precision.
          </p>
        </div>

        {/* Wave Transition */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#568495"
            d="M0,224L60,197.3C120,171,240,117,360,117.3C480,117,600,171,720,176C840,181,960,139,1080,128C1200,117,1320,139,1380,149.3L1440,160V320H0Z"
          ></path>
        </svg>
      </section>

      {/* Main Content */}
      <main className="flex-1">
        {/* About Text Section */}
        <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className="text-4xl mb-6 text-[#364455] font-bold"
              style={{ fontFamily: "ITC Motter Corpus, sans-serif" }}
            >
              Who I Am
            </h2>
            <p className="text-lg text-[#364455] mb-6">
              I’m a creative front-end developer and designer passionate about
              crafting smooth, visually appealing experiences. My work draws
              inspiration from the elegance of aviation and the flow of waves —
              creating products that feel effortless.
            </p>
            <p className="text-lg text-[#364455]">
              With a background in both design and development, I bring ideas to
              life with precision, creativity, and a focus on user experience.
            </p>
          </div>
          <div className="relative">
            <Image
              src="/airp.jpg"
              alt="Airplane cockpit"
              width={300}
              height={200}
              className="rounded-2xl shadow-xl"
            />
          </div>
        </section>

        {/* Skills Section */}
        <section className="bg-[#568495] text-white py-20 relative">
          <div className="max-w-5xl mx-auto px-6">
            <h2
              className="text-4xl font-bold mb-8"
              style={{ fontFamily: "ITC Motter Corpus, sans-serif" }}
            >
              My Skills
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                "React",
                "Tailwind CSS",
                "JavaScript ES6+",
                "Adobe Illustrator",
                "Wireframing",
                "UI/UX Design"
              ].map((skill) => (
                <div
                  key={skill}
                  className="bg-white text-[#364455] px-6 py-4 rounded-lg shadow hover:scale-105 transition text-center font-semibold"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* Call to Action */}
        <section className="py-20 text-center bg-white">
          <h2
            className="text-4xl mb-4 text-[#364455] font-bold"
            style={{ fontFamily: "ITC Motter Corpus, sans-serif" }}
          >
            Let’s Build Something Amazing
          </h2>
          <p className="text-lg text-[#364455] mb-8">
            Have a project in mind? Let’s connect and make it fly.
          </p>
          <a
            href="mailto:your.email@example.com"
            className="inline-block px-8 py-3 bg-[#568495] text-white rounded-full font-semibold hover:bg-[#466d76] transition"
          >
            Contact Me
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}

