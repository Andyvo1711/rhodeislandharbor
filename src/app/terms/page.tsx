import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description: "Rhode Island Harbor's terms of use.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <HarborBreadcrumb items={[{ label: "TERMS" }]} />
      <h1 className="font-serif text-4xl text-ink mb-6">Terms of Use</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          By accessing Rhode Island Harbor, you agree to use the site for lawful, personal,
          non-commercial purposes. Content on this site, including articles, headlines and
          photography, is the property of Rhode Island Harbor or its contributors and may not be
          republished without permission.
        </p>
        <h2>No Warranty</h2>
        <p>
          Rhode Island Harbor provides its content on an as-is basis and makes reasonable efforts
          to ensure accuracy, but does not guarantee that all information is complete, current or
          error-free.
        </p>
        <h2>Changes</h2>
        <p>These terms may be updated from time to time. Continued use of the site constitutes acceptance of any changes.</p>
      </div>
    </div>
  );
}
