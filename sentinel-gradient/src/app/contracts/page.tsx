import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card, RecordList } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { StructuredData } from "@/components/structured-data";
import { CopyValue } from "@/components/moments";
import { identifiers } from "@/lib/identifiers";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

const naicsCodes = [
  { code: "NAICS 541511", description: "Custom Computer Programming Services" },
  {
    code: "NAICS 541715",
    description: "R&D in the Physical, Engineering, and Life Sciences (except Nanotechnology and Biotechnology)",
  },
  { code: "NAICS 541512", description: "Computer Systems Design Services" },
];

const researchHighlights = [
  "Supported NIH-funded GALVAT work as a subcontractor to Applied Universal Dynamics Corporation (AUD), developing AI vision for ultra-low vision assistive technology.",
  "Selected as a Phase 1 winner in the NIH OligoTox Open Data Challenge for AI-based toxicity prediction.",
  "Built real-time detection models for everyday objects in complex indoor environments.",
  "Delivered deployable prototypes designed for low latency and edge-device performance.",
];

const appliedResearchAreas = [
  "Custom AI and machine learning model development",
  "Predictive analytics and forecasting systems",
  "Computer vision and sensor-based intelligence",
  "Autonomous systems and decision algorithms",
  "Data engineering and intelligent automation",
  "Natural language processing applications",
  "Model optimization, testing, and deployment",
  "Secure AI solutions for high-stakes environments",
];

export const revalidate = 86400;

export async function generateMetadata() {
  return buildMetadata({
    route: "/contracts",
    title: "Contracts & SBIR/STTR AI Partner — Sentinel Gradient",
    description:
      "Partner with Sentinel Gradient LLC, an active SAM-registered AI and machine learning small business with NIH-funded subcontractor experience.",
  });
}

export default function ContractsPage() {
  const contractsSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Ready for Collaboration",
    url: absoluteUrl("/contracts"),
    about: {
      "@type": "Organization",
      name: siteConfig.name,
      identifier: [
        { "@type": "PropertyValue", name: "UEI", value: "LZQMAV479P59" },
        { "@type": "PropertyValue", name: "CAGE Code", value: "178C5" },
      ],
      naics: siteConfig.naics,
    },
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData id="contracts-schema" data={contractsSchema} />

      <section className="page-hero" data-enter aria-labelledby="contracts-title">
        <div className="wrap page-hero__grid">
          <div className="page-hero__copy">
            <p className="kicker enter" style={{ ["--i" as string]: 0 }}>
              Government &amp; Partnerships
            </p>
            <h1 id="contracts-title" className="display enter" style={{ ["--i" as string]: 1 }}>
              Ready for Collaboration.
            </h1>
            <p className="lead enter" style={{ ["--i" as string]: 2 }}>
              Sentinel Gradient LLC develops artificial intelligence and machine learning systems for government and commercial
              organizations. We help clients solve complex problems, improve decisions, automate critical workflows, and turn
              data into measurable results while coordinating closely with{" "}
              <Link href="/contact" className="link">
                contracting officers and acquisition leads
              </Link>
              .
            </p>
          </div>
          <Card className="page-hero__plate enter" style={{ ["--i" as string]: 3 }}>
            <p className="plate-label">Contract-Ready Signals</p>
            <RecordList
              items={[
                "Active SAM registration with UEI and CAGE identifiers available for rapid review.",
                "NIH-funded GALVAT subcontractor experience with Applied Universal Dynamics Corporation.",
                "Agile small business able to move quickly and work directly with clients.",
                "Practical AI solutions built for measurable value, deployment readiness, and high-stakes environments.",
              ]}
            />
          </Card>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="identifiers-title">
        <div className="wrap">
          <h2 id="identifiers-title">Contract Identifiers</h2>
          <p className="mono-label">SAM active registration</p>
          <div className="id-sheet">
            <dl className="data-plate">
              <div className="data-plate__row">
                <dt>SAM Status</dt>
                <dd>
                  <span className="status-dot" aria-hidden="true" />
                  Active Registration
                </dd>
              </div>
              <div className="data-plate__row data-plate__row--big">
                <dt>UEI</dt>
                <dd>
                  <span className="data-plate__value">{identifiers.uei}</span>
                  <CopyValue label="UEI" value={identifiers.uei} />
                </dd>
              </div>
              <div className="data-plate__row data-plate__row--big">
                <dt>CAGE Code</dt>
                <dd>
                  <span className="data-plate__value">{identifiers.cage}</span>
                  <CopyValue label="CAGE" value={identifiers.cage} />
                </dd>
              </div>
              <div className="data-plate__row">
                <dt>Business Type</dt>
                <dd>Minority-Owned Small Business</dd>
              </div>
            </dl>
            <div className="naics">
              <h3>NAICS Codes</h3>
              <p className="mono-label">Registered business categories</p>
              <table className="naics__table">
                <thead>
                  <tr>
                    <th scope="col">Code</th>
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {naicsCodes.map((item) => (
                    <tr key={item.code}>
                      <td className="naics__code">{item.code}</td>
                      <td>{item.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sbir-title">
        <div className="wrap">
          <h2 id="sbir-title">SBIR/STTR Focus</h2>
          <p className="section-intro">
            Sentinel Gradient is a research-native AI and machine learning small business positioned for federal R&amp;D and
            SBIR/STTR collaboration. Our programs emphasize applied research, model optimization, intelligent automation, and
            deployable prototypes that bridge scientific innovation and operational capability.
          </p>
          <Card className="feature-plate">
            <p className="plate-label">Highlighted Past Performance</p>
            <h3 className="h3-display">
              NIH-funded GALVAT subcontractor support with Applied Universal Dynamics Corporation.
            </h3>
            <p>
              Sentinel Gradient supported GALVAT work as an AUD subcontractor, developing AI vision capabilities for ultra-low
              vision assistive technology. This experience demonstrates applied computer vision delivery in a mission-relevant,
              real-world assistive technology setting.
            </p>
          </Card>
        </div>
      </section>

      <section className="section" aria-label="Research record">
        <div className="wrap record-pair">
          <div>
            <h2 className="h2-small">Applied Research Areas</h2>
            <p className="mono-label">Core competencies</p>
            <RecordList items={appliedResearchAreas} />
          </div>
          <div>
            <h2 className="h2-small">Research Lineage</h2>
            <p className="mono-label">Past performance</p>
            <RecordList items={researchHighlights} />
          </div>
        </div>
      </section>

      <section className="section close-band" aria-labelledby="statement-title">
        <div className="wrap close-band__inner">
          <h2 id="statement-title">Download Capability Statement</h2>
          <p>
            Access our latest company data, differentiators, core competencies, and past performance details prepared for
            partner and contracting discussions.
          </p>
          <div className="btn-row">
            <ButtonLink
              href="/documents/sentinel-gradient-capability-statement.pdf"
              variant="light"
              target="_blank"
              rel="noopener noreferrer"
              download
              eventName="capability_pdf_download"
              eventParams={{ source: "contracts_page" }}
            >
              Capability Statement (PDF)
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="inquiry-title">
        <div className="wrap">
          <h2 id="inquiry-title">Send a Contracting Inquiry</h2>
          <p className="section-intro">
            Email{" "}
            <a href="mailto:bhavya@sentinelgradient.com" className="link">
              bhavya@sentinelgradient.com
            </a>{" "}
            with program details, acquisition timelines, and teaming needs, or use the form below to prepare an inquiry.
          </p>
          <Card className="form-layout__sheet form-layout__sheet--solo">
            <ContactForm
              location="contracts_page"
              submitLabel="Prepare email inquiry"
              subject="Sentinel Gradient Contracting Inquiry"
              buttonVariant="light"
            />
          </Card>
        </div>
      </section>
    </main>
  );
}
