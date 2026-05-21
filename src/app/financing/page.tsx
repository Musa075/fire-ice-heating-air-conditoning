import type { Metadata } from "next";
import FinancingClientPage from "@/components/sections/FinancingClientPage";

export const metadata: Metadata = {
  title: "HVAC Financing Plans | 0% APR Options | Fire & Ice Heating & AC",
  description: "Get flexible heating & cooling financing in Columbus, OH. Fire & Ice Heating and Air Conditioning offers 0% APR for up to 60 months, low monthly payments, and fast online pre-qualification.",
  alternates: {
    canonical: "/financing",
  },
};

export default function FinancingPage() {
  return <FinancingClientPage />;
}
