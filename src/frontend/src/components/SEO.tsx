import { useEffect } from "react";

export default function SEO() {
  useEffect(() => {
    // Add JSON-LD structured data
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "GOWSHICK T",
      jobTitle: "Front-End Developer",
      description:
        "Front-End Developer with 4 years of experience building high-performance, responsive, and interactive web applications. Specialized in HTML5, SCSS, JavaScript, Next.js, Astro.js, and Salesforce Marketing Cloud.",
      url: "https://gowshickt.netlify.app/",
      email: "thirugowshi00@gmail.com",
      telephone: "+916382762653",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Melur, Madurai",
        addressCountry: "India",
      },
      sameAs: ["https://gowshickt.netlify.app/"],
      knowsAbout: [
        "HTML5",
        "CSS3",
        "SCSS",
        "JavaScript",
        "Next.js",
        "Astro.js",
        "Salesforce Marketing Cloud",
        "Performance Optimization",
        "Responsive Design",
      ],
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
}
