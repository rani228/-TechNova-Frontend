// src/api/Blogs.js - For BlogDetail.jsx - blogsdetails Schema
import { client } from "../sanity/client";

// ✅ 1. GET ONE BLOG - For BlogDetail Top Part
export async function getBlogBySlug(slug) {
  return await client.fetch(
    `*[_type == "blog" && slug.current == $slug][0] {
      _id, title, slug, category, author, authorRole,
      authorLetter, authorColor, authorBio, date, readTime,
      imageUrl, description, tags, likes, views
    }`,
    { slug }
  );
}

// ✅ 2. GET ALL BLOGS - For Recent Articles in Sidebar
export async function getBlogs() {
  return await client.fetch(
    `*[_type == "blog"] | order(_createdAt desc) {
      _id, title, slug, category, author, authorRole,
      authorLetter, authorColor, authorBio, date, readTime,
      imageUrl, description, tags, likes, views
    }`
  );
}

// ✅ 3. GET COMMENTS - From blogsdetails Schema
export async function getComments(slug) {
  return await client.fetch(
    `*[_type == "blogsdetails" && slug == $slug] | order(_createdAt desc) {
      _id, slug, name, email, text, parentId,
      replyToName, date, time, letter
    }`,
    { slug }
  );
}

// ✅ 4. POST COMMENT - Save to blogsdetails Schema
export async function postComment({ slug, name, email, text, parentId, replyToName }) {
  const doc = await client.create({
    _type: "blogsdetails", // ⚠️ Must be same as schema name: 'blogsdetails'
    slug: slug,
    name: name.trim(),
    email: email.trim(),
    text: text.trim(),
    parentId: parentId || null,
    replyToName: replyToName || "",
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    letter: name.trim().charAt(0).toUpperCase(),
  });
  return doc;
}