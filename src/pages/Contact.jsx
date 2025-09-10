export default function Contact() {
  return (
    <section className="max-w-2xl">
      <h1 className="text-3xl font-semibold mb-6">Contact</h1>
      <form
        action="https://formspree.io/f/yourformid"
        method="POST"
        className="space-y-4"
      >
        <input
          name="name"
          placeholder="Name"
          className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3"
          required
        />
        <textarea
          name="message"
          placeholder="How can I help you?"
          rows="5"
          className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3"
          required
        />
        <button className="bg-white text-black px-5 py-2 rounded-md">
          Send
        </button>
      </form>
      <p className="mt-4 text-white/70 text-sm">
        Or email:{" "}
        <a className="underline" href="mailto:you@example.com">
          you@example.com
        </a>
      </p>
    </section>
  );
}
