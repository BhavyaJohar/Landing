import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StructuredData } from "@/components/structured-data";
import { InkStatement } from "@/components/moments";
import { BAND_FIELD, contours } from "@/lib/contours";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

const approachPillars = [
  "Develop AI and machine learning systems around measurable client problems and operational constraints.",
  "Prototype rapidly while preserving testing discipline, model evaluation, and deployment readiness.",
  "Build practical automation, computer vision, NLP, and decision support systems for real-world use.",
  "Work directly with partners as an agile small business with active federal registration.",
];

const pipeline = [
  {
    title: "Validated Pipelines",
    text: "Model testing and deployment workflows connect datasets, metrics, and performance evidence.",
  },
  {
    title: "Benchmarks in Context",
    text: "Assistive vision for ultra-low vision users and object detection in cluttered indoor spaces set the constraints we test against.",
  },
  {
    title: "Accountable Outcomes",
    text: "Every prototype is oriented toward measurable value, decision support, and deployment readiness.",
  },
];

const teamProfiles = [
  {
    name: "Bhavya Johar",
    role: "Co-Founder & CEO",
    bio: "Leads company strategy, partnerships, and program execution. Focused on applied AI systems that create measurable value for government and commercial organizations.",
    image: "/team/bhavya_pfp.jpeg",
  },
  {
    name: "Vedant Vajre",
    role: "Co-Founder & CTO",
    bio: "Owns technical direction and system architecture. Builds machine learning, automation, and decision-support prototypes designed for reliable deployment.",
    image: "/team/vedant_pfp.jpeg",
  },
];

export const revalidate = 86400;

export async function generateMetadata() {
  return buildMetadata({
    route: "/about",
    title: "About Sentinel Gradient - Virginia AI & Machine Learning Research",
    description:
      "Learn how Sentinel Gradient LLC develops artificial intelligence and machine learning systems for government and commercial organizations.",
  });
}

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl("/about"),
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      address: {
        "@type": "PostalAddress",
        ...siteConfig.address,
      },
      naics: siteConfig.naics,
    },
  };
  const band = contours(BAND_FIELD, 48, 60, 0.09);

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData id="about-schema" data={aboutSchema} />

      <section className="page-hero page-hero--about" data-enter aria-labelledby="about-title">
        <div className="wrap page-hero__grid">
          <div className="page-hero__copy">
            <p className="kicker enter" style={{ ["--i" as string]: 0 }}>
              About Sentinel Gradient
            </p>
            <h1 id="about-title" className="display enter" style={{ ["--i" as string]: 1 }}>
              Research with Purpose.
            </h1>
            <p className="lead enter" style={{ ["--i" as string]: 2 }}>
              We build artificial intelligence and machine learning systems that solve complex problems, improve decisions,
              automate critical workflows, and turn data into measurable results.
            </p>
            <div className="btn-row enter" style={{ ["--i" as string]: 3 }}>
              <ButtonLink
                href="/contact"
                eventName="nav_internal_click"
                eventParams={{ destination: "contact", location: "about_hero" }}
              >
                Connect With Us
              </ButtonLink>
              <ButtonLink
                href="/documents/sentinel-gradient-capability-statement.pdf"
                variant="secondary"
                download
                target="_blank"
                rel="noopener noreferrer"
                eventName="capability_pdf_download"
                eventParams={{ source: "about_page" }}
              >
                Capability Statement
              </ButtonLink>
            </div>
          </div>
          <svg
            className="contour-band"
            viewBox="0 0 480 600"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            <path d={band.minor} className="poster-minor" />
            <path d={band.major} className="poster-major" />
          </svg>
        </div>
      </section>

      <section className="section" aria-labelledby="mission-title">
        <div className="wrap split split--wide">
          <div className="split__lead prose">
            <h2 id="mission-title">Mission, Expertise, and Credibility</h2>
            <p>
              Sentinel Gradient LLC exists to help government and commercial organizations apply advanced AI where decisions,
              automation, and operational outcomes matter. Our core work spans custom model development, predictive analytics,
              computer vision, autonomous systems, data engineering, NLP applications, and applied R&amp;D. Our company data and
              federal registration details are available in the{" "}
              <Link href="/contracts" className="link">
                collaboration readiness overview
              </Link>{" "}
              for partners evaluating teaming and contracting opportunities.
            </p>
            <p>
              Our differentiators are direct: proven experience developing AI systems for real-world assistive technology,
              specialized expertise in computer vision and intelligent automation, and an agile operating model that keeps
              clients close to the technical work.
            </p>
            <ul className="register register--compact">
              <li className="register__row">
                <span className="index">01</span>
                <p>
                  Active SAM registration with UEI <span className="mono-inline">LZQMAV479P59</span> and CAGE Code{" "}
                  <span className="mono-inline">178C5</span>.
                </p>
              </li>
              <li className="register__row">
                <span className="index">02</span>
                <p>Past performance on NIH-funded assistive technology research and AI-based toxicity prediction.</p>
              </li>
              <li className="register__row">
                <span className="index">03</span>
                <p>Deployable prototypes designed for low latency and edge-device performance.</p>
              </li>
            </ul>
          </div>
          <Card className="split__main pipeline">
            <ol className="pipeline__list">
              {pipeline.map((node, i) => (
                <li key={node.title} className="pipeline__node">
                  <svg className="pipeline__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    {i === 1 ? <rect x="5" y="5" width="14" height="14" rx="2" /> : <circle cx="12" cy="12" r="7" />}
                  </svg>
                  <div>
                    <h3>{node.title}</h3>
                    <p>{node.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </section>

      <section className="section statement-section" aria-label="Our focus">
        <div className="wrap">
          <InkStatement text="Our focus is powerful technology that performs in real-world environments." />
        </div>
      </section>

      <section className="section" aria-labelledby="approach-title">
        <div className="wrap">
          <h2 id="approach-title">Our Approach</h2>
          <p className="section-intro">
            Four working habits keep the research disciplined, so partners can trust both the technical direction and the
            implementation path.
          </p>
          <ol className="register register--two">
            {approachPillars.map((pillar, i) => (
              <li key={pillar} className="register__row">
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                <p>{pillar}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title">Team Leadership</h2>
          <p className="section-intro">Co-founders translating applied AI research into deployable capability.</p>
          <div className="team-grid">
            {teamProfiles.map((profile, index) => (
              <Card key={profile.name} className="team-plate">
                <div className="team-plate__photo">
                  <Image
                    src={profile.image}
                    alt={`${profile.name} headshot`}
                    fill
                    sizes="(min-width: 768px) 200px, 40vw"
                    priority={index === 0}
                  />
                </div>
                <div>
                  <h3>{profile.name}</h3>
                  <p className="mono-label">{profile.role}</p>
                  <p>{profile.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section close-band" aria-labelledby="about-close-title">
        <div className="wrap close-band__inner">
          <h2 id="about-close-title">Download Our Capability Statement</h2>
          <p>
            Review our company data, differentiators, core competencies, and past performance summaries prepared for partner
            and contracting discussions.
          </p>
          <div className="btn-row">
            <ButtonLink
              href="/documents/sentinel-gradient-capability-statement.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              Download PDF
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
