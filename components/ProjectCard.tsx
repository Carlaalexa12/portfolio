type ProjectProps = {
  title: string;
  cover?: string;
  tools?: string;
  description?: string;
  github?: string;
  images?: string[];
  reverse?: boolean;
  bgColor?: string;
};

export default function ProjectCard({
  title,
  cover,
  tools,
  description,
  github,
  images,
  reverse = false,
  bgColor = "bg-white text-[#364455]"
}: ProjectProps) {
  return (
    <section
      className={`${bgColor} rounded-3xl shadow-lg p-8 my-12 transition transform hover:scale-[1.01]`}
    >
      <div
        className={`flex flex-col ${
          reverse ? "md:flex-row-reverse" : "md:flex-row"
        } items-center gap-8`}
      >
        {cover && (
          <div className="flex-1">
            <img
              src={cover}
              alt={title}
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        )}

        <div className="flex-1">
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "ITC Motter Corpus, sans-serif" }}
          >
            {title}
          </h2>

          {tools && (
            <p className="text-sm opacity-80 mb-2">
              <strong>Tools:</strong> {tools}
            </p>
          )}

          {description && <p className="mb-4">{description}</p>}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2 bg-[#568495] text-white font-semibold rounded-lg shadow hover:bg-[#466d76] transition mb-4"
            >
              View on GitHub
            </a>
          )}

          
        </div>
        
      </div>

      

      {images && images.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4 mt-8">
          {images.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`${title} screenshot ${idx + 1}`}
              className={`rounded-lg shadow ${
                title.toLowerCase().includes("wireframe")
                  ? "w-full"
                  : "object-cover"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

