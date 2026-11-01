import type { NextConfig } from "next";

// The site is now a single page. Every former URL (the redesigned pages and
// the retired WordPress ones) redirects to the section that carries its content.
const sectionRedirects: Array<[string, string]> = [
  // Programs
  ["/practice-intensive", "/#programs"],
  ["/teacher-intensive-course", "/#programs"],
  ["/renew-restart", "/#programs"],
  ["/ashtanga-pranayama-intensive", "/#programs"],
  ["/special-program", "/#programs"],
  ["/ashtanga-yoga-workshop-beijing", "/#programs"],
  ["/ashtanga-private-consultations", "/#programs"],
  ["/what-we-offer", "/#programs"],
  ["/what-we-offer/:path*", "/#programs"],
  ["/teaching-apprenticeship-program", "/#programs"],
  ["/daily-ashtanga-yoga-mysore", "/#programs"],
  ["/online-yoga", "/#programs"],
  ["/radiant-living", "/#programs"],
  ["/pranayama-intensives-with-meditation", "/#programs"],
  ["/meditation-pranayama-and-tantra-private-work", "/#programs"],
  ["/womens-support-consultations", "/#programs"],
  ["/ayurvedic-consultations", "/#programs"],
  ["/ayurvedic-lifestyle-cooking-classes", "/#programs"],
  // Teachers and lineage
  ["/about-us", "/#teachers"],
  ["/about-us/prem", "/#teachers"],
  ["/about-us/radha", "/#teachers"],
  ["/teachers", "/#teachers"],
  // The shala
  ["/about-us/our-shala", "/#shala"],
  ["/about-us/mission", "/#shala"],
  // Students
  ["/about-us/testimonials", "/#voices"],
  ["/gallery", "/#voices"],
  // Book, Shanti Fund and resources
  ["/the-only-way-out-is-in", "/#book"],
  ["/checkout/:path*", "/#book"],
  ["/shanti-foundation", "/#book"],
  ["/donation-confirmation", "/#book"],
  ["/donation-failed", "/#book"],
  ["/donor-dashboard", "/#book"],
  ["/free-download", "/#book"],
  ["/videos", "/#book"],
  ["/podcast", "/#book"],
  ["/network", "/#book"],
  // FAQ and travel
  ["/faq", "/#faq"],
  ["/bali", "/#faq"],
  ["/shuttle-and-travel-service", "/#faq"],
  // Apply
  ["/contact", "/#apply"],
  ["/deposit/:path*", "/#apply"],
  ["/welcoming-international-tour-groups", "/#apply"],
  ["/guide-for-chinese-students", "/#apply"],
  ["/links", "/"],
];

const nextConfig: NextConfig = {
  // The dev-only "N" badge sat over the bottom-left tile of every section.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  images: {
    // Images are resized and converted to WebP ahead of time by
    // scripts/optimize-images.mjs, so they are served as-is and never use
    // the Vercel Image Optimization quota.
    unoptimized: true,
  },
  async redirects() {
    return sectionRedirects.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}/`, destination, permanent: true },
    ]);
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
