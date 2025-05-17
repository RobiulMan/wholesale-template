import ContactForm from "../components/ContactForm";
import FooterSection from "../components/FooterSection";
import HeadLabel from "../components/HeadLebel";
import Navbar from "../components/Navbar";
import SiglePageHeroSection from "../components/SiglePageHeroSection";
import Cover from "@/public/singlepagecover/about.png";
import JsonLd from "@/app/components/JsonLd/JsonLd";

export default function Contact() {
  return (
    <>
      <HeadLabel />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          inLanguage: "en-US",
          isPartOf: {
            "@type": "WebSite",
            name: "Excellusense Wholesale Trading Supplies.",
            url: "https://excellusense.com",
          },
          about: {
            "@type": "Organization",
            name: "Excellusense Wholesale Trading Supplies.",
            url: "https://excellusense.com",
            logo: "https://excellusense.com/logo.png",
            description:
              "Excellusense Wholesale Trading Supplies . is a leading provider of mobile and electronic accessories products to wholesalers and retailers in the US, CA, UK and Europe.",
          },
          mainEntity: {
            "@type": "ContactPoint",
            telephone: "+1 (316) 208-6583",
            email: "support@excellusense.com",
            contactType: "customer service",
            areaServed: ["US", "CA", "UK", "Europe"],
            availableLanguage: ["English"],
          },
          address: {
            "@type": "PostalAddress",
            streetAddress: "331 Quail Dr N Phoenixville",
            addressLocality: "Phoenixville",
            addressRegion: "PA",
            addressCountry: "US",
            postalCode: "19460",
          },
        }}
      />

      <Navbar />
      <SiglePageHeroSection
        imageSrc={Cover}
        title="Contact us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <div className="dark:bg-gray-800">
        <ContactForm />
      </div>

      <FooterSection />
    </>
  );
}
