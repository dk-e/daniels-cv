import type { MetadataRoute } from "next";
import { cv } from "@/content/cv";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${cv.url}/sitemap.xml`,
  };
}
