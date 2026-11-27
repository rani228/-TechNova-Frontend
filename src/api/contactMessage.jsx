// src/api/Contact.js - Fakt Contact Page Sathi
import { client } from "../sanity/client";

// ✅ Contact Page Cha Content - Banner, Address, Stats - Tuza Aadhicha
export async function getContactPage() {
  return await client.fetch(
    `*[_type == "contactPage"][0] {
      topBanner { imageUrl, heading, description },
      heading, intro, address, email, phone, phoneLink, mapUrl, mapLink,
      social, stats, form { heading, description, nameLabel, namePlaceholder, emailLabel, emailPlaceholder, phoneLabel, phonePlaceholder, phoneHint, inquiryTypes, services, privacyText, buttonText }
    }`
  );
}

// ✅ Contact Page Cha Form Save - contactMessage Schema madhe
export async function saveContactMessage(form) {
  const name = (form.name || "").trim();
  const company = (form.company || "").trim();
  const mobile = (form.mobile || "").trim();
  const email = (form.email || "").trim().toLowerCase();
  const inquiryType = form.inquiryType || "";
  const service = form.service || "";
  const subject = (form.subject || "").trim();
  const message = (form.message || "").trim();

  // ✅ Validation - Contact.jsx sarkhich
  if (!/^[A-Za-z ]+$/.test(name)) throw new Error("Name should contain only letters.");
  if (name.split(/\s+/).length < 2) throw new Error("Please enter your full name. Ex: Rani Choramale");
  if ((inquiryType === "New Project" || inquiryType === "New Project / Customer") && !company)
    throw new Error("Please enter your Company Name. It is required for New Project / Customer.");
  if (!/^[0-9]{10}$/.test(mobile)) throw new Error("Please enter 10-digit mobile number.");
  if (/^0/.test(mobile)) throw new Error("Mobile number should not start with 0.");
  if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email))
    throw new Error("Please enter a valid email. Ex: you@company.com");
  if (!inquiryType) throw new Error("Please select Inquiry Type.");
  if (!service) throw new Error("Please select Service Required.");
  if (!message || message.length < 10) throw new Error("Message should be at least 10 characters.");

  // ✅ SAVE - Tujya contactMessage.js Schema Pramane - Exact Field Naav
  const doc = await client.create({
    _type: "contactMessage",
    name,
    company: company || "Not Provided",
    mobile, // ✅ Contact Page madhe mobile ch ahe
    email,
    inquiryType,
    service,
    subject: subject || "Not Provided",
    message,
    status: "new",
    source: "contact-page", // ✅ Fakt Contact Page
    submittedAt: new Date().toISOString(),
  });

  return doc;
}