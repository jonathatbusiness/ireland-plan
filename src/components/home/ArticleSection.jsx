"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import ArticleCard from "@/components/article/ArticleCard";
import CategoryIcon from "@/components/home/CategoryIcon";
import Reveal from "@/components/ui/Reveal";

export default function ArticleSection({ category, articles }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const visibleArticles = useMemo(() => articles.filter(Boolean), [articles]);
  const maxIndex = Math.max(0, visibleArticles.length - itemsPerView);
  const boundedActiveIndex = Math.min(activeIndex, maxIndex);
  const hasCarousel = maxIndex > 0;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const syncItemsPerView = () => setItemsPerView(media.matches ? 1 : 3);

    syncItemsPerView();
    media.addEventListener("change", syncItemsPerView);

    return () => media.removeEventListener("change", syncItemsPerView);
  }, []);

  useEffect(() => {
    if (!hasCarousel) return undefined;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [hasCarousel, maxIndex]);

  const showPrevious = () => {
    setActiveIndex((current) => (current <= 0 ? maxIndex : current - 1));
  };

  const showNext = () => {
    setActiveIndex((current) => (current >= maxIndex ? 0 : current + 1));
  };

  return (
    <Reveal as="section" className="section-block timeline-node" variant="up">
      <span className="timeline-marker">
        <CategoryIcon categoryId={category.id} size={24} />
      </span>
      <div className="section-heading mb-6">
        <div className="min-w-0">
          <h2 className="section-title">{category.title}</h2>
          <p className="mt-2 max-w-2xl text-[color:var(--text)]">{category.description}</p>
        </div>
      </div>
      <div className="article-carousel" style={{ "--carousel-index": boundedActiveIndex, "--items-per-view": itemsPerView }}>
        <div className="article-carousel-track">
          {visibleArticles.map((article) => (
            <div key={article.slug} className="article-carousel-slide">
              <ArticleCard article={article} compact />
            </div>
          ))}
        </div>
      </div>
      {hasCarousel ? (
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Mostrar artigos anteriores"
            onClick={showPrevious}
          >
            <FiChevronLeft size={18} />
          </button>
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={`carousel-dot ${boundedActiveIndex === index ? "is-active" : ""}`}
              aria-label={`Mostrar grupo ${index + 1}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
          <button
            type="button"
            className="carousel-arrow"
            aria-label="Mostrar próximos artigos"
            onClick={showNext}
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      ) : null}
      <Link className="section-more-link" href={`/categoria/${category.slug}`}>
        Ver todos -&gt;
      </Link>
    </Reveal>
  );
}
