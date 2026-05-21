import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES } from "@/lib/constants";
import ServiceDetailPage from "@/components/sections/ServiceDetailPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate metadata for each dynamic service page
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    return {
      title: "Service Not Found | Fire & Ice Heating and Air Conditioning",
    };
  }

  return {
    title: `${service.name} Services | Columbus OH | Fire & Ice`,
    description: service.shortDesc || `Professional ${service.name.toLowerCase()} in Columbus, Ohio. Quality HVAC workmanship, flat-rate pricing, and NATE-certified technicians.`,
    alternates: {
      canonical: `/services/${slug}`
    }
  };
}

// Generate static paths during build time
export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.id,
  }));
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage service={service} />;
}
