import { getSiteUrl } from "@/lib/site-url";

export function StructuredData() {
  const base = getSiteUrl();
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: "Fizyoterapist Samet Yücel",
        inLanguage: "tr-TR",
        publisher: { "@id": `${base}/#business` }
      },
      {
        "@type": "MedicalBusiness",
        "@id": `${base}/#business`,
        name: "Fizyoterapist Samet Yücel",
        image: `${base}/logo-live-v4.png`,
        url: base,
        telephone: "+905550062696",
        email: "fztsametyucel@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kadıköy, 20147.sokak Alkın İş Merkezi No:2 Kat:2 Ofis No:21",
          addressLocality: "Edremit",
          addressRegion: "Balıkesir",
          postalCode: "10300",
          addressCountry: "TR"
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "20:00"
          }
        ]
      }
    ]
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
