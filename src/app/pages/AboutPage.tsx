import { About } from "../components/About";
import { Careers } from "../components/Careers";

export function AboutPage() {
  return (
    <main className="bg-slate-950">
      <section className="relative overflow-hidden px-6 py-24 lg:px-8 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(139,92,246,0.16),transparent_28%)]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-cyan-300/80">About AstraCore</p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Senior enterprise IT teams for modernization work that has to land cleanly.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">
            We combine architecture, software engineering, cybersecurity, cloud operations, and managed services into one delivery model for complex organizations.
          </p>
        </div>
      </section>
      <About />
      <Careers />
    </main>
  );
}
