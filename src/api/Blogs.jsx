// src/api/Blogs.js
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "7sp3ksgg",
  dataset: "production",
  useCdn: false, // 👈 Write sathi false kele - Nahi tar Comment Save honar nahi
  apiVersion: "2024-01-01",
  token: import.meta.env.VITE_SANITY_TOKEN, // 👈 .env madhe Token takaycha aahe
});

// ✅ Blogs Page Sathi - Sagla Blog List
export const getBlogs = async () => {
  const query = `*[_type == "blog"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    category,
    author,
    authorRole,
    authorLetter,
    authorColor,
    authorBio,
    date,
    readTime,
    description,
    imageUrl,
    tags,
    likes,
    views
  }`;
  const data = await client.fetch(query);
  return data;
};

// ✅ BlogDetail Page Sathi - Ek Blog Slug ne
export const getBlogBySlug = async (slug) => {
  const query = `*[_type == "blog" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    author,
    authorRole,
    authorLetter,
    authorColor,
    authorBio,
    date,
    readTime,
    description,
    imageUrl,
    tags,
    likes,
    views
  }`;
  const data = await client.fetch(query, { slug });
  return data;
};

// ✅ 3. Comments Vachayche - BlogsDetails Madhun - HE NAVIN ADD KELE
export const getComments = async (slug) => {
  const query = `*[_type == "blogsdetails" && blogSlug == $slug] | order(_createdAt desc) {
    _id,
    blogSlug,
    name,
    email,
    message,
    parentId,
    replyToName,
    date,
    time
  }`;
  const data = await client.fetch(query, { slug });
  return (data || []).map((c) => ({
    _id: c._id,
    id: c._id,
    name: c.name,
    email: c.email,
    text: c.message,
    message: c.message,
    parentId: c.parentId || null,
    replyToName: c.replyToName || "",
    date: c.date || "",
    time: c.time || "",
    letter: c.name?.charAt(0)?.toUpperCase() || "U",
  }));
};

// ✅ 4. Comment Takaycha - BlogsDetails Madhe Save - HE PAN NAVIN ADD KELE
export const postComment = async ({ slug, name, email, text, parentId, replyToName }) => {
  const now = new Date();
  const doc = {
    _type: "blogsdetails",
    blogSlug: slug,
    name,
    email,
    message: text,
    parentId: parentId || "",
    replyToName: replyToName || "",
    date: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    time: now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
  };
  const created = await client.create(doc);
  return {
    _id: created._id,
    id: created._id,
    name,
    email,
    text,
    message: text,
    parentId: parentId || null,
    replyToName: replyToName || "",
    date: doc.date,
    time: doc.time,
    letter: name.charAt(0).toUpperCase(),
  };
};