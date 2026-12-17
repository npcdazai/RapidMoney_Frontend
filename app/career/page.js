import CareerSection from "@/components/career-section/CareerSection";
import { getServerApiUrl } from "@/utils/serverApi";
// import Header from "@/components/head/head";
import JobOpening from "@/components/job-openings/JobOpening";
import LifeAtRapidMoney from "@/components/life-at-rapidmoney/LifeAtRapidMoney";
import endpoints from "@/constants/endpoints";
import careerData from "@/json/career/career.json";
import headerData from "@/json/header/header.json"
import Loading from "../loading";
import { Suspense } from "react";
import DynamicHead from "@/components/head/dynamicHead";
import defaultSEO from "@/constants/defaultSEO";
import { notFound } from "next/navigation";
import Script from "next/script";
import { getStructuredDataScripts, schemaToJsonLd } from "@/utils/structuredData";

// const career = careerData.careerHeroSection
// const lifeRapidData = careerData.lifeAtRapidMoney
// const jobData = careerData.jobOpenings
// const header = headerData.header

export const dynamic = 'force-dynamic';

const getCMSPageBySlug = async () => {
  try {
    const response = await fetch(
      getServerApiUrl() +
      endpoints.get_cms_page +
      "/career",
      {
        cache: 'no-store',
      }
    );
    const data = await response.json();

    if (!data?.data?.pageData) {
      notFound();
    }
    return data;
  } catch (error) {
    console.error("API call failed: ", error);
    notFound();
    // return null;
  }
};

export async function generateMetadata() {
  const res = await getCMSPageBySlug();
  const data = res?.data?.pageData?.seoSetting;
  const isProduction = process.env.NEXT_PUBLIC_ENVIRONMENT === "production";
  const canonicalURL = `${process.env.NEXT_PUBLIC_SITE_URL}/career`;

  const title = data?.meta_title
      ? data.meta_title
      : defaultSEO.career.title;

  const description = data?.meta_description
      ? data.meta_description
      : defaultSEO.career.description;

  const featureImage =
    data?.feature_image?.[0]?.url || defaultSEO.career.featureImage;

  return {
    title,
    description,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    alternates: {
      canonical: isProduction ? canonicalURL : undefined,
    },
    openGraph: {
      title,
      description,
      siteName: defaultSEO.defaultSiteName,
      locale: defaultSEO.defaultLocale,
      type: defaultSEO.defaultType,
      images: [
        {
          url: featureImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [featureImage],
    },
  };
}



export default async function CareerPage() {
  const response = await getCMSPageBySlug();
  const pageData = response?.data?.pageData || {};
  const uploadedSchemas = getStructuredDataScripts(pageData?.schemaData);
  // console.log(response)
  return (
    <>
      {uploadedSchemas.map((schema, index) => (
        <Script
          key={`career-schema-${index + 1}`}
          id={`career-schema-${index + 1}`}
          type="application/ld+json"
        >
          {schemaToJsonLd(schema)}
        </Script>
      ))}
      <Suspense fallback={<Loading />}>
        {/* <Header data={header} /> */}
        <DynamicHead />
        <CareerSection data={response?.data?.pageData?.careerHeroSection} />
        <LifeAtRapidMoney data={response?.data?.pageData?.lifeAtRapidMoney} />
        <JobOpening data={response?.data?.pageData?.jobOpenings} />
      </Suspense>


      {/* <CareerSection data={career} /> */}
      {/* <LifeAtRapidMoney data={lifeRapidData} />
            <JobOpening data={jobData} /> */}
    </>
  );
}
