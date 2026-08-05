"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/habitaciones", label: "Habitaciones" },
  { href: "/entorno", label: "Entorno" },
  { href: "/reserva", label: "Reserva y contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-azul-sierra text-blanco-roto">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo_seal.png"
            alt="El Rincón de Gredos"
            width={48}
            height={48}
            className="h-11 w-11 sm:h-12 sm:w-12"
            priority
          />
          <span className="font-display text-lg font-semibold leading-tight sm:text-xl">
            El Rincón de Gredos
          </span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-medium uppercase tracking-wide text-blanco-roto/90 transition-colors hover:text-ocre-atardecer"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-blanco-roto transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-6 bg-blanco-roto transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-6 bg-blanco-roto transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-blanco-roto/10 bg-azul-sierra px-4 pb-4 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 font-sans text-base font-medium text-blanco-roto/90 transition-colors hover:bg-blanco-roto/10 hover:text-ocre-atardecer"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
