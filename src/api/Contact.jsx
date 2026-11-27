import { client } from "../sanity/client";

export async function getContactPage() {
  try {
    const data = await client.fetch(
      `*[_type == "contactPage"][0]{
        title,
        heading,
        intro,
        address,
        email,
        phone,
        phoneLink,
     
        mapUrl,
        mapLink,
        topBanner{
          heading,
          description,
          "imageUrl": image.asset->url
        },
        stats[]{
          value,
          label
        },
        form{
          heading,
          description,
          nameLabel,
          namePlaceholder,
          emailLabel,
          emailPlaceholder,
          phoneLabel,
          phonePlaceholder,
          phoneHint,
          inquiryTypes,
          services,
          privacyText,
          buttonText
        },
        social{
          facebook,
          instagram,
          twitter,
          linkedin,
          youtube,
          whatsapp
        }
      }`
    );
    return data || null;
  } catch (error) {
    console.log("Contact API Error:", error);
    return null;
  }
}