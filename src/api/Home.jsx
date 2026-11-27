import { client } from "../sanity/client";

export async function getHomePage() {
  return await client.fetch(`*[_type == "homePage"][0]{
    heroHeadingLine1,
    heroHeadingLine2,
    heroSubHeading,
    heroDescription,
    heroButtonText,
    heroBottomText,
    aboutHeading,
    aboutHighlight,
    aboutDescription1,
    aboutDescription2,
    aboutServices[]{ _key, title },
    servicesTag,
    servicesHeading,
    servicesHighlight,
    servicesDescription,
    services[]{ _key, title, description },
    whyChooseHeading,
    whyChooseDescription,
    features[]{ _key, title, description },
    technologies[]{ _key, name, description, category },
    ctaTitle,
    ctaDescription
  }`);
}