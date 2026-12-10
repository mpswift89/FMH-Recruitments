import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: `Términos de Servicio | ${SITE.name} (${SITE.tagline})`,
  description: `Términos y condiciones de uso de los servicios de intermediación de ${SITE.name}.`
}

export default function TerminosPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline">
          <ArrowLeft className="size-4" />
          Volver al inicio
        </Link>

        <h1 className="mt-6 font-serif text-3xl font-semibold text-forest sm:text-4xl">Términos de Servicio</h1>
        <p className="mt-2 text-sm text-muted">
          Última actualización: diciembre 2026 · {SITE.name} ({SITE.tagline})
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/90">
          <section>
            <h2 className="text-base font-semibold text-forest">1. Naturaleza del servicio</h2>
            <p className="mt-2">
              {SITE.name} ({SITE.tagline}) actúa como agencia de reclutamiento, evaluación y colocación de personal
              doméstico y de conserjería en la República Dominicana. La relación laboral se establece directamente entre
              la familia o empresa contratante y la persona seleccionada.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-forest">2. Verificación y entrevistas</h2>
            <p className="mt-2">
              Realizamos filtros previos de experiencia y validación de referencias laborales. La decisión final de
              contratación corresponde siempre a la familia o empresa cliente luego de entrevistar a las candidatas
              presentadas.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-forest">3. Contacto</h2>
            <p className="mt-2">
              Para consultas sobre nuestros servicios o condiciones comerciales, comunícate a{' '}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-forest underline">
                {SITE.email}
              </a>{' '}
              o vía WhatsApp al <strong>{SITE.phoneDisplay}</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
