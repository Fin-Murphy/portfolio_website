import { ART } from "@/content/art";
import { ESSAYS } from "@/content/essays";
import { PROJECTS } from "@/content/projects";

// Everything on the desk as plain HTML: hidden for screen readers and crawlers,
// shown as the whole page when WebGL isn't available.
export default function Index({ visible = false }: { visible?: boolean }) {
  return (
    <nav aria-label="Site index" className={visible ? "mx-auto max-w-3xl space-y-8 px-6 pt-40 pb-40" : "sr-only"}>
      <section>
        <h2 className="mb-3 text-xl font-semibold">Projects</h2>
        <ul className="space-y-3">
          {PROJECTS.map((p) => (
            <li key={p.slug}>
              <a href={p.repo} className="underline-offset-4 hover:text-orange-500 hover:underline">
                {p.title}
              </a>{" "}
              - {p.tagline}. {p.description} <span className="opacity-60">({p.skills.join(", ")})</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold">Essays</h2>
        <ul className="space-y-2">
          {ESSAYS.map((e) => (
            <li key={e.slug}>
              <a href={`/${e.slug}`} className="underline-offset-4 hover:text-orange-500 hover:underline">
                {e.title}
              </a>{" "}
              <span className="opacity-60">({e.date})</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold">Art</h2>
        <p>
          {ART.length} scans of drawings and paintings.{" "}
          <a href="/art" className="underline-offset-4 hover:text-orange-500 hover:underline">
            See them all
          </a>
          .
        </p>
      </section>
    </nav>
  );
}
