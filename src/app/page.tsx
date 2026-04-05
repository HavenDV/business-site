import Link from "next/link";
import { siteConfig } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.businessName,
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    addressLocality: siteConfig.address.city,
    addressCountry: "AE",
  },
  areaServed: "Worldwide",
  priceRange: "$$",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software Development Services",
    itemListElement: siteConfig.services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  },
};

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {siteConfig.businessName}
          </h1>
          <p className="mt-2 text-xl text-accent">{siteConfig.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            {siteConfig.description}
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-block rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold text-gray-900">Services</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {siteConfig.services.map((service) => (
              <div
                key={service.title}
                className="rounded-lg border border-gray-200 bg-white p-6"
              >
                <h3 className="font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Billing */}
      <section className="border-t border-gray-100 bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold text-gray-900">Billing</h2>
          <p className="mt-4 text-gray-600">{siteConfig.billing}</p>
        </div>
      </section>

      {/* Business Details */}
      <section className="border-t border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Business Details
          </h2>
          <dl className="mt-6 space-y-4 text-sm text-gray-600">
            <div>
              <dt className="font-medium text-gray-900">Business Name</dt>
              <dd>{siteConfig.businessName}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Legal Status</dt>
              <dd>{siteConfig.legalStatus}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">License Number</dt>
              <dd>{siteConfig.licenseNumber}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Activity</dt>
              <dd>{siteConfig.businessActivity}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Address</dt>
              <dd>
                {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                {siteConfig.address.city}, {siteConfig.address.country}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">VAT</dt>
              <dd>{siteConfig.vatNote}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-gray-100 bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Ready to start a project?
          </h2>
          <p className="mt-4 text-gray-600">
            Reach out at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-accent hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-block rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
