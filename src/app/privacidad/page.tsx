import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE.name} (${SITE.tagline})`,
  description: `Política de privacidad y protección de datos personales conforme a la Ley 172-13 de la República Dominicana para ${SITE.name}.`
}

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline">
          <ArrowLeft className="size-4" />
          Volver al inicio
        </Link>

        <h1 className="mt-6 font-serif text-3xl font-semibold text-forest sm:text-4xl">Política de Privacidad</h1>
        <p className="mt-2 text-sm text-muted">
          Última actualización: diciembre 2026 · {SITE.name} ({SITE.tagline})
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/90">
          <section>
            <h2 className="text-base font-semibold text-forest">1. Responsable del tratamiento</h2>
            <p className="mt-2">
              <strong>{SITE.name} ({SITE.tagline})</strong>, con operaciones en {SITE.location}, es responsable del
              tratamiento confidencial de los datos personales suministrados por familias clientes y candidatas a través
              de nuestro sitio web ({SITE.domain}), correo electrónico ({SITE.email}) y línea oficial de WhatsApp (
              {SITE.phoneDisplay}), en cumplimiento con la <strong>Ley No. 172-13</strong> sobre Protección de Datos de
              Carácter Personal de la República Dominicana.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-forest">2. Datos que recopilamos</h2>
            <p className="mt-2">
              Recopilamos únicamente la información necesaria para evaluar y conectar oportunidades de empleo doméstico
              o conserjería: nombre completo, teléfono de contacto, sector de residencia, experiencia laboral,
              preferencias de horario, referencias laborales y, cuando la candidata lo autoriza expresamente, documentos
              de identificación o verificación.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-forest">3. Finalidad y uso de WhatsApp</h2>
            <p className="mt-2">
              Utilizamos WhatsApp Business para atender solicitudes de familias, recibir postulaciones (texto y notas de
              voz) y coordinar entrevistas. Los datos de las candidatas nunca se venden ni se ceden a terceros ajenos al
              proceso de selección.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-forest">4. Seguridad y resguardo</h2>
            <p className="mt-2">
              La información y los documentos se almacenan con cifrado AES-256 y acceso restringido exclusivamente al
              personal autorizado de {SITE.name}.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-forest">5. Derechos de acceso, rectificación y eliminación</h2>
            <p className="mt-2">
              Cualquier persona puede solicitar el acceso, corrección o eliminación definitiva de sus datos personales
              escribiendo a{' '}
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
