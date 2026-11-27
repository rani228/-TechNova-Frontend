import { client } from "../sanity/client";

interface JobApplicationForm {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  whatsapp: string;
  gender: string;
  dob: string;
  country: string;
  state: string;
  city: string;
  address: string;
  linkedin: string;
  portfolio: string;
  candidateType: string;
  education: string;
  otherEducation: string;
  college: string;
  otherCollege: string;
  year: string;
  skills: string;
  experience: string;
  availability: string;
  notice: string;
  coverLetter: string;
  resume: string;
  resumeFile?: File;
}

interface JobSummary {
  _id?: string;
  title?: string;
}

interface ApplicationDocument {
  _type: "application";
  [key: string]: unknown;
}

// 1. Application Submit - Sanity madhe save
export async function submitApplication(form: JobApplicationForm, job?: JobSummary | null) {
  let resumeAsset = null;

  // Resume PDF upload
  if (form.resumeFile) {
    resumeAsset = await client.assets.upload("file", form.resumeFile, {
      filename: form.resumeFile.name,
      contentType: "application/pdf",
    });
  }

  const doc: ApplicationDocument = {
    _type: "application",
    jobTitle: job?.title || "",
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    mobile: form.mobile,
    whatsapp: form.whatsapp || "",
    gender: form.gender,
    dob: form.dob,
    country: form.country,
    state: form.state,
    city: form.city,
    address: form.address || "",
    linkedin: form.linkedin || "",
    portfolio: form.portfolio || "",
    candidateType: form.candidateType,
    education: form.education === "Other" ? form.otherEducation : form.education,
    college: form.college === "Other" ? form.otherCollege : form.college,
    year: form.year,
    skills: form.skills,
    experience: form.experience,
    availability: form.availability,
    notice: form.notice || "",
    coverLetter: form.coverLetter || "",
    resumeName: form.resume || "",
    status: "New",
  };

  // Job reference - fakt khara Sanity Job asel tar
  if (job?._id && !job._id.startsWith("fallback-")) {
    doc.job = { _type: "reference", _ref: job._id };
  }

  // Resume file reference
  if (resumeAsset) {
    doc.resume = {
      _type: "file",
      asset: { _type: "reference", _ref: resumeAsset._id },
    };
  }

  return await client.create(doc);
}

// 2. Saglya Applications - Admin / HR sathi
export async function getApplications() {
  const query = `*[_type == "application"] | order(_createdAt desc){
    _id, firstName, lastName, email, mobile, whatsapp,
    jobTitle, candidateType, education, college, year,
    skills, experience, availability, status,
    "resumeUrl": resume.asset->url,
    _createdAt
  }`;
  return await client.fetch(query);
}

// 3. Ekach Job chya Applications
export async function getApplicationsByJob(jobId: string) {
  const query = `*[_type == "application" && job._ref == $jobId] | order(_createdAt desc){
    _id, firstName, lastName, email, mobile, status, _createdAt
  }`;
  return await client.fetch(query, { jobId });
}