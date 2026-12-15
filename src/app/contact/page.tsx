import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: `Get in touch with ${siteConfig.businessName} for software development inquiries.`,
};

export default function ContactPage() {
  const { address } = siteConfig;

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-900">Contact</h1>
      <p className="mt-4 text-gray-600">
        I&apos;d love to hear about your project. Get in touch and I&apos;ll
        respond within one business day.
      </p>

      <div className="mt-10 space-y-8">
        <div>
          <h2 className="font-semibold text-gray-900">Email</h2>
          <p className="mt-1">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-accent hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">Address</h2>
          <p className="mt-1 text-gray-600">
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.city}, {address.country}
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">Timezone</h2>
          <p className="mt-1 text-gray-600">
            Gulf Standard Time (GST / UTC+4)
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">GitHub</h2>
          <p className="mt-1">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {siteConfig.github}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
