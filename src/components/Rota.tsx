import { useState } from 'react'
import RotaPrincipal from '../pages/RotaPrincipal'
import {
  ShieldCheckIcon,
  UsersIcon,
  DocumentCheckIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Segurança Operacional',
    description:
      'Redução de riscos e prevenção de incidentes por meio de práticas alinhadas às operações marítimas modernas.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Responsabilidade Socioambiental',
    description:
      'Atuação comprometida com sustentabilidade, proteção ambiental e impacto social positivo.',
    icon: UsersIcon,
  },
  {
    name: 'Conformidade Regulatória',
    description:
      'Suporte completo para atendimento às exigências legais nacionais e internacionais.',
    icon: DocumentCheckIcon,
  },
  {
    name: 'Melhores Práticas da Indústria',
    description:
      'Aplicação de padrões globais como OCIMF, IOGP, IPIECA, PIANC e BIMCO.',
    icon: Cog6ToothIcon,
  },
]

export default function Rota() {
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden bg-blue-50 py-16 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-y-12 lg:max-w-none lg:grid-cols-2 lg:gap-y-20">
          <div className="lg:pr-8">
            <div className="lg:max-w-lg">
              <h2 className="text-base font-semibold text-blue-800">
                Como atuamos
              </h2>
              {/* Mobile: text-4xl | Desktop: text-4xl (original) ou 5xl */}
              <p className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 lg:text-5xl">
                Rota principal
              </p>
              {/* Mobile: text-lg | Desktop: volta para text-sm (seu original) */}
              <p className="mt-6 text-lg text-gray-600 lg:text-sm">
                Confraria Marítima é especializada em Saúde, Segurança e Meio
                Ambiente (SSMA), atuando com consultoria técnica, treinamentos,
                auditorias, inspeções e melhoria contínua de processos nos
                setores marítimo e portuário.
              </p>
              
              <dl className="mt-8 mb-10 space-y-4 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline text-base font-bold text-gray-900 lg:text-sm lg:font-semibold">
                      <feature.icon
                        aria-hidden="true"
                        className="absolute top-1 left-1 size-5 text-orange-500"
                      />
                      {feature.name}
                    </dt>{' '}
                    {/* Mobile: text-base | Desktop: text-sm (seu original) */}
                    <dd className="inline text-base text-gray-600 lg:text-sm">{feature.description}</dd>
                  </div>
                ))}
              </dl>
              
              <button
                onClick={() => setOpen(true)}
                className="z-20 text-base font-bold text-gray-700 hover:text-blue-800 lg:text-sm lg:font-semibold"
              >
                Saiba mais →
              </button>
            </div>
          </div>

          <img
            alt="Product screenshot"
            src="about.webp"
            width={2432}
            height={1442}
            className="w-full rounded-xl shadow-xl ring-1 ring-gray-400/10 lg:w-[48rem] lg:max-w-none"
          />
        </div>
      </div>

      {/* Modal - Ajustado para não quebrar no mobile */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-7xl">
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-10 right-0 text-white text-2xl lg:bg-white lg:text-gray-600 lg:rounded-r-xl lg:w-12 lg:h-12 lg:flex lg:items-center lg:justify-center lg:-right-12 lg:top-4"
            >
              ✕
            </button>
            <div className="bg-white w-full max-h-[90vh] overflow-y-auto rounded-xl p-6 lg:p-12 shadow-xl">
              <RotaPrincipal />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}