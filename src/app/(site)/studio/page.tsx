import type { Metadata } from "next";
import Link from "next/link";
import NewsletterForm from "@/components/site/NewsletterForm";
import { PROJECTS, GST_DISCORD, type ProjectSlug } from "@/data/projects";

export const metadata: Metadata = {
  title: "Kazper's Echo · Game Studio",
  description:
    "Kazper's Echo is the in-house game studio of Kazper Kreative, building original games on Unreal Engine 5: Ghost Strike Team (Early Access Jan 14, 2027) and Jimothy's Adventure (out now).",
  alternates: { canonical: "/studio" },
};

// The slate, flagship first; cards are built from src/data/projects.ts.
const WORKS = (["gst", "jimothy", "vengeance"] as ProjectSlug[]).map((slug) => {
  const p = PROJECTS[slug];
  return {
    proj: slug,
    statusClass: p.statusClass,
    status: p.status,
    art: p.art,
    tags: [
      ...(p.flag ? [{ flag: true, label: p.flag }] : []),
      ...p.tags.map((t) => ({ flag: false, label: t })),
    ],
    title: p.title,
    desc: p.desc,
    meta: p.meta.split(" · "),
  };
});

const PILLARS = [
  { ic: "◇", h: "World-first", p: "Places worth getting lost in. Atmosphere, lore and detail before everything else." },
  { ic: "◈", h: "Systems that surprise", p: "Mechanics that interact in ways even we didn't fully plan. Depth over spectacle." },
  { ic: "◆", h: "Built with players", p: "We share early and often. The community shapes the game as it grows." },
];

const DEVLOG = [
  { date: "2026 · 12", h: "Ghost Strike Team: the store page is live", p: "Early Access opens January 14, 2027. Wishlist it on Steam and watch the first trailer." },
  { date: "2026 · 10", h: "Jimothy's Adventure is out on Steam", p: "Our first release: a raccoon stealth comedy, published by Nexxverse Games." },
];

export default function StudioPage() {
  return (
    <>
      <section className="section subhero">
        <div className="wrap studio-hero-grid">
          <div>
            <span className="kicker" data-reveal>
              Kazper&apos;s Echo · Game Studio
            </span>
            <h1 className="display" data-reveal data-delay="1">
              Original worlds,
              <br />
              built in <span className="grad-text">real time.</span>
            </h1>
            <p className="lead" data-reveal data-delay="2">
              Kazper&apos;s Echo is the in-house game studio of Kazper Kreative.
              We build our own worlds on Unreal Engine 5, and bring players
              along for every step of the journey.
            </p>
            <div className="hero-actions" data-reveal data-delay="3">
              <a href="#follow" className="btn btn-fill btn-lg">
                Follow the studio <span className="arrow">→</span>
              </a>
              <Link href="/join" className="btn btn-ghost btn-lg">
                Join the team
              </Link>
            </div>
          </div>
          <div className="studio-hero-art" data-reveal data-delay="2">
            <img className="echo-logo" src="/assets/echo.png" alt="Kazper's Echo logo" />
          </div>
        </div>
      </section>

      <section className="section-sm" id="in-the-works">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-text">
              <span className="kicker" data-reveal>
                In the works
              </span>
              <h2 data-reveal data-delay="1">
                Our games.
              </h2>
              <p className="lead" data-reveal data-delay="2">
                Ghost Strike Team heads into Early Access on January 14, 2027.
                Jimothy&apos;s Adventure is out now, and Vengeance is waiting in
                the wings.
              </p>
            </div>
          </div>
          <div className="proj-grid">
            {WORKS.map((w, i) => (
              <Link
                href={`/work/${w.proj}`}
                className="card proj-card js-proj"
                data-proj={w.proj}
                data-reveal
                data-delay={(i % 3).toString()}
                key={w.title}
              >
                <div className="proj-art">
                  <span className={`status ${w.statusClass}`}>{w.status}</span>
                  <img className="art-rect" loading="lazy" decoding="async" src={w.art} alt={w.title} style={{ aspectRatio: "16 / 10" }} />
                </div>
                <div className="proj-body">
                  <div className="proj-tags">
                    {w.tags.map((t) => (
                      <span className={t.flag ? "flag" : "tag"} key={t.label}>
                        {t.label}
                      </span>
                    ))}
                  </div>
                  <h3>{w.title}</h3>
                  <p className="dim">{w.desc}</p>
                  <div className="proj-meta">
                    {w.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-text">
              <span className="kicker" data-reveal>
                Studio pillars
              </span>
              <h2 data-reveal data-delay="1">
                What we care about.
              </h2>
            </div>
          </div>
          <div className="grid g-3">
            {PILLARS.map((p, i) => (
              <div className="card path-card" data-reveal data-delay={(i % 3).toString()} key={p.h}>
                <div className="path-ic">{p.ic}</div>
                <h4>{p.h}</h4>
                <p className="dim">{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-text">
              <span className="kicker" data-reveal>
                Devlog
              </span>
              <h2 data-reveal data-delay="1">
                From the studio floor.
              </h2>
            </div>
          </div>
          <div className="grid" style={{ gap: 0 }}>
            {DEVLOG.map((d, i) => (
              <a href="#follow" className="devrow" data-reveal data-delay={(i % 3).toString()} key={d.date}>
                <span className="devdate">{d.date}</span>
                <div className="devbody">
                  <h4>{d.h}</h4>
                  <p className="dim">{d.p}</p>
                </div>
                <span className="arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="follow">
        <div className="wrap">
          <div className="cta-band" data-reveal>
            <div className="cta-glow"></div>
            <span className="kicker no-line">Join the journey</span>
            <h2>Be there from the start.</h2>
            <p className="lead">
              Devlogs, early looks, playtests and drops, straight to your inbox
              and our community.
            </p>
            <NewsletterForm
              label="Follow"
              doneLabel="✓ In"
              style={{ maxWidth: 440, margin: "22px auto 14px" }}
            />
            <div className="hero-actions">
              <a href={GST_DISCORD} target="_blank" rel="noopener" className="btn btn-ghost">
                Join the Ghost Strike Team Discord
              </a>
              <Link href="/join" className="btn btn-ghost">
                Work at the studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
