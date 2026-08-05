import Image from "next/image";
import type { Metadata } from "next";

const CONTACT_EMAIL = "estebancarranzacueva@gmail.com";

export const metadata: Metadata = {
  title: "Reserva y contacto | El Rincón de Gredos",
  description:
    "Consulta disponibilidad, conoce las normas de la casa y resuelve tus dudas sobre El Rincón de Gredos.",
};

const NORMAS = [
  { label: "Check-in", value: "A partir de las 15:00h, con llegada autónoma disponible 24h" },
  { label: "Check-out", value: "Hasta las 11:00h. Late check-out bajo petición y disponibilidad" },
  { label: "Acceso", value: "Cerradura inteligente con código PIN temporal único para tu estancia" },
  { label: "Mascotas", value: "Máximo 1 perro bien educado de hasta 15 kg, suplemento de 20€" },
  { label: "Fiestas y eventos", value: "No se permiten fiestas, eventos ni despedidas de soltero/a" },
  { label: "Descanso vecinal", value: "Máximo respeto entre las 22:00h y las 08:00h" },
];

const FAQ = [
  {
    q: "¿Cómo funciona el check-in?",
    a: "La llegada es 100% autónoma: recibirás un código PIN temporal, único para tu estancia, que se activa a partir de las 15:00h del día de entrada. No necesitas coincidir con nadie ni ajustarte a un horario de recepción.",
  },
  {
    q: "¿Se admiten mascotas?",
    a: "Sí, se admiten mascotas bien educadas, con un máximo de 1 perro de hasta 15 kg, y un suplemento único de 20€ por estancia en concepto de limpieza profunda.",
  },
  {
    q: "¿Hay conexión a internet para teletrabajar?",
    a: "Sí, contamos con fibra óptica de alta velocidad simétrica de 600 Mbps, ideal para videollamadas y teletrabajo sin cortes.",
  },
  {
    q: "¿Dónde puedo aparcar?",
    a: "Hay aparcamiento público, gratuito y muy seguro a menos de 50 metros de la entrada del alojamiento.",
  },
  {
    q: "¿A qué distancia está Ávila?",
    a: "El casco histórico de Ávila está a unos 45 minutos en coche desde el alojamiento.",
  },
  {
    q: "¿Puedo celebrar una fiesta o evento?",
    a: "No, está terminantemente prohibida la celebración de fiestas, eventos o despedidas de soltero/a en el alojamiento.",
  },
];

export default function ReservaPage() {
  return (
    <div className="flex flex-col">
      <section className="relative flex h-[38svh] min-h-[260px] w-full items-end overflow-hidden">
        <Image
          src="/images/habitacion_02.png"
          alt="Habitación con chimenea encendida y bañera de piedra en El Rincón de Gredos"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-azul-sierra/85 via-azul-sierra/20 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
          <p className="font-accent text-xl text-ocre-atardecer">Hablemos</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-blanco-roto sm:text-4xl md:text-5xl">
            Reserva y contacto
          </h1>
        </div>
      </section>

      {/* Contacto */}
      <section className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
          Cuéntanos tu escapada
        </h2>
        <p className="mt-3 font-sans text-base leading-relaxed text-grafito/80">
          Escríbenos con tus fechas y te contamos disponibilidad, precio y todo lo que
          necesites saber antes de reservar.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-8 inline-block rounded-full bg-terracota-teja px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-blanco-roto transition-colors hover:bg-ocre-atardecer"
        >
          {CONTACT_EMAIL}
        </a>
      </section>

      {/* Normas de la casa */}
      <section className="bg-blanco-roto px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
            Normas de la casa
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NORMAS.map((norma) => (
              <div
                key={norma.label}
                className="rounded-2xl border border-piedra-granito/30 bg-crema-piedra p-5"
              >
                <p className="font-display text-base font-semibold text-azul-sierra">
                  {norma.label}
                </p>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-grafito/80">
                  {norma.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="font-display text-2xl font-semibold text-azul-sierra sm:text-3xl">
          Preguntas frecuentes
        </h2>
        <div className="mt-8 flex flex-col gap-3">
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-piedra-granito/30 bg-blanco-roto p-5 open:bg-blanco-roto"
            >
              <summary className="cursor-pointer list-none font-display text-base font-semibold text-azul-sierra marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span className="shrink-0 text-terracota-teja transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 font-sans text-sm leading-relaxed text-grafito/80">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
