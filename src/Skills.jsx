const skills = [
  {
    title: "Frontend Developer",
    description: "Building responsive and engaging user interfaces.",
  },
  {
    title: "Backend Developer",
    description: "Creating server-side features and reliable APIs.",
  },
  {
    title: "Full Stack Developer",
    description: "Developing complete web applications from front to back.",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-gray-400 bg-black px-6 py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm tracking-widest text-blue-500">
            02 / MY SKILLS
          </p>
          <h2 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl md:text-7xl">
            My Skills
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 md:grid-cols-3">
          {skills.map(({ title, description }) => (
            <div
              key={title}
              className="rounded-xl border border-gray-700 bg-gray-950 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-gray-900 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <h3 className="text-xl font-bold text-white md:text-2xl">
                {title}
              </h3>
              <p className="mt-4 leading-7 text-gray-300">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
