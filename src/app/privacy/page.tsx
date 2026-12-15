import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.businessName}.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <article className="prose prose-gray max-w-none">
        <h1>Privacy Policy</h1>
        <p>
          <strong>Effective Date:</strong> {siteConfig.effectiveDate}
          <br />
          <strong>Last Updated:</strong> {siteConfig.lastUpdated}
        </p>

        <h2>1. Introduction</h2>
        <p>
          This Privacy Policy explains how {siteConfig.businessName} (&quot;I&quot;,
          &quot;me&quot;, &quot;my&quot;), a {siteConfig.legalStatus} registered in{" "}
          {siteConfig.address.city}, {siteConfig.jurisdiction}, collects, uses,
          and protects information when you use this website.
        </p>

        <h2>2. Information Collected</h2>
        <p>
          I collect only the information you voluntarily provide, such as your
          name and email address when you contact me at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. I do
          not collect personal data through forms, tracking scripts, or
          analytics tools on this website.
        </p>

        <h2>3. Use of Information</h2>
        <p>
          Any information you provide is used solely to respond to your
          inquiries, discuss potential projects, and deliver agreed-upon
          services. I do not sell, share, or rent your personal information to
          third parties.
        </p>

        <h2>4. Cookies</h2>
        <p>
          This website does not use cookies or similar tracking technologies. No
          third-party analytics or advertising scripts are loaded.
        </p>

        <h2>5. Hosting</h2>
        <p>
          This website is hosted on Vercel, Inc. Vercel may collect standard
          server logs (IP address, browser type, access times) as part of its
          infrastructure. For more information, see{" "}
          <a
            href="https://vercel.com/legal/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel&apos;s Privacy Policy
          </a>
          .
        </p>

        <h2>6. Data Retention</h2>
        <p>
          Email correspondence is retained only as long as necessary to fulfill
          the purpose for which it was collected or as required by law.
        </p>

        <h2>7. Your Rights</h2>
        <p>
          You have the right to request access to, correction of, or deletion of
          any personal data I hold about you. To exercise these rights, contact
          me at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>

        <h2>8. Children</h2>
        <p>
          This website and my services are not directed at individuals under the
          age of 18. I do not knowingly collect personal information from
          children.
        </p>

        <h2>9. Changes to This Policy</h2>
        <p>
          I may update this Privacy Policy from time to time. Changes will be
          posted on this page with an updated &quot;Last Updated&quot; date.
        </p>

        <h2>10. Contact</h2>
        <p>
          If you have questions about this Privacy Policy, please contact me:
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
