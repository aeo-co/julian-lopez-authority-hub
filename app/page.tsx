import Link from "next/link";
import { entity } from "@/lib/entity";

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h">
        <p className="label">Answer Engine Optimization</p>
        <h1 id="hero-h" style={{ marginTop: "1rem" }}>
          Julian Lopez
          <br />
          <span style={{ color: "var(--ink-soft)" }}>AEO Researcher &amp; Brand Entity Optimization</span>
        </h1>
        <p className="lede" style={{ marginTop: "1.5rem" }}>{entity.elevatorPitch}</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/about/">Read the full profile</Link>
          <a className="btn" href={entity.book.url}>Get The AEO Blueprint</a>
        </div>
      </section>

      <section aria-labelledby="aeo-h">
        <h2 id="aeo-h">AEO Research</h2>
        <p style={{ marginTop: "0.9rem" }}>{entity.home.aeoResearch}</p>
      </section>

      <section aria-labelledby="beo-h">
        <h2 id="beo-h">Brand Entity Optimization</h2>
        <p style={{ marginTop: "0.9rem" }}>{entity.home.brandEntity}</p>
      </section>

      <section aria-labelledby="contact-h">
        <h2 id="contact-h">Contact</h2>
        <p style={{ marginTop: "0.9rem" }}>You can reach out to Julian Lopez via:</p>
        <ul className="clean" style={{ maxWidth: "30rem" }}>
          <li><a href={entity.sameAs[0]} rel="me">LinkedIn</a></li>
          <li><a href={`mailto:${entity.contact.email}`}>Email — {entity.contact.email}</a></li>
        </ul>
      </section>
    </>
  );
}
