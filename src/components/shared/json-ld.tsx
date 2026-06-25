import { getProfile } from "@/lib/content";

export function JsonLd() {
  const profile = getProfile();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.tagline,
    email: profile.email,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://arifansari.dev",
    sameAs: [
      profile.social.github,
      profile.social.linkedin,
      profile.social.twitter,
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Data Science",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
