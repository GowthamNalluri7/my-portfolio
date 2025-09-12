import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertTriangle } from "lucide-react";

const FORMSPREE_ID = "mpwjnwkv"; // e.g. xyzabcd

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    // simple client validation
    const name = data.get("name")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const message = data.get("message")?.toString().trim();
    const newErrors = {};
    if (!name) newErrors.name = "Please enter your name.";
    if (!email || !/^\S+@\S+\.\S+$/.test(email))
      newErrors.email = "Please enter a valid email.";
    if (!message) newErrors.message = "Please write a message.";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json();

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        // surface Formspree validation errors if any
        setErrors({
          form: json?.error || "Something went wrong. Please try again.",
        });
        setStatus("error");
      }
    } catch (err) {
      setErrors({ form: "Network error. Please try again." });
      setStatus("error");
    }
  };

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4">
        <motion.h1
          className="text-3xl md:text-4xl font-semibold tracking-tight flex items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Mail className="size-7 text-indigo-300" />
          Contact
        </motion.h1>

        {/* success / error banner */}
        {status === "success" && (
          <div className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 text-emerald-200 px-4 py-3 flex items-center gap-2">
            <CheckCircle2 className="size-5" />
            Your message has been sent. I’ll reply to you at your email soon.
          </div>
        )}
        {status === "error" && (
          <div className="mt-6 rounded-2xl border border-rose-300/30 bg-rose-300/10 text-rose-200 px-4 py-3 flex items-center gap-2">
            <AlertTriangle className="size-5" />
            {errors.form || "Something went wrong. Please try again."}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
        >
          {/* honeypot for bots */}
          <input
            type="text"
            name="_gotcha"
            className="hidden"
            tabIndex="-1"
            autoComplete="off"
          />

          {/* subject override (optional) */}
          <input
            type="hidden"
            name="_subject"
            value="New message from gowtham.dev contact form"
          />

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-white/70 mb-1">Name</label>
              <input
                name="name"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 outline-none focus:border-indigo-300/50"
                placeholder="Your name"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-1">Email</label>
              <input
                type="email"
                name="email"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 outline-none focus:border-indigo-300/50"
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-300">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm text-white/70 mb-1">Message</label>
            <textarea
              name="message"
              rows={6}
              className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 outline-none focus:border-indigo-300/50"
              placeholder="Please send a message"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-rose-300">{errors.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-white/60">
              I’ll reply to{" "}
              <span className="text-white/90 font-medium">your email</span>.
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2 shadow hover:-translate-y-0.5 transition disabled:opacity-60"
            >
              <Send className="size-4" />
              {status === "sending" ? "Sending…" : "Send"}
            </button>
          </div>
        </form>

        {/* direct email option */}
        <p className="mt-4 text-sm text-white/70">
          Prefer email? Write to{" "}
          {/* <a className="underline" href="mailto:gowthamnalluri57@gmail.com">
            gowthamnalluri57@gmail.com
          </a> */}
          <a
            className="underline"
            href="https://mail.google.com/mail/?view=cm&to=gowthamnalluri57@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            gowthamnalluri57@gmail.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}
