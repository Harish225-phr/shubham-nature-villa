import { createFileRoute } from "@tanstack/react-router";

import villaValley from "@/assets/villa-valley.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubham Nature Villa Shimla Hills | Nature Stay in Shoghi" },
      {
        name: "description",
        content:
          "Experience a peaceful mountain getaway at Shubham Nature Villa Shimla Hills, in Village Panog, Shoghi, Himachal Pradesh.",
      },
      { property: "og:title", content: "Shubham Nature Villa Shimla Hills" },
      {
        property: "og:description",
        content: "A welcoming nature stay in Village Panog, Shoghi, Himachal Pradesh.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Shubham Nature Villa Shimla Hills",
          telephone: "+91 62307 11156",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Village Panog, Shimla Hills, Shoghi",
            addressLocality: "Shoghi",
            addressRegion: "Himachal Pradesh",
            postalCode: "171219",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: VillaHome,
});

function VillaHome() {
  return (
    <main id="top" className="relative isolate flex min-h-screen items-end overflow-hidden bg-foreground">
      <img
        src={villaValley.url}
        alt="Shubham Nature Villa overlooking the green Shimla Hills"
        width={1360}
        height={907}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-foreground/60" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-36 text-background sm:px-10 lg:px-16 lg:pb-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-background/80">
          Village Panog · Shoghi · Shimla Hills
        </p>
        <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-8xl">
          Escape to nature. Experience the beauty of Shimla Hills.
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-background/85 sm:text-lg">
          Discover peace, comfort, and unforgettable mountain surroundings at Shubham Nature Villa Shimla Hills.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="tel:+916230711156"
            className="inline-flex min-h-12 items-center rounded-full bg-background px-6 text-sm font-semibold text-foreground transition hover:bg-background/90"
          >
            Call +91 62307 11156
          </a>
          <a
            href="https://wa.me/916230711156"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-background/70 px-6 text-sm font-semibold text-background transition hover:bg-background/10"
          >
            Enquire on WhatsApp
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Shubham+Nature+Villa+Shimla+Hills"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-background/70 px-6 text-sm font-semibold text-background transition hover:bg-background/10"
          >
            Get directions
          </a>
        </div>
      </div>
    </main>
  );
}