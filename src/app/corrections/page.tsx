import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Corrections",
  description: "Rhode Island Harbor's corrections policy.",
  path: "/corrections",
});

export default function CorrectionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <HarborBreadcrumb items={[{ label: "CORRECTIONS" }]} />
      <h1 className="font-serif text-4xl text-ink mb-6">Corrections</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          Rhode Island Harbor corrects factual errors promptly. If you believe a report contains
          an inaccuracy, please contact corrections@rhodeislandharbor.example with the article
          title, a link if available, and a description of the issue.
        </p>
        <p>
          Significant corrections are noted directly within the affected article. Rhode Island
          Harbor does not currently have any corrections to report.
        </p>
      </div>
    </div>
  );
}
