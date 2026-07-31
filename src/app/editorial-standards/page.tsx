import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial Standards",
  description: "Rhode Island Harbor's editorial standards and reporting practices.",
  path: "/editorial-standards",
});

export default function EditorialStandardsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <HarborBreadcrumb items={[{ label: "EDITORIAL STANDARDS" }]} />
      <h1 className="font-serif text-4xl text-ink mb-6">Editorial Standards</h1>
      <div className="prose prose-lg max-w-none">
        <h2>Accuracy</h2>
        <p>
          Rhode Island Harbor strives for accuracy in every report. When we make a mistake, we
          correct it promptly and transparently, as described on our Corrections page.
        </p>
        <h2>Independence</h2>
        <p>
          Our newsroom operates independently of advertisers, political parties and government
          agencies. Advertising and sponsored content, where present, is clearly labeled and
          separated from editorial coverage.
        </p>
        <h2>Sourcing</h2>
        <p>
          We attribute information to named sources wherever possible and avoid unsupported or
          sensational claims, particularly in coverage of public policy, business and consumer
          issues.
        </p>
        <h2>Fairness</h2>
        <p>
          We seek comment from all relevant parties in stories involving disputes, allegations or
          competing interests, and we distinguish clearly between news reporting and opinion
          content.
        </p>
      </div>
    </div>
  );
}
