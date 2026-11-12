import type { MetadataRoute } from "next";
import { cv } from "@/content/cv";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: cv.url }];
}
