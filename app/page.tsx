import Portfolio from "@/components/portfolio";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karthikeya Chukka",
  url: "https://karthikeyachukka.vercel.app",
  email: "mailto:chukka.karthik2805@gmail.com",
  jobTitle: "Full Stack Developer",
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Malla Reddy University" },
  sameAs: ["https://github.com/karthik7898", "https://www.linkedin.com/in/chukka-karthikeya2805/"],
  knowsAbout: ["React", "Next.js", "Java", "Spring Boot", "Node.js", "MongoDB", "Full Stack Development"],
};

export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Portfolio /></>;
}
