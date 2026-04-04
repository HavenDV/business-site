import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="flex flex-col items-center gap-4 text-center text-sm text-gray-500">
          <div className="flex gap-6">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-gray-700"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p>
            {siteConfig.legalStatus} &middot; License No.{" "}
            {siteConfig.licenseNumber} &middot; {siteConfig.address.city},{" "}
            {siteConfig.address.country === "United Arab Emirates"
              ? "UAE"
              : siteConfig.address.country}
          </p>
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
