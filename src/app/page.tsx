import type { Metadata } from "next";
import HarborLine from "@/components/HarborLine";
import LeadStory from "@/components/LeadStory";
import DailyTide from "@/components/DailyTide";
import AcrossRhodeIsland from "@/components/AcrossRhodeIsland";
import StateHouse from "@/components/StateHouse";
import WorkingWaterfront from "@/components/WorkingWaterfront";
import ProvidenceTable from "@/components/ProvidenceTable";
import CoastAndIslands from "@/components/CoastAndIslands";
import BeautyWellnessSection from "@/components/BeautyWellnessSection";
import SportsSection from "@/components/SportsSection";
import ArtsAfterDark from "@/components/ArtsAfterDark";
import OpinionCommentary from "@/components/OpinionCommentary";
import HarborArchive from "@/components/HarborArchive";
import Newsletter from "@/components/Newsletter";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "News, Culture and Life from the Ocean State",
  description:
    "News, Culture and Life from the Ocean State. Statewide Rhode Island reporting on politics, business, communities, food, travel and more.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HarborLine />
      <LeadStory />
      <DailyTide />
      <AcrossRhodeIsland />
      <StateHouse />
      <WorkingWaterfront />
      <ProvidenceTable />
      <CoastAndIslands />
      <BeautyWellnessSection />
      <SportsSection />
      <ArtsAfterDark />
      <OpinionCommentary />
      <HarborArchive />
      <Newsletter />
    </>
  );
}
