import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entorno y actividades | El Rincón de Gredos",
  description:
    "Rutas de senderismo, pozas naturales y cielos Starlight en la Sierra de Gredos, a 45 minutos de Ávila.",
};

const ACTIVIDADES = [
  {
    title: "Rutas de senderismo",
    text: "A pocos minutos de las principales rutas del Parque Regional de la Sierra de Gredos, para todos los niveles.",
  },
  {
    title: "Pozas naturales",
    text: "Zonas de baño natural donde refrescarte en los meses de verano, rodeado de granito y pinares.",
  },
  {
    title: "Cielos Starlight",
    text: "Miradores estelares en zona certificada Starlight: noches despejadas ideales para observar las estrellas.",
  },
  {
    title: "Ávila a 45 minutos",
    text: "El casco histórico amurallado de Ávila, Patrimonio de la Humanidad, a un corto trayecto en coche.",
  },
];

export default function EntornoPage() {
  return (
    <div className="flex flex-col">
      <section className="relative flex h-[55svh] min-h-[380px] w-full items-end overflow-hidden">
        <Image
          src="/images/paisaje.png"
          alt="Cordillera granítica de la Sierra de Gredos al amanecer, con niebla en el valle"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-azul-sierra/85 via-azul-sierra/15 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
          <p className="font-accent text-xl text-ocre-atardecer">Naturaleza a tu puerta</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-blanco-roto sm:text-4xl md:text-5xl">
            Entorno y actividades
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
        <p className="font-sans text-base leading-relaxed text-grafito/80 sm:text-lg">
          El Rincón de Gredos está pensado para quienes aman la naturaleza, el turismo activo
          y la desconexión: familias, senderistas y también nómadas digitales que buscan
          trabajar unos días rodeados de montaña. Todo el Parque Regional de la Sierra de
          Gredos queda a tu alcance.
        </p>
      </section>

      <section className="bg-blanco-roto px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {ACTIVIDADES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-2xl border border-piedra-granito/30 bg-crema-piedra p-6"
            >
              <span className="h-1.5 w-10 rounded-full bg-verde-pinar" />
              <h3 className="font-display text-lg font-semibold text-azul-sierra">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-grafito/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center md:gap-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/entorno.png"
            alt="Camino de acceso a El Rincón de Gredos, con cartel de madera tallada entre romero y vistas a la sierra"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
            Tu guía local, siempre a mano
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-grafito/80">
            En el apartamento encontrarás un código QR que enlaza a una guía digital
            interactiva con recomendaciones gastronómicas, supermercados locales y rutas
            de montaña clasificadas por dificultad, para que no tengas que improvisar nada.
          </p>
          <p className="mt-4 font-sans text-base leading-relaxed text-grafito/80">
            Y si surge cualquier duda durante tu estancia, tienes un sistema de asistencia
            por mensajería para resolver incidencias o preguntas de forma inmediata.
          </p>
        </div>
      </section>

      <section className="px-4 pb-16 text-center sm:px-6 sm:pb-24">
        <Link
          href="/reserva"
          className="inline-block rounded-full bg-terracota-teja px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-blanco-roto transition-colors hover:bg-ocre-atardecer"
        >
          Consultar disponibilidad
        </Link>
      </section>
    </div>
  );
}
