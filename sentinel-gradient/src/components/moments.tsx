"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Home: Engagement Path, scroll-linked on desktop only ---------- */

type Step = { step: string; title: string; description: string; deliverable?: string };

/**
 * The marker travels the rail while the step list crosses the viewport.
 * No pinning: the section keeps its natural height, so there is never a
 * spacer of empty ground after it (and full-page captures read normally).
 */
export function EngagementPath({ steps, children }: { steps: Step[]; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    let cancelled = false;
    let revert: (() => void) | null = null;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const items = Array.from(section.querySelectorAll<HTMLElement>("[data-step]"));
      const marker = section.querySelector<HTMLElement>(".rail__marker");
      const fill = section.querySelector<HTMLElement>(".rail__fill");
      const track = section.querySelector<HTMLElement>(".engagement__track");
      if (!items.length || !marker || !fill || !track) return;
      const offset = (i: number) => items[i].offsetTop - items[0].offsetTop;
      const setActive = (i: number) => items.forEach((el, j) => el.toggleAttribute("data-active", j === i));
      const ctx = gsap.context(() => {
        section.setAttribute("data-scrub", "on");
        setActive(0);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top 70%",
            end: "bottom 45%",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.round(self.progress * (items.length - 1))),
          },
        });
        tl.fromTo(fill, { scaleY: 0 }, { scaleY: 1, duration: items.length - 1 }, 0);
        for (let i = 1; i < items.length; i++) {
          tl.to(marker, { y: () => offset(i), duration: 1, ease: "power2.inOut" }, i - 1);
        }
      }, section);
      revert = () => {
        ctx.revert();
        section.removeAttribute("data-scrub");
        items.forEach((el) => el.removeAttribute("data-active"));
      };
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section ref={ref} className="section engagement" aria-labelledby="engagement-title">
      <div className="wrap engagement__grid">
        <div className="engagement__intro">{children}</div>
        <div className="engagement__track">
          <div className="rail" aria-hidden="true">
            <span className="rail__line" />
            <span className="rail__fill" />
            <span className="rail__marker" />
          </div>
          <ol className="engagement__steps">
            {steps.map((item) => (
              <li key={item.step} data-step className="engagement__step">
                <span className="index">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.deliverable ? (
                    <p className="engagement__out">
                      <span className="engagement__out-label">You receive</span>
                      {item.deliverable}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Capabilities: register with sticky figure plate ---------- */

type Area = {
  id: string;
  short: string;
  title: string;
  description: string;
  tags: string[];
  proof?: { label: string; href: string };
};

export function CapabilityIndex({ areas, figures }: { areas: Area[]; figures: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const rows = listRef.current?.querySelectorAll<HTMLElement>("[data-row]");
    if (!rows?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.row));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const n = String(active + 1).padStart(2, "0");

  return (
    <>
      <nav className="cap-jump" aria-label="The six competencies">
        <ol>
          {areas.map((area, i) => (
            <li key={area.id}>
              <a href={`#${area.id}`} aria-current={i === active ? "true" : undefined}>
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                {area.short}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="cap-index">
      <div className="cap-index__figure" aria-hidden="true">
        <div className="plate fig-plate">
          <div className="fig-plate__stack">
            {figures.map((fig, i) => (
              <div key={i} className="fig-plate__glyph" data-on={i === active ? "true" : undefined}>
                {fig}
              </div>
            ))}
          </div>
          <p className="fig-plate__title">
            <span>FIG. {n}</span>
            <span>{areas[active].title}</span>
          </p>
        </div>
      </div>
      <ol ref={listRef} className="register cap-index__list">
        {areas.map((area, i) => (
          <li
            key={area.id}
            id={area.id}
            data-row={i}
            className="register__row cap-row"
            data-active={i === active ? "true" : undefined}
          >
            <span className="index">{String(i + 1).padStart(2, "0")}</span>
            <div className="register__body">
              <div className="cap-index__inline" aria-hidden="true">
                {figures[i]}
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              {area.proof ? (
                <p className="cap-proof">
                  <span className="cap-proof__label">In practice</span>
                  <a className="link xref" href={area.proof.href}>
                    {area.proof.label}
                  </a>
                </p>
              ) : null}
              <ul className="tag-line" aria-label="Key technologies and themes">
                {area.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </>
  );
}

/* ---------- About: statement ink-in, scrubbed within its section ---------- */

export function InkStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6)));
      const count = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-ink", i < count));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    el.setAttribute("data-ink", "on");
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.removeAttribute("data-ink");
    };
  }, []);

  const words = text.split(" ");
  return (
    <p ref={ref} className="statement">
      {words.map((w, i) => (
        <span key={i} data-w="">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

/* ---------- Contracts: copy an identifier ---------- */

export function CopyValue({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const [announce, setAnnounce] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setAnnounce(`Copied ${label}`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <>
      <button type="button" className="copy-btn" onClick={copy}>
        {copied ? "Copied" : `Copy ${label}`}
      </button>
      <span className="sr-only" aria-live="polite">
        {announce}
      </span>
    </>
  );
}
