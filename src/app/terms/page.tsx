import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.businessName}.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <article className="prose prose-gray max-w-none">
        <h1>Terms of Service</h1>
        <p>
          <strong>Effective Date:</strong> {siteConfig.effectiveDate}
          <br />
          <strong>Last Updated:</strong> {siteConfig.lastUpdated}
        </p>

        <h2>1. Agreement</h2>
        <p>
          These Terms of Service (&quot;Terms&quot;) govern the provision of
          software development and consulting services by{" "}
          {siteConfig.businessName} (&quot;I&quot;, &quot;me&quot;, &quot;my&quot;), a{" "}
          {siteConfig.legalStatus} registered in {siteConfig.address.city},{" "}
          {siteConfig.jurisdiction}. By engaging my services, you (&quot;Client&quot;,
          &quot;you&quot;) agree to be bound by these Terms.
        </p>

        <h2>2. Services Overview</h2>
        <p>
          I provide freelance software development services including, but not
          limited to: custom software development, web and mobile application
          development, backend and API development, and software architecture
          consulting.
        </p>

        <h2>3. Proposals, Invoices & Payment</h2>
        <p>
          {siteConfig.billing} Specific deliverables, timelines, and pricing
          will be outlined in a written proposal or statement of work before any
          engagement begins. Invoices are due within 14 days of issue unless
          otherwise agreed. Late payments may incur reasonable administrative
          fees.
        </p>

        <h2>4. Project Scope & Changes</h2>
        <p>
          The scope of each project is defined in the corresponding proposal or
          statement of work. Any changes to the agreed scope may result in
          adjustments to the timeline and cost, which will be communicated and
          agreed upon in writing before work proceeds.
        </p>

        <h2>5. Intellectual Property</h2>
        <p>
          Upon full payment for the delivered work, all intellectual property
          rights in the custom-developed deliverables are transferred to you.
          Pre-existing tools, libraries, or frameworks I use remain the property
          of their respective owners and are licensed, not sold.
        </p>

        <h2>6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, my total liability for any
          claim arising from the services shall not exceed the total fees paid by
          you for the specific engagement giving rise to the claim. I am not
          liable for indirect, incidental, consequential, or punitive damages.
        </p>

        <h2>7. Confidentiality</h2>
        <p>
          I treat all client information as confidential and will not disclose it
          to third parties without your consent, except as required by law.
        </p>

        <h2>8. No Unlawful Use</h2>
        <p>
          You agree not to use the delivered software or services for any purpose
          that is unlawful, harmful, or prohibited by applicable law.
        </p>

        <h2>9. Governing Law</h2>
        <p>
          These Terms are governed by and construed in accordance with the laws
          of the {siteConfig.jurisdiction}. Any disputes shall be resolved
          through good-faith negotiation, and if necessary, through the courts of{" "}
          {siteConfig.address.city}, {siteConfig.jurisdiction}.
        </p>

        <h2>10. Changes to These Terms</h2>
        <p>
          I may update these Terms from time to time. Changes will be posted on
          this page with an updated &quot;Last Updated&quot; date. Continued use
          of my services after changes constitutes acceptance of the revised
          Terms.
        </p>

        <h2>11. Contact</h2>
        <p>
          If you have questions about these Terms, please contact me:
        </p>
        <ul>
          <li>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
          <li>
            <strong>Address:</strong> {siteConfig.address.line1},{" "}
            {siteConfig.address.line2}, {siteConfig.address.city},{" "}
            {siteConfig.address.country}
          </li>
        </ul>
      </article>
    </div>
  );
}
