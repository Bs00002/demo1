import { Contact } from "../components/Contact";

export function ContactPage() {
  return (
    <main className="bg-slate-950">
      <section className="relative overflow-hidden px-6 py-24 lg:px-8 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(59,130,246,0.2),transparent_32%),radial-gradient(circle_at_70%_20%,rgba(6,182,212,0.14),transparent_24%)]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-blue-300/80">Contact</p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Let's scope the technology program your business needs next.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            Share your goals, constraints, and timeline. Our team will respond with a practical next step for strategy, delivery, or managed operations.
          </p>
        </div>
      </section>
      <Contact />
    </main>
  );
}
