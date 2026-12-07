import { MetadataRoute } from "next";
import { metaData } from "./config";

const baseUrl = metaData.baseUrl.endsWith("/")
  ? metaData.baseUrl
  : `${metaData.baseUrl}/`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let routes = ["", "projects", "works"].map((route) => ({
    url: `${baseUrl}${route}`,
  }));

  return [...routes];
}
