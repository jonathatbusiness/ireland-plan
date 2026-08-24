"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/content/categories";
import Logo from "./Logo";

const navItems = categories.slice(0, 6);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef(null);
  const menuVisible = open || closing;

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        window.clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const openMenu = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }

    setClosing(false);
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    setClosing(true);

    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }

    closeTimer.current = window.setTimeout(() => {
      setClosing(false);
    }, 220);
  };

  const toggleMenu = () => {
    if (open) {
      closeMenu();
      return;
    }

    openMenu();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--green-900)]/95 shadow-[0_8px_24px_rgba(23,63,53,0.16)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Logo light />

        <nav className="hidden items-center gap-7 text-base font-semibold text-white/88 lg:flex">
          {navItems.map((item) => (
            <Link key={item.id} href={`/categoria/${item.slug}`} className="hover:text-[color:var(--orange)]">
              {item.title.replace("Planejando a Mudança", "Planejamento").replace("Trabalho & Finanças", "Trabalho").replace("Família & Crianças", "Família").replace("Onde Morar", "Cidades")}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link className="btn-primary" href="/criar-curriculo">
            Criar currículo
          </Link>
        </div>

        <button
          type="button"
          className={`hamburger-button ${open ? "is-open" : ""}`}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuVisible ? (
        <nav
          className={`mobile-menu ${closing ? "is-closing" : ""} lg:hidden`}
          aria-label="Menu principal"
        >
          <div className="mx-auto grid max-w-7xl gap-3 text-base font-semibold text-white/92">
            {navItems.map((item, index) => (
              <Link
                key={item.id}
                href={`/categoria/${item.slug}`}
                className="mobile-menu-link"
                style={{ "--menu-item-delay": `${index * 45}ms` }}
                onClick={closeMenu}
              >
                {item.title}
              </Link>
            ))}
            <Link
              href="/criar-curriculo"
              className="mobile-menu-link rounded-md bg-[color:var(--orange)] px-4 py-3 text-white"
              style={{ "--menu-item-delay": `${navItems.length * 45}ms` }}
              onClick={closeMenu}
            >
              Criar currículo
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
