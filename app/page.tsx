import HomeClient from "./HomeClient";
import { fetchLandingData } from "../lib/fetchLandingData";

export default async function Page() {
  const data = await fetchLandingData();
  return (
    <>
      <link
        rel="preload"
        href="/images/hero-chef.webp"
        as="image"
        type="image/webp"
        fetchPriority="high"
      />
      <HomeClient {...data} />
    </>
  );
}
