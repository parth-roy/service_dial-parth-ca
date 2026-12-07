import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityServicePageTemplate from "@/components/CityServicePageTemplate";
import { CITIES_DATA } from "@/data/locations";
import { SERVICES_CATALOG } from "@/data/services";
import { getCityServiceMetadata } from "@/lib/cityMetadata";

interface CityServicePageProps {
  params: Promise<{
    service: string;
    city: string;
  }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  const serviceKeys = Object.keys(SERVICES_CATALOG);
  const cityKeys = Object.keys(CITIES_DATA);

  const params: { service: string; city: string }[] = [];
  for (const service of serviceKeys) {
    for (const city of cityKeys) {
      params.push({ service, city });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: CityServicePageProps): Promise<Metadata> {
  const { service: serviceSlug, city: citySlug } = await params;
  return getCityServiceMetadata(serviceSlug, citySlug);
}

export default async function CityServicePage({ params }: CityServicePageProps) {
  const { service: serviceSlug, city: citySlug } = await params;
  const service = SERVICES_CATALOG[serviceSlug];
  const city = CITIES_DATA[citySlug];

  if (!service || !city) notFound();

  return <CityServicePageTemplate service={service} city={city} />;
}
