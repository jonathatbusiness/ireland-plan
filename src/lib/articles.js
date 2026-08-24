import { firstBatchArticles } from "@/content/articles/first-batch";
import { secondBatchArticles } from "@/content/articles/second-batch";
import planejamento01 from "@/content/articles/mock-planejamento-01";
import planejamento02 from "@/content/articles/mock-planejamento-02";
import planejamento03 from "@/content/articles/mock-planejamento-03";
import imigracao01 from "@/content/articles/mock-imigracao-01";
import moradia01 from "@/content/articles/mock-moradia-01";
import trabalho01 from "@/content/articles/mock-trabalho-01";
import familia01 from "@/content/articles/mock-familia-01";
import cidades01 from "@/content/articles/mock-cidades-01";
import vidaPratica01 from "@/content/articles/mock-vida-pratica-01";

const mockArticles = [
  planejamento01,
  planejamento02,
  planejamento03,
  imigracao01,
  moradia01,
  trabalho01,
  familia01,
  cidades01,
  vidaPratica01,
];

const articles = [...firstBatchArticles, ...secondBatchArticles, ...mockArticles].sort(
  (a, b) => new Date(b.date) - new Date(a.date),
);

export function getAllArticles({ includeDrafts = false } = {}) {
  return includeDrafts ? articles : articles.filter((article) => !article.draft);
}

export function getArticleBySlug(slug) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category, options) {
  return getAllArticles(options).filter((article) => article.category === category);
}

export function getFeaturedArticles(options) {
  return getAllArticles(options).filter((article) => article.featured);
}

export function getLatestArticles(limit = 6, options) {
  return getAllArticles(options).slice(0, limit);
}

export function getRelatedArticles(article, limit = 3) {
  return getAllArticles()
    .filter((item) => item.slug !== article.slug)
    .map((item) => ({
      item,
      score:
        (item.category === article.category ? 3 : 0) +
        item.tags.filter((tag) => article.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score || new Date(b.item.date) - new Date(a.item.date))
    .slice(0, limit)
    .map(({ item }) => item);
}
