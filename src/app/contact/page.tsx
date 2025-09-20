export default function ContactPage() {
  return (
    <section className="max-w-lg mx-auto space-y-6">
      <h2 className="text-3xl font-bold text-yellow-600">Contact Us</h2>
      <p className="text-gray-700">
        Order now or let us know your feedback!
      </p>

      <form className="space-y-4 bg-yellow-100 p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-black p-2 rounded bg-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-black p-2 rounded bg-white"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-black p-2 rounded bg-white"
        />
        <button
          type="submit"
          className="w-full bg-black text-yellow-400 font-bold p-2 rounded hover:bg-gray-800"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
