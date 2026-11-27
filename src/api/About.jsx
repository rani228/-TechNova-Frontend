import { createClient } from "@sanity/client";

// ===== SANITY CLIENT =====
const client = createClient({
  projectId: "7sp3ksgg", // Sanity Dashboard Madhun Ghe
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

// ===== IMAGE URL - PACKAGE SHIVAY - MANUAL =====
const PROJECT_ID = "7sp3ksgg";
const DATASET = "production";

export const urlFor = (source) => {
  if (!source?.asset?._ref) return null;
  // asset _ref - image-abc123-1000x600-jpg
  const ref = source.asset._ref;
  const [, id, dims, format] = ref.split("-");
  return `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${id}-${dims}.${format}`;
};

// ===== GET ABOUT PAGE =====
export async function getAboutPage() {
  const query = `*[_type == "aboutPage"][0]{
    topBanner{ tag, title, description, image },
    company{ tag, heading, description, image, rightText, stats[]{ value, label }, services },
    howItWorks{ heading, description, phases[]{ num, title, desc, image } },
    empowering[]{ tag, title, desc },
    foundation[]{ title, desc, color },
    whyChoose[]{ title, desc },
    journey[]{ year, title, desc },
    cards[]{ title, description }
  }`;

  const data = await client.fetch(query);
  if (!data) return null;

  return {
    ...data,
    topBanner: data.topBanner ? {
      ...data.topBanner,
      imageUrl: data.topBanner.image ? urlFor(data.topBanner.image) : null,
    } : null,
    company: data.company ? {
      ...data.company,
      imageUrl: data.company.image ? urlFor(data.company.image) : null,
    } : null,
    howItWorks: data.howItWorks ? {
      ...data.howItWorks,
      phases: data.howItWorks.phases?.map((p) => ({
        ...p,
        imageUrl: p.image ? urlFor(p.image) : null,
      })),
    } : null,
  };
}