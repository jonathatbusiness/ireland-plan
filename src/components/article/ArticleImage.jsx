import Image from "next/image";

export default function ArticleImage({
  src,
  alt,
  caption,
  credit,
  width = 1200,
  height = 750,
  priority = false,
  sizes = "(min-width: 1024px) 768px, calc(100vw - 40px)",
}) {
  return (
    <figure className="article-component">
      <div className="overflow-hidden rounded-md border border-[color:var(--stone)] bg-[color:var(--cream-2)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="h-auto w-full object-cover"
        />
      </div>
      {caption || credit ? (
        <figcaption className="mt-2 text-base leading-7 text-[color:var(--muted)]">
          {caption}
          {caption && credit ? " " : null}
          {credit ? <span className="font-semibold">Crédito: {credit}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
