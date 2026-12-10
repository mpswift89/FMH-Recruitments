import Link from 'next/link'
import {
  Baby,
  Building2,
  CheckCircle2,
  ChefHat,
  Clock,
  HeartHandshake,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck
} from 'lucide-react'
import { SITE } from '@/lib/site'

const SERVICES = [
  {
    icon: Home,
    title: 'Domésticas y Todólogas',
    description:
      'Limpieza integral, lavado, planchado y organización diaria del hogar con personal responsable y evaluado.',
    tag: 'Con dormida · Sin dormida'
  },
  {
    icon: Baby,
    title: 'Niñeras con experiencia',
    description:
      'Cuidado dedicado de bebés y niños, apoyo en rutinas escolares y acompañamiento seguro para tu familia.',
    tag: 'Lun–Vie · Fines de semana'
  },
  {
    icon: ChefHat,
    title: 'Cocineras',
    description:
      'Preparación de menú diario, cocina dominicana, saludable e internacional con higiene y puntualidad.',
    tag: 'Tiempo completo · Fines de semana'
  },
  {
    icon: HeartHandshake,
    title: 'Cuidadoras de adultos mayores',
    description:
      'Asistencia cálida, acompañamiento y apoyo en las rutinas diarias para el bienestar de tus seres queridos.',
    tag: 'Atención personalizada'
  },
  {
    icon: Sparkles,
    title: 'Planchadoras y apoyo por días',
    description:
      'Personal puntual para jornadas específicas de planchado, limpieza profunda y mantenimiento del hogar.',
    tag: 'Por días · Gran Santo Domingo'
  },
  {
    icon: Building2,
    title: 'Conserjería comercial',
    description:
      'Personal con experiencia formal para limpieza y mantenimiento de oficinas, comercios y empresas en Santo Domingo.',
    tag: 'Empresas y comercios'
  }
] as const

const STEPS = [
  {
    num: '01',
    title: 'Cuéntanos qué necesitas',
    text: 'Escríbenos por WhatsApp indicando el puesto, horario deseado (con dormida, sin dormida o fin de semana) y tu sector.'
  },
  {
    num: '02',
    title: 'Filtro y verificación',
    text: 'Seleccionamos candidatas con experiencia comprobada en casas de familia y referencias laborales verificadas.'
  },
  {
    num: '03',
    title: 'Entrevista y colocación',
    text: 'Te presentamos perfiles acordes a tu hogar para que entrevistes con tranquilidad y elijas a la persona ideal.'
  }
] as const

const SCHEDULES = [
  'Con dormida (Lunes a viernes)',
  'Sin dormida / Con salida (Lun–Vie)',
  'Fines de semana (Niñeras y cocineras)',
  'Por días (Zonas de Gran Santo Domingo)'
] as const

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-forest/10 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-forest text-sm font-bold tracking-wider text-cream shadow-sm">
              FMH
            </div>
            <div>
              <span className="block text-[15px] font-bold tracking-tight text-forest">{SITE.name}</span>
              <span className="block text-[11px] font-medium tracking-[0.14em] text-gold uppercase">
                {SITE.tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
            <a href="#servicios" className="transition-colors hover:text-forest">
              Servicios
            </a>
            <a href="#como-funciona" className="transition-colors hover:text-forest">
              Cómo funciona
            </a>
            <a href="#candidatas" className="transition-colors hover:text-forest">
              Para candidatas
            </a>
            <a href="#contacto" className="transition-colors hover:text-forest">
              Contacto
            </a>
          </nav>

          <a
            href={SITE.whatsappClientUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-xs font-semibold text-cream shadow-sm transition hover:bg-emerald-accent sm:px-5 sm:text-sm"
          >
            <MessageCircle className="size-4" />
            <span>Solicitar personal</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-forest/10 bg-gradient-to-b from-sand/60 via-cream to-cream">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-forest shadow-xs">
                <ShieldCheck className="size-4 text-emerald-accent" />
                <span>Agencia de colocación en República Dominicana · Gran Santo Domingo</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-forest sm:text-5xl lg:text-6xl">
                Personal doméstico de confianza para la tranquilidad de tu hogar.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                En <strong className="font-semibold text-ink">{SITE.name} ({SITE.tagline})</strong> conectamos
                familias y empresas dominicanas con domésticas, niñeras, cocineras y conserjes cuidadosamente
                filtrados, priorizando experiencia comprobada y referencias verificadas.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE.whatsappClientUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream shadow-md transition hover:bg-emerald-accent"
                >
                  <MessageCircle className="size-4" />
                  Solicitar personal por WhatsApp
                </a>
                <a
                  href={SITE.whatsappCandidateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3.5 text-sm font-semibold text-forest transition hover:border-forest/40 hover:bg-sand/50"
                >
                  <UserCheck className="size-4" />
                  ¿Buscas empleo? Postúlate aquí
                </a>
              </div>

              <div className="mt-12 grid gap-4 border-t border-forest/10 pt-8 sm:grid-cols-3">
                {[
                  { title: 'Referencias verificadas', sub: 'Nuestro primer filtro en cada candidata' },
                  { title: 'Selección a tu medida', sub: 'Perfiles según horario, puesto y zona' },
                  { title: 'Atención directa', sub: 'Seguimiento cercano por WhatsApp' }
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-accent" />
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="text-xs text-muted">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="servicios" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Nuestros Servicios</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
              El perfil adecuado para cada necesidad
            </h2>
            <p className="mt-3 text-base text-muted">
              Trabajamos distintas modalidades de horario adaptadas al ritmo de tu familia o negocio en Santo Domingo.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const Icon = s.icon
              return (
                <article
                  key={s.title}
                  className="group flex flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest/25 hover:shadow-md"
                >
                  <div className="flex size-11 items-center justify-center rounded-xl bg-sand text-forest transition group-hover:bg-forest group-hover:text-cream">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-accent">
                    <Clock className="size-3.5" />
                    <span>{s.tag}</span>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-forest/10 bg-sand/70 p-6 sm:p-7">
            <p className="text-xs font-bold tracking-[0.14em] text-forest uppercase">Modalidades disponibles</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SCHEDULES.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-forest/15 bg-white px-4 py-1.5 text-xs font-medium text-ink sm:text-sm"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="como-funciona" className="border-y border-forest/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Proceso Claro</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
                Cómo encontramos tu ayuda ideal
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {STEPS.map((step) => (
                <div key={step.num} className="rounded-2xl border border-forest/10 bg-cream/70 p-7">
                  <span className="font-serif text-3xl font-semibold text-gold">{step.num}</span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Candidate CTA */}
        <section id="candidatas" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="overflow-hidden rounded-3xl bg-forest px-7 py-12 text-cream shadow-lg sm:px-12 sm:py-16">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">Bolsa de Empleo</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                  ¿Tienes experiencia en casa de familia y referencias?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/85 sm:text-base">
                  Escríbenos por WhatsApp (por texto o nota de voz) para registrar tu perfil. Buscamos candidatas
                  responsables para posiciones con dormida de lunes a viernes, niñeras y cocineras de fin de semana, y
                  personal en el Gran Santo Domingo.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <a
                  href={SITE.whatsappCandidateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-forest-deep shadow-md transition hover:brightness-105"
                >
                  <MessageCircle className="size-4" />
                  Postularme por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="border-t border-forest/10 bg-sand/50">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex items-start gap-3.5 rounded-2xl border border-forest/10 bg-white p-5">
                <Phone className="mt-0.5 size-5 shrink-0 text-emerald-accent" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">WhatsApp y Teléfono</p>
                  <a
                    href={SITE.whatsappClientUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-base font-semibold text-forest hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-forest/10 bg-white p-5">
                <Mail className="mt-0.5 size-5 shrink-0 text-emerald-accent" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">Correo Electrónico</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-1 block text-base font-semibold text-forest hover:underline"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-forest/10 bg-white p-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-emerald-accent" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-muted uppercase">Ubicación</p>
                  <p className="mt-1 text-base font-semibold text-ink">{SITE.location}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-forest/10 bg-forest-deep text-cream/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name} ({SITE.tagline}). Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacidad" className="transition hover:text-white">
              Política de Privacidad
            </Link>
            <Link href="/terminos" className="transition hover:text-white">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
