import Image from "next/image";
import Link from "next/link";
import RelevanceChatBubble from "@/components/RelevanceChatBubble";

const HIGHLIGHTS = [
  {
    title: "Piedra auténtica",
    text: "Una casa de piedra real, reformada con aislamiento térmico integral, sin renunciar a su carácter serrano.",
  },
  {
    title: "Sierra de Gredos",
    text: "Rutas de senderismo, pozas naturales y cielos Starlight a un paso de la puerta.",
  },
  {
    title: "Confort sin ruido",
    text: "Aerotermia, suelo radiante y fibra de 600 Mbps: todo lo bueno de la ciudad, en calma total.",
  },
  {
    title: "Llegada a tu ritmo",
    text: "Check-in autónomo con PIN propio, disponible las 24 horas, sin horarios que cuadrar.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex h-[85svh] min-h-[520px] w-full items-end overflow-hidden sm:h-[90vh]">
        <Image
          src="/images/paisaje.png"
          alt="Amanecer sobre los picos graníticos de la Sierra de Gredos, vistos desde el sendero de El Rincón de Gredos"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-azul-sierra/90 via-azul-sierra/30 to-azul-sierra/10" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 sm:pb-16">
          <p className="font-accent text-2xl text-ocre-atardecer sm:text-3xl">
            Bienvenido a tu rincón en la sierra
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl font-semibold leading-tight text-blanco-roto sm:text-5xl md:text-6xl">
            El Rincón de Gredos
          </h1>
          <p className="mt-4 max-w-xl font-sans text-base text-blanco-roto/90 sm:text-lg">
            Una casa de piedra en Navaluenga, Ávila, para desconectar de verdad en el corazón
            de la Sierra de Gredos.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/reserva"
              className="rounded-full bg-terracota-teja px-6 py-3 text-center font-sans text-sm font-semibold uppercase tracking-wide text-blanco-roto transition-colors hover:bg-ocre-atardecer"
            >
              Consultar disponibilidad
            </Link>
            <Link
              href="/habitaciones"
              className="rounded-full border border-blanco-roto/70 px-6 py-3 text-center font-sans text-sm font-semibold uppercase tracking-wide text-blanco-roto transition-colors hover:bg-blanco-roto/10"
            >
              Ver el alojamiento
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
          Tu casa en la sierra, sin nada de lo que preocuparte
        </h2>
        <p className="mt-4 font-sans text-base leading-relaxed text-grafito/90 sm:text-lg">
          El Rincón de Gredos es un apartamento de piedra pensado para familias pequeñas
          y amantes de la naturaleza que buscan una escapada rural de verdad: cómoda, tranquila
          y con todo lo necesario para no tener que pensar en nada más que descansar.
        </p>
      </section>

      {/* Highlights */}
      <section className="bg-blanco-roto px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-2xl border border-piedra-granito/30 bg-crema-piedra p-6"
            >
              <span className="h-1.5 w-10 rounded-full bg-ocre-atardecer" />
              <h3 className="font-display text-lg font-semibold text-azul-sierra">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-grafito/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teaser: Habitaciones */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center md:gap-12">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
          <Image
            src="/images/habitacion_02.png"
            alt="Habitación doble con chimenea y bañera de piedra en El Rincón de Gredos"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <span className="font-accent text-xl text-terracota-teja">Descansa de verdad</span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
            Dos habitaciones dobles, hechas para desconectar
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-grafito/80">
            Vigas de madera vista, muros de piedra original y ropa de cama de algodón nórdico.
            Un espacio para hasta 4 personas, con baño completo de ducha efecto lluvia y un
            salón-cocina diáfano donde compartir sobremesa.
          </p>
          <Link
            href="/habitaciones"
            className="mt-6 inline-block font-sans text-sm font-semibold uppercase tracking-wide text-terracota-teja hover:text-ocre-atardecer"
          >
            Ver las habitaciones →
          </Link>
        </div>
      </section>

      {/* Teaser: Entorno */}
      <section className="bg-verde-pinar/5">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center md:gap-12">
          <div className="order-2 md:order-1">
            <span className="font-accent text-xl text-verde-pinar">Naturaleza a tu puerta</span>
            <h2 className="mt-1 font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
              La Sierra de Gredos, lista para explorar
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-grafito/80">
              Rutas de senderismo para todos los niveles, pozas naturales para refrescarte en
              verano y cielos limpios en zona Starlight para las noches más despejadas. Y a solo
              45 minutos, el casco histórico de Ávila.
            </p>
            <Link
              href="/entorno"
              className="mt-6 inline-block font-sans text-sm font-semibold uppercase tracking-wide text-verde-pinar hover:text-ocre-atardecer"
            >
              Descubrir el entorno →
            </Link>
          </div>
          <div className="relative order-1 aspect-[4/3] w-full overflow-hidden rounded-2xl md:order-2">
            <Image
              src="/images/entorno.png"
              alt="Camino de entrada a El Rincón de Gredos con cartel de madera y vistas a la sierra"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-4 py-16 text-center sm:px-6 sm:py-24">
        <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
          ¿Te apetece desconectar en la sierra?
        </h2>
        <p className="mx-auto mt-3 max-w-lg font-sans text-base text-grafito/80">
          Escríbenos y te contamos disponibilidad, precios y todo lo que necesites saber
          para tu estancia.
        </p>
        <Link
          href="/reserva"
          className="mt-7 inline-block rounded-full bg-terracota-teja px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-blanco-roto transition-colors hover:bg-ocre-atardecer"
        >
          Contactar ahora
        </Link>
      </section>

      <RelevanceChatBubble />
    </div>
  );
}
