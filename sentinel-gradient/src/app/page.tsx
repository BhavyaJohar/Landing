import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { StructuredData } from "@/components/structured-data";
import { ContourHero } from "@/components/contour-hero";
import { BookendContour } from "@/components/bookend-contour";
import { IdentifierStrip } from "@/components/identifier-strip";
import { LineGlyph } from "@/components/glyphs";
import { EngagementPath } from "@/components/moments";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const initiatives = [
  {
    title: "Research",
    description:
      "Developing applied R&D programs that turn AI and machine learning concepts into measurable results.",
    icon: "research",
  },
  {
    title: "Development",
    description:
      "Engineering computer vision, NLP, automation, and decision-support prototypes for real-world environments.",
    icon: "development",
  },
  {
    title: "Consulting",
    description:
      "Working directly with partners to define practical AI solutions, evaluation plans, and deployment paths.",
    icon: "consulting",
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
    description: "Define the operational problem, available data, constraints, and measurable success criteria.",
  },
  {
    step: "02",
    title: "Prototype the system",
    description: "Build applied AI, computer vision, automation, NLP, or decision-support capabilities around the use case.",
  },
  {
    step: "03",
    title: "Validate performance",
    description: "Test, optimize, and document model behavior so partners can evaluate readiness with evidence.",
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
        <div className="wrap split split--end">
          <div className="split__lead">
            <p className="kicker">Highlighted experience</p>
            <h2 id="galvat-title" className="h2-large">
              NIH-funded GALVAT support.
            </h2>
          </div>
          <div className="split__main paper-copy">
            <p className="lead">
              Sentinel Gradient supported Applied Universal Dynamics Corporation as a subcontractor, developing AI vision
              capabilities for ultra-low vision assistive technology.
            </p>
            <Link href="/contracts" className="link link--strong">
              View contracting readiness
            </Link>
          </div>
        </div>
      </section>

      <section id="capabilities" className="section" aria-labelledby="services-title">
        <div className="wrap">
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
          The site now mirrors how a partner evaluates us: understand the technical fit, review evidence, then open a focused
          collaboration discussion.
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
