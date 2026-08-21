import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const steps = [
  ["Preparação", "Documentos, orçamento e estratégia."],
  ["Primeira chegada", "Emprego, PPSN e acomodação inicial."],
  ["Reunificação familiar", "Residência, família e documentação."],
  ["Vida estabelecida", "Moradia, escola, trabalho e rotina."],
];

export default function HomeHero() {
  return (
    <section id="home-hero" className="bg-[color:var(--green-900)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center lg:px-8 lg:py-20">
        <Reveal variant="left">
          <p className="text-base font-bold uppercase tracking-[0.18em] text-[color:var(--orange-soft)]">
            UM GUIA VIVO PARA IMIGRAR PARA A IRLANDA
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl font-bold leading-[1.05] md:text-7xl">
            Planejar primeiro.<br />Mudar melhor.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">
            Informações práticas para famílias em que um dos cônjuges possui cidadania europeia e o outro não - da preparação ainda no Brasil ao planejamento de residência, trabalho, moradia e vida na Irlanda.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className="btn-primary justify-center" href="/categoria/planejamento">
              Ver primeiros passos
            </Link>
            <Link className="btn-secondary-dark justify-center" href="/categoria/onde-morar">
              Explorar cidades
            </Link>
          </div>
        </Reveal>

        <Reveal variant="right" delay={120} className="rounded-md border border-white/18 bg-white/8 p-6">
          <p className="text-base font-bold uppercase tracking-[0.18em] text-[color:var(--orange-soft)]">
            JORNADA DA IMIGRAÇÃO
          </p>
          <ol className="mt-7 space-y-6">
            {steps.map(([title, text], index) => (
              <li key={title} className="relative flex gap-4">
                {index < steps.length - 1 ? (
                  <span className="absolute left-[11px] top-7 h-[calc(100%+1.5rem)] w-px bg-white/25" aria-hidden="true" />
                ) : null}
                <span
                  className="journey-dot"
                  style={{ "--journey-dot-delay": `${index * 2}s` }}
                  aria-hidden="true"
                />
                <span>
                  <strong className="block text-lg">{title}</strong>
                  <span className="mt-1 block text-base leading-7 text-white/75">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
