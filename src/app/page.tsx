import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import FinancingBanner from "@/components/sections/FinancingBanner";
import MembershipSection from "@/components/sections/MembershipSection";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import ServiceAreaGrid from "@/components/sections/ServiceAreaGrid";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTASection from "@/components/sections/CTASection";
import { BUSINESS_INFO } from "@/lib/constants";

export default function Home() {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": BUSINESS_INFO.name,
    "image": [
      "https://fireandicecolumbus.example.com/images/hero_hvac_tech.png",
      "https://fireandicecolumbus.example.com/images/service_compressor.png",
      "https://fireandicecolumbus.example.com/images/home_comfort.png",
      "https://fireandicecolumbus.example.com/images/furnace_maintenance.png"
    ],
    "@id": "https://fireandicecolumbus.example.com/#hvacbusiness",
    "url": "https://fireandicecolumbus.example.com",
    "telephone": BUSINESS_INFO.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "848 Freeway Dr N",
      "addressLocality": "Columbus",
      "addressRegion": "OH",
      "postalCode": "43229",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.0886,
      "longitude": -82.9961
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "07:00",
        "closes": "21:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": BUSINESS_INFO.rating.toString(),
      "reviewCount": BUSINESS_INFO.reviewsCount.toString()
    },
    "areaServed": [
      { "@type": "City", "name": "Columbus" },
      { "@type": "City", "name": "Dublin" },
      { "@type": "City", "name": "Westerville" },
      { "@type": "City", "name": "Hilliard" },
      { "@type": "City", "name": "Grove City" },
      { "@type": "City", "name": "Reynoldsburg" },
      { "@type": "City", "name": "Gahanna" },
      { "@type": "City", "name": "Powell" },
      { "@type": "City", "name": "Upper Arlington" },
      { "@type": "City", "name": "New Albany" }
    ]
  };

  return (
    <>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <WhyChooseUs />
      <FinancingBanner />
      <MembershipSection />
      <TestimonialCarousel />
      <ServiceAreaGrid />
      <FAQAccordion />
      <CTASection />
    </>
  );
}

