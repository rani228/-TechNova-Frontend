import { client } from "../sanity/client";

// ✅ Fakt Careers Page sathi - Dusra kahich nahi
export async function getCareersPage() {
  const query = `*[_type == "careersPage"][0]{
    bannerTitle,
    bannerDesc,
    whyLabel,
    whyHeading,
    whyRightText,
    whyCards,
    oppLabel,
    oppHeading,
    perksTitle,
    perksSub,
    perks,
    processTitle,
    processSub,
    processSteps,
    lifeLabel,
    lifeTitle,
    lifeSub,
    cultureHeading,
    cultureDesc,
    cultureCards,
    cultureStats,
    cultureQuote,
    cultureQuoteBy,
    ctaTitle,
    ctaDesc,
    "jobs": jobs[]->{
      _id,
      title,
      "slug": slug.current,
      category,
      department,
      location,
      type,
      level,
      experience,
      salary,
      vacancy,
      deadline,
      description,
      responsibilities,
      requirements,
      _createdAt,
      "createdAt": _createdAt
    }
  }`;
  return await client.fetch(query);
}