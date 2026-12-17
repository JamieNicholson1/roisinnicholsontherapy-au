import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/constants"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/miscarriage-counselling", priority: 0.9 },
    { path: "/stillbirth-support", priority: 0.9 },
    { path: "/tfmr-support", priority: 0.9 },
    { path: "/pregnancy-after-loss", priority: 0.9 },
    { path: "/grief-and-loss", priority: 0.9 },
    { path: "/therapy", priority: 0.8 },
    { path: "/about", priority: 0.8 },
    { path: "/pricing", priority: 0.7 },
    { path: "/guides", priority: 0.8 },
    { path: "/guides/online-counselling-across-australia", priority: 0.7 },
    { path: "/guides/medicare-and-private-health", priority: 0.7 },
    { path: "/guides/what-to-say-after-a-stillbirth", priority: 0.7 },
    { path: "/guides/what-to-say-after-a-miscarriage", priority: 0.7 },
    { path: "/guides/what-happens-on-the-free-call", priority: 0.7 },
    { path: "/grief-course", priority: 0.7 },
    { path: "/training/working-with-baby-loss", priority: 0.8 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms-conditions", priority: 0.2 },
  ]

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }))
}
