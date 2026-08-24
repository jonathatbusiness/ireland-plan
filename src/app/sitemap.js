import { categories } from "@/content/categories";
import { siteConfig } from "@/config/site";
import { getAllArticles } from "@/lib/articles";

export default function sitemap() {
  if (!siteConfig.url) {
    return [];
  }

  const base = siteConfig.url;
  const staticRoutes = ["", "/sobre", "/criar-curriculo"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = categories.map((category) => ({
    url: `${base}/categoria/${category.slug}`,
    lastModified: new Date(),
  }));

  const articleRoutes = getAllArticles({ includeDrafts: false }).map((article) => ({
    url: `${base}/artigos/${article.slug}`,
    lastModified: article.updatedAt,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
