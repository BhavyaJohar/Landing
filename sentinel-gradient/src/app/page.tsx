import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { StructuredData } from "@/components/structured-data";
import { ContourHero } from "@/components/contour-hero";
import { BookendContour } from "@/components/bookend-contour";
import { IdentifierStrip } from "@/components/identifier-strip";
import { LineGlyph } from "@/components/glyphs";
import { EngagementPath } from "@/components/moments";
import { CaseFigure, type CaseKind } from "@/components/case-figures";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const initiatives = [
  {
    title: "Research",
    description:
      "Applied R&D that turns machine learning ideas into measured results, such as the AI-based toxicity prediction we entered in NIH’s OligoTox challenge.",
    icon: "research",
  },
  {
    title: "Development",
    description:
      "Computer vision, NLP, automation and decision-support prototypes built for real environments, from assistive vision to indoor object detection on edge devices.",
    icon: "development",
  },
  {
    title: "Consulting",
    description:
      "Working directly with your team to scope the problem, write the evaluation plan and map a realistic deployment path.",
    icon: "consulting",
  },
];

const selectedWork: { kind: CaseKind; meta: string; title: string; description: string }[] = [
  {
    kind: "toxicity",
    meta: "NIH · Open data challenge",
    title: "Phase 1 winner, OligoTox Open Data Challenge.",
    description: "An AI-based toxicity prediction approach selected in the first phase of the NIH challenge.",
  },
  {
    kind: "detection",
    meta: "Computer vision · Edge devices",
    title: "Real-time detection in cluttered indoor spaces.",
    description:
      "Detection models for everyday objects in complex indoor environments, built to run with low latency on edge hardware.",
  },
];

const systemFocus = [
  { label: "Computer vision", icon: "vision" },
  { label: "Predictive analytics", icon: "predictive" },
  { label: "Intelligent automation", icon: "automation" },
  { label: "Decision algorithms", icon: "decision" },
];

const engagementPath = [
  {
    step: "01",
    title: "Frame the decision",
    description: "We work with your team to define the operational problem, the data you have, constraints, and what success is measured by.",
    deliverable: "Agreed scope, a data inventory and success criteria.",
  },
  {
    step: "02",
    title: "Prototype the system",
    description: "We build the AI, computer vision, automation, NLP, or decision-support capability around your use case.",
    deliverable: "A working prototype running on your problem.",
  },
  {
    step: "03",
    title: "Validate performance",
    description: "We test, optimize, and document how the model behaves, so readiness is judged on evidence.",
    deliverable: "Test results and documented model behavior.",
  },
];

export const revalidate = 86400;

export async function generateMetadata() {
  return buildMetadata({
    route: "/",
    title: "AI & Machine Learning Research Partner",
    description:
      "Sentinel Gradient LLC is a Virginia AI and machine learning research firm serving government and commercial organizations.",
    imageSlug: "home",
  });
}

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    naics: siteConfig.naics,
    sameAs: siteConfig.sameAs,
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.shortName,
    url: siteConfig.url,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData id="organization-schema" data={organizationSchema} />
      <StructuredData id="website-schema" data={websiteSchema} />

      <section className="hero-home" data-enter aria-labelledby="home-title">
        <ContourHero />
        <div className="wrap hero-home__copy">
          <p className="kicker enter" style={{ ["--i" as string]: 0 }}>
            Applied AI &amp; Machine Learning Systems
          </p>
          <h1 id="home-title" className="display enter" style={{ ["--i" as string]: 1 }}>
            Advancing Machine Intelligence Through Rigorous Research.
          </h1>
          <p className="lead enter" style={{ ["--i" as string]: 2 }}>
            Sentinel Gradient LLC builds AI and machine learning systems that help government and commercial teams make better
            decisions and automate critical work.
          </p>
          <div className="btn-row enter" style={{ ["--i" as string]: 3 }}>
            <ButtonLink
              href="/capabilities"
              eventName="nav_internal_click"
              eventParams={{ destination: "capabilities", location: "home_hero" }}
            >
              Explore Our Research
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="secondary"
              eventName="nav_internal_click"
              eventParams={{ destination: "contact", location: "home_hero" }}
            >
              Contact for Collaboration
            </ButtonLink>
          </div>
        </div>
        <div className="wrap hero-home__strip enter-late">
          <IdentifierStrip />
        </div>
      </section>

      <section className="section" aria-labelledby="focus-title">
        <div className="wrap split">
          <div className="split__lead">
            <p className="kicker">System Focus</p>
            <h2 id="focus-title">From applied research to deployable intelligence.</h2>
            <p className="split__note">
              Start with our{" "}
              <Link href="/capabilities" className="link">
                technical capabilities
              </Link>
              , review the{" "}
              <Link href="/documents/sentinel-gradient-capability-statement.pdf" className="link">
                capability statement
              </Link>
              , or evaluate{" "}
              <Link href="/contracts" className="link">
                contracting readiness
              </Link>
              .
            </p>
          </div>
          <ul className="focus-grid split__main">
            {systemFocus.map((item, i) => (
              <li key={item.label} className="focus-grid__cell">
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                <LineGlyph name={item.icon} size={32} />
                <h3>{item.label}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="galvat-title">
        <div className="wrap">
          <div className="split case-feature">
            <div className="split__lead paper-copy">
              <p className="kicker">Selected work</p>
              <h2 id="galvat-title" className="h2-large">
                NIH-funded GALVAT support.
              </h2>
              <p className="casefile__lead-meta">NIH-funded subcontract · Assistive vision</p>
              <p className="lead">
                Sentinel Gradient supported Applied Universal Dynamics Corporation as a subcontractor, developing AI vision
                capabilities for ultra-low vision assistive technology.
              </p>
              <Link href="/contracts" className="link link--strong">
                View contracting readiness
              </Link>
            </div>
            <CaseFigure kind="assistive" className="split__main case-fig--feature" />
          </div>
          <ul className="casefile" aria-label="More applied work">
            {selectedWork.map((item) => (
              <li key={item.title} className="casefile__item">
                <CaseFigure kind={item.kind} />
                <p className="casefile__meta">{item.meta}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="capabilities" className="section" aria-labelledby="services-title">
        <div className="wrap">
          <p className="kicker">How we work with partners</p>
          <h2 id="services-title">Research, development and consulting.</h2>
          <ul className="columns3">
            {initiatives.map((item) => (
              <li key={item.title}>
                <LineGlyph name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EngagementPath steps={engagementPath}>
        <p className="kicker">Engagement Path</p>
        <h2 id="engagement-title">A clear route from problem framing to validated capability.</h2>
        <p>
          Every stage ends with something your team can review and decide on before the next one starts: first the scope,
          then a working prototype, then the test evidence.
        </p>
      </EngagementPath>

      <section className="section close-band close-band--bookend" aria-labelledby="close-title">
        <BookendContour />
        <div className="wrap close-band__inner">
          <h2 id="close-title" className="h2-large">
            Evaluate fit with our latest capability statement.
          </h2>
          <p>
            Review Sentinel Gradient&apos;s company overview, core competencies, differentiators, past performance, and contract
            identifiers in one concise PDF.
          </p>
          <div className="btn-row">
            <ButtonLink
              href="/documents/sentinel-gradient-capability-statement.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              eventName="capability_pdf_download"
              eventParams={{ source: "home_final_cta" }}
            >
              Download PDF
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
