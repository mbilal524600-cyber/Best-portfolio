export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-gray-950 px-6 py-20 text-white md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="text-center md:text-left">
          <p className="text-sm tracking-widest text-blue-500">
            03 / CONTACT ME
          </p>
          <h2 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl lg:text-7xl">
            Contact Me
          </h2>
          <a
            href="https://wa.me/923030962890"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-lg"
          >
            Chat on WhatsApp
          </a>
        </div>

        <form className="space-y-6">
          <div>
            <label htmlFor="contact-name" className="mb-2 block font-medium">
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              className="w-full rounded-lg border border-gray-700 bg-black px-4 py-3 text-white outline-none transition-colors focus:border-blue-500"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block font-medium">
              Your Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="w-full rounded-lg border border-gray-700 bg-black px-4 py-3 text-white outline-none transition-colors focus:border-blue-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block font-medium">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              required
              className="w-full resize-y rounded-lg border border-gray-700 bg-black px-4 py-3 text-white outline-none transition-colors focus:border-blue-500"
              placeholder="Write your message"
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
