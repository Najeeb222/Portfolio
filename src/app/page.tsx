import { site } from "@constants/site";
import { HomeContainer } from "@modules/Home";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}/assets/images/headerImg.png`,
  jobTitle: "Full Stack Developer",
  description: site.description,
  email: `mailto:${site.email}`,
  telephone: site.phone.replaceAll(" ", ""),
  knowsAbout: ["Next.js", "React", "TypeScript", "Three.js", "Node.js", "MongoDB", "Technical SEO"],
  sameAs: site.socials.map((social) => social.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <HomeContainer />
    </>
  );
}
