import bilalImage from "./assets/bilal.jpeg";

export default function Home() {
  return (
    <main
      id="home"
      className="min-h-[calc(100vh-88px)] border-b border-gray-300 bg-black text-white"
    >
      <section className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
        <div className="text-center md:text-left">
          <p className="mb-3 text-lg font-semibold uppercase tracking-widest text-blue-600">
            Hello, I&apos;m
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-8xl">
            Muhammad Bilal <span className="text-blue-600">Jamil</span>
          </h1>
          <h2 className="mt-4 text-2xl font-semibold text-gray-200 sm:text-3xl">
            Full Stack Developer
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#contact"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="rounded-lg border-2 border-blue-600 px-6 py-3 font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-lg"
            >
              View Projects
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="aspect-square w-full max-w-[18rem] overflow-hidden rounded-full shadow-xl md:max-w-[24rem]">
            <img
              src={bilalImage}
              alt="Muhammad Bilal Jamil"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
