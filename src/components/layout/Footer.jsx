import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[color:var(--green-900)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr] lg:px-8">
        <div className="max-w-xl">
          <Logo light />
          <p className="mt-5 text-base leading-7 text-white/78">
            Pesquisa e organização de informações para famílias planejando uma nova vida na Irlanda.
          </p>
        </div>
        <nav className="flex flex-wrap items-start gap-5 text-base font-semibold text-white/85 md:justify-end">
          <Link href="/sobre" className="hover:text-white">Sobre</Link>
          <Link href="/categoria/planejamento" className="hover:text-white">Categorias</Link>
          <a href="#fontes" className="hover:text-white">Fontes</a>
        </nav>
      </div>
    </footer>
  );
}
