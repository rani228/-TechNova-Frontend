import { client } from "../sanity/client";

export async function getServicesPage() {
  try {
    const data = await client.fetch(
      `*[_type == "servicesPage"][0]{
        topBanner{
          description,
          "imageUrl": image.asset->url
        },
        services[]{
          title,
          category,
          description,
          details,
          features,
          "imageUrl": image.asset->url
        }
      }`
    );
    return data || {};
  } catch (error) {
    console.log("Services API Error:", error);
    return {};
  }
}