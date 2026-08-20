"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { categories } from "@/content/categories";
import Logo from "./Logo";

const navItems = categories.slice(0, 6);

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--green-900)]/95 shadow-[0_8px_24px_rgba(23,63,53,0.16)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo light />

        <nav className="hidden items-center gap-7 text-sm font-semibold text-white/88 lg:flex">
          {navItems.map((item) => (
            <Link key={item.id} href={`/categoria/${item.slug}`} className="hover:text-[color:var(--orange)]">
              {item.title.replace("Planejando a Mudança", "Planejamento").replace("Trabalho & Finanças", "Trabalho").replace("Família & Crianças", "Família").replace("Onde Morar", "Cidades")}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link className="btn-primary" href="/categoria/planejamento">
            Comece aqui
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open ? (
        <nav
          className="border-t border-white/10 px-5 py-4 lg:hidden"
          aria-label="Menu principal"
        >
          <div className="mx-auto grid max-w-7xl gap-3 text-base font-semibold text-white/90">
            {navItems.map((item) => (
              <Link key={item.id} href={`/categoria/${item.slug}`} onClick={() => setOpen(false)}>
                {item.title}
              </Link>
            ))}
            <Link className="btn-primary mt-2 w-full justify-center" href="/categoria/planejamento" onClick={() => setOpen(false)}>
              Comece aqui
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
