import Loading from "@/app/loading";
import { getServerApiUrl } from "@/utils/serverApi";
import Header from "@/components/head/head";

import endpoints from "@/constants/endpoints";
import { Suspense } from "react";


const getCMSPageBySlug = async () => {
  try {
    const response = await fetch(
      getServerApiUrl() +
      endpoints.get_cms_page +
      "/header",
      {
        cache: 'no-store',
      }
    );

    return await response.json();
  } catch (error) {
    console.error("API call failed: ", error);
    return null;
  }
};

export default async function DynamicHead({ isDark }) {

  const response = await getCMSPageBySlug();
  // console.log(response?.data?.pageData?.header)

  return (

    <>
      <Suspense fallback={<Loading />}>
      <Header data={response?.data?.pageData?.header} isDark={isDark} />
      </Suspense>
    </>

  );
}
