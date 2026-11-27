// src/api/job.jsx
import { client } from "../sanity/client";

// Title -> Slug : "Frontend Developer" => "frontend-developer"
export const makeSlug = (t) =>
  (t || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Title -> Short Code
export const JOB_CODES = {
  "Frontend Developer": "TN-01",
  "Backend Developer": "TN-02",
  "UI/UX Designer": "TN-03",
  "React Native App Developer": "TN-04",
  "React Native Developer": "TN-04",
};
export const getJobCode = (title) => JOB_CODES[title] || "TN-01";

// 1. Saglya Jobs chi list - Careers Page sathi
export async function getJobs() {
  const query = `*[_type == "job"] | order(_createdAt desc){
    _id, title, category, department, location, type, level,
    experience, salary, vacancy, deadline, description,
    responsibilities, requirements,
    "slug": slug.current,
    _createdAt, "createdAt": _createdAt
  }`;
  const jobs = await client.fetch(query);
  return jobs.map((j) => ({ ...j, slug: j.slug || makeSlug(j.title), jobCode: getJobCode(j.title) }));
}

// 2. Ek Job chi Detail - ID ne (UUID)
export async function getJobById(id) {
  const query = `*[_type == "job" && _id == $id][0]{
    _id, title, category, department, location, type, level,
    experience, salary, vacancy, deadline, description,
    responsibilities, requirements,
    "slug": slug.current,
    _createdAt, "createdAt": _createdAt
  }`;
  const job = await client.fetch(query, { id });
  if (!job) return null;
  return { ...job, slug: job.slug || makeSlug(job.title), jobCode: getJobCode(job.title) };
}

// 3. Ek Job chi Detail - Slug ne (sundar URL sathi)
// /apply/frontend-developer
export async function getJobBySlug(slug) {
  const query = `*[_type == "job" && slug.current == $slug][0]{
    _id, title, category, department, location, type, level,
    experience, salary, vacancy, deadline, description,
    responsibilities, requirements,
    "slug": slug.current,
    _createdAt, "createdAt": _createdAt
  }`;
  let job = await client.fetch(query, { slug });
  // Sanity madhe slug nasel tar title ne shodh
  if (!job) {
    const all = await getJobs();
    job = all.find((j) =>
      j.slug === slug || `${j.slug}-real-estate-job-description` === slug
    ) || null;
  }
  if (!job) return null;
  return { ...job, slug: job.slug || makeSlug(job.title), jobCode: getJobCode(job.title) };
}

// 4. ID ki Slug kahihi aso - auto olakhun Job de
export async function getJobByIdOrSlug(idOrSlug) {
  if (!idOrSlug) return null;
  const isUUID = idOrSlug.length > 20 && idOrSlug.includes("-");
  if (isUUID) return await getJobById(idOrSlug);
  return await getJobBySlug(idOrSlug);
}

// 5. Careers Page + Jobs donhi ekatra
export async function getCareersPage() {
  const query = `{
    "page": *[_type == "careersPage"][0]{
      bannerTitle, bannerDesc,
      whyLabel, whyHeading, whyRightText, whyCards,
      oppLabel, oppHeading,
      perksTitle, perksSub, perks,
      processTitle, processSub, processSteps,
      lifeLabel, lifeTitle, lifeSub,
      cultureHeading, cultureDesc, cultureCards, cultureStats,
      cultureQuote, cultureQuoteBy,
      ctaTitle, ctaDesc
    },
    "jobs": *[_type == "job"] | order(_createdAt desc){
      _id, title, category, department, location, type, level,
      experience, salary, vacancy, deadline, description,
      responsibilities, requirements,
      "slug": slug.current,
      _createdAt, "createdAt": _createdAt
    }
  }`;
  const data = await client.fetch(query);
  const jobs = (data.jobs || []).map((j) => ({
    ...j,
    slug: j.slug || makeSlug(j.title),
    jobCode: getJobCode(j.title),
  }));
  return { ...data.page, jobs };
}