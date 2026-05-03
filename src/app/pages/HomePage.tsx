import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { Solutions } from "../components/Solutions";
import { About } from "../components/About";
import { CaseStudies } from "../components/CaseStudies";
import { Careers } from "../components/Careers";
import { Contact } from "../components/Contact";

export function HomePage() {
  return (
    <main className="bg-slate-950 text-white antialiased">
      <Hero />
      <section id="services">
        <Services />
      </section>
      <section id="solutions">
        <Solutions />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="case-studies">
        <CaseStudies />
      </section>
      <section id="careers">
        <Careers />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </main>
  );
}
