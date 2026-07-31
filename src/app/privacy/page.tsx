import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import HarborBreadcrumb from "@/components/HarborBreadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Rhode Island Harbor's privacy policy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <HarborBreadcrumb items={[{ label: "PRIVACY" }]} />
      <h1 className="font-serif text-4xl text-ink mb-6">Privacy Policy</h1>
      <div className="prose prose-lg max-w-none">
        <p>
          Rhode Island Harbor respects the privacy of its readers. This site does not require
          account creation and does not sell personal information to third parties.
        </p>
        <h2>Newsletter</h2>
        <p>
          If you submit your email address to subscribe to the Harbor Brief newsletter, it is
          used solely to deliver that newsletter and is never shared with outside organizations
          without your consent.
        </p>
        <h2>Analytics</h2>
        <p>
          We may use basic, privacy-conscious analytics to understand aggregate readership
          patterns. This data is not used to identify individual readers.
        </p>
      </div>
    </div>
  );
}
