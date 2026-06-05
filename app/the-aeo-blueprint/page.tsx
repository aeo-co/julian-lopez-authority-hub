import type { Metadata } from "next";
import { entity } from "@/lib/entity";
import { bookSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "The AEO Blueprint",
  description: entity.book.description,
  alternates: { canonical: "/the-aeo-blueprint/" },
};

export default function Book() {
  return (
    <article>
      <JsonLd data={bookSchema()} />
      <p className="label">Book</p>
      <h1 style={{ marginTop: "1rem" }}>
        The first book on Answer Engine Optimization: {entity.book.title}
      </h1>
      <p className="lede" style={{ marginTop: "1.25rem", maxWidth: "62ch" }}>
        {entity.book.description}
      </p>

      <section className="qa">
        <h2>{entity.book.hookTitle}</h2>
        <p style={{ marginTop: "0.6rem" }}>{entity.book.hookBody}</p>
        <div className="actions">
          <a className="btn btn-primary" href={entity.book.url}>Read on Amazon</a>
        </div>
      </section>

      <section className="qa">
        <h2>About The AEO Blueprint</h2>
        <p style={{ marginTop: "0.6rem" }}>
          This book focuses on entity-first brand optimization, structured data, and authority
          building for AI-driven experiences.
        </p>
        <h3 style={{ marginTop: "1.5rem" }}>
          Amazon best seller in Marketing for Small Businesses, Web Marketing &amp; Internet Marketing
        </h3>
        <p style={{ marginTop: "0.4rem" }}>{entity.book.bestsellerNote}</p>
      </section>

      {/* BRAIN methodology lives here (per the canonical structure) */}
      <section className="qa">
        <h2>{entity.brain.name} (Methodology)</h2>
        <p style={{ marginTop: "0.6rem" }}>
          {entity.name} is the co-creator of {entity.brain.name}, {entity.brain.summary} It
          addresses the three core requirements for AI visibility:
        </p>
        {entity.brain.pillars.map((p, i) => (
          <div key={p.title} style={{ marginTop: "1.5rem" }}>
            <h3>{i + 1}. {p.title} <span style={{ color: "var(--ink-faint)", fontWeight: 400 }}>({p.subtitle})</span></h3>
            <p style={{ marginTop: "0.4rem" }}>{p.body}</p>
          </div>
        ))}
      </section>
    </article>
  );
}
