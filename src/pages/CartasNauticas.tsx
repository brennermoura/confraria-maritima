import {
  BriefcaseIcon,
  AcademicCapIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Consultoria técnica especializada',
    description:
      'Diagnóstico e suporte estratégico para aprimorar sistemas de SSMA, com foco em segurança, eficiência operacional e conformidade regulatória.',
    icon: BriefcaseIcon,
  },
  {
    name: 'Treinamentos corporativos e operacionais',
    description:
      'Capacitação prática de equipes, presencial ou online, voltada à cultura de segurança e às melhores práticas do setor marítimo.',
    icon: AcademicCapIcon,
  },
  {
    name: 'Auditorias e inspeções de segurança',
    description:
      'Avaliação independente de processos e operações para identificação de riscos, não conformidades e oportunidades de melhoria.',
    icon: MagnifyingGlassIcon,
  },
  {
    name: 'Análise e melhoria contínua de processos',
    description:
      'Estruturação de ações para elevar o nível de maturidade dos sistemas de gestão e promover resultados sustentáveis.',
    icon: ArrowPathIcon,
  },
]

export default function CartasNauticas() {
  return (
    <>
      <div className="overflow-hidden py-24 sm:py-32">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid w-full grid-cols-1 gap-y-16">
            <div>
              <h2 className="text-base/7 text-center font-semibold text-blue-800">
                O que Fazemos
              </h2>

              <p className="mt-2 text-4xl  text-center font-semibold tracking-tight text-gray-900 sm:text-5xl">
                Cartas Náuticas
              </p>

              <p className="mt-6 text-base/6 text-gray-600  text-center">
                A Confraria Marítima atua de forma especializada na criação,
                implementação e gestão de sistemas de SSMA, oferecendo soluções
                completas e integradas, desenvolvidas para atender às
                necessidades reais das operações marítimas e industriais, que
                abrangem:
              </p>

              <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => (
                  <div
                    key={feature.name}
                    className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                      <feature.icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-4 text-lg font-semibold text-gray-900">
                      {feature.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
