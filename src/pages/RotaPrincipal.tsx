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

export default function RotaPrincipal() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex items-center overflow-hidden px-6 py-20 shadow-lg lg:px-8">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-top"
          style={{ backgroundImage: "url('capa-sobre.webp')" }}
        />

        <div className="absolute inset-0 -z-10 bg-blue-800/50" />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <h1 className="text-6xl font-semibold tracking-tight text-white">
            Rota Principal
          </h1>
        </div>
      </section>

      {/* CONTEÚDO */}
      <div className="overflow-hidden bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">

            {/* TEXTO INSTITUCIONAL */}
            <div>
              <h2 className="text-base font-semibold text-blue-800">
                Como atuamos
              </h2>

              <p className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                Rota Principal
              </p>

              <p className="mt-6 text-base text-gray-600">
                A Confraria Marítima é uma empresa especializada em Saúde,
                Segurança e Meio Ambiente (SSMA), com atuação focada em
                consultoria, treinamentos, auditorias, inspeções e melhoria de
                processos.
              </p>

              <p className="mt-6 text-base text-gray-600">
                Apoiamos organizações do setor marítimo e portuário na
                construção de sistemas de gestão mais eficientes, seguros e
                alinhados às exigências regulatórias, combinando conhecimento
                técnico, visão prática e inovação.
              </p>

              <p className="mt-6 text-base text-gray-600">
                Nossa atuação é orientada pela segurança operacional,
                responsabilidade socioambiental e eficiência, contribuindo
                para a redução de riscos, o fortalecimento da conformidade
                legal e o aumento da competitividade em ambientes complexos e
                altamente regulados.
              </p>

              <p className="mt-6 text-base text-gray-600">
                Os padrões utilizados estão baseados nas melhores práticas da
                indústria de petróleo e gás (OCIMF, IOGP, IPIECA, PIANC, BIMCO
                etc.) e nas regulamentações nacionais e internacionais
                aplicáveis ao setor aquaviário.
              </p>
            </div>

            {/* DIFERENCIAIS EM CARDS */}
            <div>
              <h2 className="text-base font-semibold text-blue-800">
                O que nos diferencia
              </h2>

              <div className="mt-10 grid grid-cols-1 gap-6">
                {features.map((feature) => (
                  <div
                    key={feature.name}
                    className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                      <feature.icon className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        {feature.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
