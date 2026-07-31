import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: "About Rhode Island Harbor, a statewide Ocean State publication.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <HarborBreadcrumb items={[{ label: "ABOUT" }]} />
      <h1 className="font-serif text-4xl text-ink mb-6">About Rhode Island Harbor</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          Rhode Island Harbor is a statewide news publication covering the people, government,
          businesses and communities of the Ocean State. Our coverage spans Providence, the
          Blackstone Valley, Newport County, South County and the islands, with reporting on
          politics, business, communities, food and culture, travel, beauty and wellness, sports,
          arts and opinion.
        </p>
        <p>
          We aim for clear, compact, professional reporting that reflects Rhode Island as it
          actually is &mdash; a small, densely connected state with distinct neighborhoods,
          working waterfronts and a coastline that shapes policy well beyond the summer tourist
          season.
        </p>
        <h2>Our Approach</h2>
        <p>
          Rhode Island Harbor is built to scale with the state it covers. Our Markdown-based
          publishing system supports an unlimited number of articles across every category,
          community and region, with no artificial cap on how much we can publish.
        </p>
      </div>
    </div>
  );
}
