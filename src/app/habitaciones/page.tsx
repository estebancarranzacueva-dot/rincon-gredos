import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Habitaciones y alojamiento | El Rincón de Gredos",
  description:
    "Dos habitaciones dobles, salón-cocina y baño completo en una casa de piedra reformada, con aerotermia, fibra de 600 Mbps y equipamiento completo.",
};

const DISTRIBUCION = [
  { label: "Capacidad", value: "4 personas" },
  { label: "Habitaciones", value: "2 dobles" },
  { label: "Baño", value: "1 completo, ducha efecto lluvia" },
  { label: "Estancia", value: "Salón-comedor con cocina integrada" },
];

const EQUIPAMIENTO = [
  {
    title: "Cocina completa",
    text: "Electrodomésticos de bajo consumo: inducción, horno, microondas, lavavajillas, cafetera de cápsulas y también italiana.",
  },
  {
    title: "Detalles de cortesía",
    text: "Aceite de oliva virgen extra, sal, azúcar, infusiones y un set inicial de cápsulas de café, para llegar y no preocuparte de nada.",
  },
  {
    title: "Conectividad",
    text: "Fibra óptica simétrica de 600 Mbps, ideal para teletrabajo y videollamadas sin cortes.",
  },
  {
    title: "Entretenimiento",
    text: "Smart TV de 50\" con acceso directo a Netflix, Prime Video y YouTube con tus propias cuentas.",
  },
  {
    title: "Textiles",
    text: "Ropa de cama nórdica de algodón, mantas polares adicionales y toallas de alto gramaje para cada huésped.",
  },
  {
    title: "Aparcamiento",
    text: "Aparcamiento público gratuito y muy seguro a menos de 50 metros de la entrada.",
  },
];

export default function HabitacionesPage() {
  return (
    <div className="flex flex-col">
      <section className="relative flex h-[45svh] min-h-[320px] w-full items-end overflow-hidden">
        <Image
          src="/images/hotel.png"
          alt="Fachada de piedra de El Rincón de Gredos, rodeada de lavanda y flores silvestres"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-azul-sierra/85 via-azul-sierra/20 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
          <p className="font-accent text-xl text-ocre-atardecer">El alojamiento</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-blanco-roto sm:text-4xl md:text-5xl">
            Habitaciones y espacios
          </h1>
        </div>
      </section>

      {/* Distribución */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="mx-auto max-w-2xl text-center font-sans text-base leading-relaxed text-grafito/80 sm:text-lg">
          Una casa de piedra reformada con aislamiento térmico integral, pensada para hasta
          4 personas: un refugio cálido en invierno y fresco en pleno verano, sin apenas
          impacto ambiental.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {DISTRIBUCION.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-piedra-granito/30 bg-blanco-roto p-5 text-center"
            >
              <p className="font-display text-lg font-semibold text-azul-sierra sm:text-xl">
                {item.value}
              </p>
              <p className="mt-1 font-sans text-xs uppercase tracking-wide text-grafito/60">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Habitación 1 */}
      <section className="bg-blanco-roto">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center md:gap-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/habitacion_01.png"
              alt="Habitación doble con cama de matrimonio y balcón con vistas a los picos de Gredos"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
              Habitación principal
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-grafito/80">
              Cama de matrimonio Queen size (160x200 cm) con vistas directas a los picos
              graníticos de la sierra desde su propio balcón. Suelos de barro cocido,
              mobiliario en madera maciza y la luz de la sierra entrando cada mañana.
            </p>
          </div>
        </div>
      </section>

      {/* Habitación 2 */}
      <section>
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:items-center md:gap-12">
          <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl md:order-1">
            <Image
              src="/images/habitacion_03.png"
              alt="Segunda habitación con dos camas individuales, muro de piedra vista y vigas de madera"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
              Segunda habitación
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-grafito/80">
              Dos camas individuales (90x200 cm), perfectas para niños, amigos o familia.
              Muro de piedra original, vigas de madera vista y armario de estilo rústico:
              el mismo carácter serrano en cada rincón de la casa.
            </p>
          </div>
        </div>
      </section>

      {/* Confort y clima */}
      <section className="bg-verde-pinar/5">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
            Confort real, todo el año
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-grafito/80">
            Sistema de aerotermia de alta eficiencia con suelo radiante en invierno y
            refrigeración en verano, controlado por termostatos inteligentes en cada estancia.
            La casa mantiene su temperatura sin ruido, sin corrientes y sin complicaciones.
          </p>
        </div>
      </section>

      {/* Equipamiento */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-center font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
          Todo lo que vas a necesitar
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EQUIPAMIENTO.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-2 rounded-2xl border border-piedra-granito/30 bg-blanco-roto p-6"
            >
              <span className="h-1.5 w-10 rounded-full bg-terracota-teja" />
              <h3 className="font-display text-lg font-semibold text-azul-sierra">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-grafito/80">{item.text}</p>
            </div>
          ))}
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
