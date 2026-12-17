import React, { Suspense } from "react";
import { getServerApiUrl } from "@/utils/serverApi";
// import Header from "@/components/head/head";
// import homePageData from "@/json/homepage/home.json";
import PromoSection from "@/components/promo-section/promoWrapper";
import GlobalHeroSection from "@/components/global-hero-section/heroSection";
import ProductFAQ from "@/app/product-faq/page";
import ProductRepayment from "@/components/product-repayment/productRepayment";
import ProductTermLoans from "@/components/product-term-loans/productTermLoans";
import ProductInstantAccess from "@/components/product-instant-access/productInstantAccess";
// import productPageData from "@/json/product/product.json"
import endpoints from "@/constants/endpoints";
import Loading from "../loading";
import DynamicHead from "@/components/head/dynamicHead";
import defaultSEO from "@/constants/defaultSEO";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/BreadCrumb";
import Script from "next/script";
import { getStructuredDataScripts, schemaToJsonLd } from "@/utils/structuredData";
import LoanContentSections from "@/components/loan-landing/LoanContentSections";
import { instantPersonalLoanContent } from "@/constants/instantPersonalLoanContent";

const fallbackFinancialProductSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialProduct",
  name: "Instant Personal Loan",
  description:
    "Explore RapidMoney's digital loan offerings tailored for your needs. Quick disbursal, flexible repayment, and 100% online application process.",
  brand: {
    "@type": "Organization",
    name: "Rapid Money",
    url: "https://www.rapidmoney.in/",
  },
  url: "https://www.rapidmoney.in/instant-personal-loan",
};

const fallbackFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: instantPersonalLoanContent.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const getCMSPageBySlug = async () => {
  try {
    const response = await fetch(
      getServerApiUrl() + endpoints.get_cms_page + "/product",
      {
        cache: "no-store",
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
  const canonicalURL = "https://www.rapidmoney.in/instant-personal-loan";

  const title = data?.meta_title
    ? data?.meta_title
    : defaultSEO?.product?.title;


  const description = data?.meta_description
    ? data?.meta_description
    : defaultSEO?.product?.description;

  const featureImage =
    data?.feature_image?.[0]?.url || defaultSEO?.product?.featureImage;

  return {
    title,
    description,
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    alternates: {
      canonical: canonicalURL,
    },
    other: {
    keywords:
      "Rapid Money, RapidMoney, Rapid Money Personal Loans, Rapid Money Loan",
    },
    openGraph: {
      title,
      description,
      url: "https://www.rapidmoney.in/instant-personal-loan",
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

export default async function page() {
  const response = await getCMSPageBySlug();
  const pageData = response?.data?.pageData || {};
  const uploadedSchemas = getStructuredDataScripts(pageData?.schemaData);

  // const header = homePageData.header;
  // const promo = homePageData.promoSection;
  // const heroSection = homePageData.heroSection;
  // const repaymentData = productPageData.repaymentSection

  return (
    <>
      {uploadedSchemas.length ? (
        uploadedSchemas.map((schema, index) => (
          <Script
            key={`product-schema-${index + 1}`}
            id={`product-schema-${index + 1}`}
            type="application/ld+json"
          >
            {schemaToJsonLd(schema)}
          </Script>
        ))
      ) : (
        <>
          <Script id="product-schema" type="application/ld+json">
            {schemaToJsonLd(fallbackFinancialProductSchema)}
          </Script>
          <Script id="productFAQ-schema" type="application/ld+json">
            {schemaToJsonLd(fallbackFaqSchema)}
          </Script>
        </>
      )}
      <Suspense fallback={<Loading />}>
        {/* <Header isDark={true} data={header} /> */}
        <DynamicHead isDark={true} />

        <GlobalHeroSection data={response?.data?.pageData?.heroSection} />
        <Breadcrumb />
        <ProductRepayment data={response?.data?.pageData?.repaymentData} />
        {/* Content is hardcoded in the component (not CMS-driven). Edit values in components/product-term-loans/productTermLoans.js */}
        <ProductTermLoans />
        <ProductInstantAccess data={response?.data?.pageData?.instantAccess} />
        <div className="container mx-auto px-4 max-w-5xl">
          <LoanContentSections page={instantPersonalLoanContent} />
        </div>
        <ProductFAQ respone={response} />
        <PromoSection />
      </Suspense>

      {/* <GlobalHeroSection data={heroSection} />
      <ProductRepayment data={repaymentData} />
      <ProductTermLoans />
      <ProductInstantAccess />
      <ProductFAQ />
      <PromoSection data={promo} /> */}
    </>
  );
}
