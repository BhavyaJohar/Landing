import Link from "next/link";
import { Card, RecordList } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { StructuredData } from "@/components/structured-data";
import { identifiers } from "@/lib/identifiers";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata() {
  return buildMetadata({
    route: "/contact",
    title: "Contact Sentinel Gradient — AI Assurance & Interpretability Experts",
    description:
      "Reach Sentinel Gradient LLC to discuss artificial intelligence, machine learning, computer vision, NLP, and applied R&D engagements.",
  });
}

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        ...siteConfig.address,
      },
    },
  };

  return (
    <main id="main-content">
      <StructuredData id="contact-schema" data={contactSchema} />

      <section className="page-hero page-hero--headline" data-enter aria-labelledby="contact-title">
        <div className="wrap">
          <div className="page-hero__copy">
            <p className="kicker enter" style={{ ["--i" as string]: 0 }}>
              Collaboration Inquiries
            </p>
            <h1 id="contact-title" className="display enter" style={{ ["--i" as string]: 1 }}>
              Contact Sentinel Gradient.
            </h1>
          </div>
          <div className="page-hero__row">
            <p className="lead enter" style={{ ["--i" as string]: 2 }}>
              Share the program, research initiative, or technical evaluation you are advancing. We respond with alignment notes,
              points of contact, and recommended next steps so engagements begin with clarity. For company data and contracting
              context, review our{" "}
              <Link href="/contracts" className="link">
                collaboration readiness overview
              </Link>
              .
            </p>
            <Card className="page-hero__plate enter" style={{ ["--i" as string]: 3 }}>
              <p className="plate-label">Engagement Signals</p>
              <RecordList
                items={[
                  "Direct leadership contact for AI, machine learning, and applied R&D discussions.",
                  "Charlottesville-based small business with active SAM registration.",
                  "Provide mission context so we can align scope, technical focus, and next steps from the outset.",
                ]}
              />
            </Card>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="coordinate-title">
        <div className="wrap">
          <h2 id="coordinate-title">Coordinate with Sentinel Gradient</h2>
          <p className="section-intro">
            Email{" "}
            <a href="mailto:info@sentinelgradient.com" className="link">
              info@sentinelgradient.com
            </a>{" "}
            with mission context, technology focus, and desired timelines, or use the form below to prepare a structured inquiry.
          </p>
          <div className="form-layout">
            <Card className="form-layout__sheet">
              <ContactForm location="contact_page" />
            </Card>
            <aside className="title-block" aria-label="Contact details">
              <dl>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:info@sentinelgradient.com" className="link">
                      info@sentinelgradient.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>
                    {siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}
                  </dd>
                </div>
                <div>
                  <dt>SAM</dt>
                  <dd>
                    <span className="status-dot" aria-hidden="true" />
                    {identifiers.samStatus}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="section close-band" aria-labelledby="resources-title">
        <div className="wrap close-band__inner">
          <h2 id="resources-title">Additional Resources</h2>
          <div className="btn-row">
            <ButtonLink
              href="/capabilities"
              eventName="nav_internal_click"
              eventParams={{ destination: "capabilities", location: "contact_resources" }}
            >
              Review Capabilities
            </ButtonLink>
            <ButtonLink
              href="mailto:info@sentinelgradient.com"
              variant="secondary"
              eventName="contact_email_click"
              eventParams={{ location: "contact_resources" }}
            >
              Email Sentinel Gradient
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
