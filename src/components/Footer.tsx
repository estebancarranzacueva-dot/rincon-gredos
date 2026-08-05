import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-azul-sierra text-blanco-roto">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo_seal.png"
              alt="El Rincón de Gredos"
              width={44}
              height={44}
              className="h-11 w-11"
            />
            <span className="font-display text-lg font-semibold">El Rincón de Gredos</span>
          </div>
          <p className="max-w-xs font-sans text-sm text-blanco-roto/80">
            Casa rural de piedra en Navaluenga, Ávila, en el corazón de la Sierra de Gredos.
          </p>
        </div>

        <div className="flex flex-col gap-2 font-sans text-sm text-blanco-roto/80">
          <span className="font-display text-base font-semibold text-blanco-roto">
            Navegación
          </span>
          <Link href="/" className="hover:text-ocre-atardecer">Inicio</Link>
          <Link href="/habitaciones" className="hover:text-ocre-atardecer">Habitaciones</Link>
          <Link href="/entorno" className="hover:text-ocre-atardecer">Entorno y actividades</Link>
          <Link href="/reserva" className="hover:text-ocre-atardecer">Reserva y contacto</Link>
        </div>

        <div className="flex flex-col gap-2 font-sans text-sm text-blanco-roto/80">
          <span className="font-display text-base font-semibold text-blanco-roto">
            Ubicación
          </span>
          <p>Navaluenga, Ávila</p>
          <p>Sierra de Gredos, Castilla y León</p>
          <p>A 45 minutos del casco histórico de Ávila</p>
        </div>
      </div>

      <div className="border-t border-blanco-roto/10 px-4 py-4 text-center font-sans text-xs text-blanco-roto/60 sm:px-6">
        © {new Date().getFullYear()} El Rincón de Gredos. Todos los derechos reservados.
      </div>
    </footer>
  );
}
