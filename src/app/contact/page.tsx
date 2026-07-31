import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: "Contact the Rhode Island Harbor newsroom.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <HarborBreadcrumb items={[{ label: "CONTACT" }]} />
      <h1 className="font-serif text-4xl text-ink mb-6">Contact the Newsroom</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          Have a news tip, a correction request, or a community event you think Rhode Island
          Harbor should cover? We want to hear from you.
        </p>
        <ul>
          <li>General inquiries: newsroom@rhodeislandharbor.example</li>
          <li>News tips: tips@rhodeislandharbor.example</li>
          <li>Corrections: corrections@rhodeislandharbor.example</li>
          <li>Advertising: advertising@rhodeislandharbor.example</li>
        </ul>
        <p>
          Mailing address: Rhode Island Harbor, PO Box 1636, Providence, RI 02901
        </p>
      </div>
    </div>
  );
}
