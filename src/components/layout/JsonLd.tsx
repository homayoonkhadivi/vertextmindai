import { site } from "@/config/site";

// schema.org structured data so search engines understand the business.
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.founder,
    url: site.url,
    email: site.email,
    image: `${site.url}/og.png`,
    jobTitle: "Senior AI/ML Engineer",
    description: site.description,
    address: { "@type": "PostalAddress", addressCountry: site.country },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Computer Vision",
      "MLOps",
    ],
    sameAs: Object.values(site.social),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is static and contains no user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
