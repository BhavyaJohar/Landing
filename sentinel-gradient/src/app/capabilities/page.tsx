import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card, RecordList } from "@/components/ui/card";
import { StructuredData } from "@/components/structured-data";
import { CapabilityIndex } from "@/components/moments";
import { ContourGlyph } from "@/components/glyphs";
import { CaseFigure, caseStudies } from "@/components/case-figures";
import { GLYPH_ORDER } from "@/lib/contours";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

const capabilityAreas = [
  {
    title: "Applied Machine Learning Research",
    description:
      "Custom AI and machine learning model development for classification, prediction, optimization, and operational decision support. We focus on practical systems that turn complex data into measurable results.",
    tags: ["ML", "Predictive Analytics", "Model Evaluation", "Optimization"],
    proof: "AI-based toxicity prediction, selected as a Phase 1 winner in the NIH OligoTox Open Data Challenge.",
  },
  {
    title: "Computer Vision & Sensor Intelligence",
    description:
      "Computer vision and sensor-based intelligence for real-world assistive technology, object detection, and low-latency perception workflows, including AI vision support as an AUD subcontractor on NIH-funded GALVAT work.",
    tags: ["Computer Vision", "Sensors", "Detection", "Edge Performance"],
    proof: "Real-time detection of everyday objects in complex indoor environments, and AI vision for ultra-low vision users.",
  },
  {
    title: "Natural Language Processing Applications",
    description:
      "NLP systems and language interfaces that help organizations extract, structure, and act on domain-specific information with clear evaluation criteria and deployment constraints.",
    tags: ["NLP", "Language Systems", "Information Extraction", "Evaluation"],
  },
  {
    title: "Autonomous Systems & Decision Algorithms",
    description:
      "Autonomous systems and decision algorithms that support automation, anomaly response, and high-stakes operational workflows where performance must remain understandable and testable.",
    tags: ["Autonomy", "Decision Algorithms", "Anomaly Detection", "Testing"],
  },
  {
    title: "Data Engineering & Intelligent Automation",
    description:
      "Data pipelines, workflow automation, and decision support platforms that connect applied research prototypes to secure, usable systems for government and commercial organizations.",
    tags: ["Data Engineering", "Automation", "Decision Support", "Deployment"],
  },
  {
    title: "Research Prototyping & Applied R&D",
    description:
      "Applied R&D programs that move from empirical prototypes to deployable systems, including model optimization, testing, validation, and transition planning for high-stakes environments.",
    tags: ["Applied R&D", "Prototyping", "Validation", "Secure AI"],
    proof: "Deployable prototypes designed for low latency and edge-device performance.",
  },
];

const readinessSignals = [
  "Supported NIH-funded GALVAT work as a subcontractor to Applied Universal Dynamics Corporation (AUD), developing AI vision for ultra-low vision assistive technology.",
  "Specialized expertise in computer vision, machine learning, and intelligent automation.",
  "Deployable prototypes designed for low latency, edge-device performance, and measurable operational value.",
];

export const revalidate = 86400;

export async function generateMetadata() {
  return buildMetadata({
    route: "/capabilities",
    title: "Our Expertise — AI, Machine Learning, Computer Vision & Applied R&D",
    description:
      "Explore Sentinel Gradient's AI, machine learning, computer vision, NLP, autonomous systems, data engineering, and applied R&D capabilities.",
  });
}

export default function CapabilitiesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Our Expertise", item: absoluteUrl("/capabilities") },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: absoluteUrl("/capabilities"),
    areaServed: "United States",
    serviceType: capabilityAreas.map((area) => area.title),
  };

  const figures = GLYPH_ORDER.map((name) => <ContourGlyph key={name} name={name} />);

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData id="capabilities-breadcrumbs" data={breadcrumbSchema} />
      <StructuredData id="capabilities-services" data={serviceSchema} />

      <section className="page-hero page-hero--split" data-enter aria-labelledby="cap-title">
        <div className="wrap">
          <div className="page-hero__split">
            <div className="page-hero__copy">
              <p className="kicker enter" style={{ ["--i" as string]: 0 }}>
                Capabilities Portfolio
              </p>
              <h1 id="cap-title" className="display enter" style={{ ["--i" as string]: 1 }}>
                Our Expertise.
              </h1>
            </div>
            <p className="lead enter" style={{ ["--i" as string]: 2 }}>
              Sentinel Gradient LLC develops advanced artificial intelligence and machine learning systems for government and
              commercial organizations. Our teams help clients solve complex problems, improve decisions, automate critical
              workflows, and turn data into measurable results. Download our{" "}
              <Link href="/documents/sentinel-gradient-capability-statement.pdf" className="link">
                capability statement
              </Link>{" "}
              or connect with our{" "}
              <Link href="/contracts" className="link">
                contracting team
              </Link>{" "}
              for tailored teaming discussions.
            </p>
          </div>
          <Card className="focus-plate enter" style={{ ["--i" as string]: 3 }}>
            <p className="plate-label">Evaluation Focus</p>
            <RecordList
              className="register--cols"
              items={[
                "Custom AI and machine learning model development.",
                "Predictive analytics, forecasting, and decision support.",
                "Model optimization, testing, and deployment.",
              ]}
            />
          </Card>
        </div>
      </section>

      <section className="section" aria-labelledby="competencies-title">
        <div className="wrap">
          <p className="kicker">Technical Competencies</p>
          <h2 id="competencies-title">Precision-led research, ready for operational scrutiny.</h2>
          <p className="section-intro">
            Six areas of engineering we bring to partners. Where we have shipped work in an area, it is noted under “In
            practice”. Each area is judged against measurable benchmarks rather than research for its own sake.
          </p>
          <CapabilityIndex areas={capabilityAreas} figures={figures} />
        </div>
      </section>

      <section className="section" aria-labelledby="practice-title">
        <div className="wrap">
          <p className="kicker">In practice</p>
          <h2 id="practice-title">Three systems behind these competencies.</h2>
          <p className="section-intro">
            Each schematic shows how a shipped piece of work moves from input to result, so you can see the system as well as
            the claim.
          </p>
          <ul className="case-grid">
            {caseStudies.map((item) => (
              <li key={item.kind} className="case-card">
                <CaseFigure kind={item.kind} />
                <div className="case-card__body">
                  <p className="casefile__meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p className="case-card__area">
                    <span className="case-card__area-label">Competency</span>
                    {item.area}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="readiness-title">
        <div className="wrap split">
          <div className="split__lead">
            <h2 id="readiness-title">Readiness Signals We Deliver</h2>
            <p>
              Partners count on Sentinel Gradient for analytic depth, practical implementation, and clear evidence of technical
              progress. Our work emphasizes direct collaboration, deployable prototypes, and measured performance.
            </p>
            <div className="btn-row">
              <ButtonLink
                href="/contact"
                eventName="nav_internal_click"
                eventParams={{ destination: "contact", location: "capabilities_readiness" }}
              >
                Learn More / Contact Us
              </ButtonLink>
            </div>
          </div>
          <RecordList className="split__main" items={readinessSignals} />
        </div>
      </section>
    </main>
  );
}
