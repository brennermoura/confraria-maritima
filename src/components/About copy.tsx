// import {
//   BriefcaseIcon,
//   AcademicCapIcon,
//   UsersIcon,
//   DocumentCheckIcon,
// } from '@heroicons/react/24/outline'

// const features = [
//   {
//     name: 'Consultoria Técnica',
//     description:
//       'Diagnóstico operacional, análise de riscos e desenvolvimento de planos de ação voltados à segurança, eficiência e conformidade regulatória.',
//     icon: BriefcaseIcon,
//   },
//   {
//     name: 'Treinamentos Especializados',
//     description:
//       'Capacitação presencial e online para profissionais do setor marítimo e portuário, com foco em SSMA e boas práticas operacionais.',
//     icon: AcademicCapIcon,
//   },
//   {
//     name: 'Desenvolvimento de Equipes',
//     description:
//       'Programas personalizados para fortalecimento de competências técnicas, operacionais e de liderança.',
//     icon: UsersIcon,
//   },
//   {
//     name: 'Assessoria e Conformidade',
//     description:
//       'Adequação normativa, auditorias, inspeções e suporte técnico regulatório.',
//     icon: DocumentCheckIcon,
//   },
// ]

// export default function About() {
//   return (
//     <div className="overflow-hidden bg-blue-50 py-24 sm:py-32">
//       <div className="mx-auto max-w-6xl">
//         <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-y-16 sm:gap-y-20 lg:max-w-none lg:grid-cols-2">
//           <div className="lg:pt-4 lg:pr-8">
//             <div className="lg:max-w-lg">
//               <h2 className="text-base/7 font-semibold text-blue-800">
//                 Quem somos
//               </h2>
//               <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
//                 Confraria Marítima
//               </p>
//               <p className="mt-6 text-sm text-gray-600">
//                 Confraria Marítima é especializada em Saúde, Segurança e Meio
//                 Ambiente (SSMA), atuando com consultoria técnica, treinamentos,
//                 auditorias, inspeções e melhoria contínua de processos nos
//                 setores marítimo e portuário.
//               </p>
//               <dl className="mt-7 mb-10 max-w-xl space-y-4 text-sm text-gray-600 lg:max-w-none">
//                 {features.map((feature) => (
//                   <div key={feature.name} className="relative pl-9">
//                     <dt className="inline font-semibold text-gray-900">
//                       <feature.icon
//                         aria-hidden="true"
//                         className="absolute top-1 left-1 size-5 text-orange-500"
//                       />
//                       {feature.name}
//                     </dt>{' '}
//                     <dd className="inline">{feature.description}</dd>
//                   </div>
//                 ))}
//               </dl>
//               <a
//                 href="/sobre"
//                 className="z-20 text-sm font-semibold text-gray-700 hover:text-blue-800 mt-16"
//               >
//                 Saiba mais →
//               </a>
//             </div>
//           </div>
//           <img
//             alt="Product screenshot"
//             src="about.webp"
//             width={2432}
//             height={1442}
//             className="w-3xl max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 sm:w-228 md:-ml-4 lg:ml-0"
//           />
//         </div>
//       </div>
//     </div>
//   )
// }


import { useState } from 'react'
import {
  BriefcaseIcon,
  AcademicCapIcon,
  UsersIcon,
  DocumentCheckIcon,
} from '@heroicons/react/24/outline'
import RotaPrincipal from '../pages/RotaPrincipal'

const features = [
  {
    name: 'Consultoria Técnica',
    description:
      'Diagnóstico operacional, análise de riscos e desenvolvimento de planos de ação voltados à segurança, eficiência e conformidade regulatória.',
    icon: BriefcaseIcon,
  },
  {
    name: 'Treinamentos Especializados',
    description:
      'Capacitação presencial e online para profissionais do setor marítimo e portuário, com foco em SSMA e boas práticas operacionais.',
    icon: AcademicCapIcon,
  },
  {
    name: 'Desenvolvimento de Equipes',
    description:
      'Programas personalizados para fortalecimento de competências técnicas, operacionais e de liderança.',
    icon: UsersIcon,
  },
  {
    name: 'Assessoria e Conformidade',
    description:
      'Adequação normativa, auditorias, inspeções e suporte técnico regulatório.',
    icon: DocumentCheckIcon,
  },
]

export default function About() {
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden bg-blue-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-y-16 sm:gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pt-4 lg:pr-8">
            <div className="lg:max-w-lg">
              <h2 className="text-base/7 font-semibold text-blue-800">
                Quem somos
              </h2>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
                Confraria Marítima
              </p>
              <p className="mt-6 text-sm text-gray-600">
                Confraria Marítima é especializada em Saúde, Segurança e Meio
                Ambiente (SSMA), atuando com consultoria técnica, treinamentos,
                auditorias, inspeções e melhoria contínua de processos nos
                setores marítimo e portuário.
              </p>
              <dl className="mt-7 mb-10 max-w-xl space-y-4 text-sm text-gray-600 lg:max-w-none">
                {features.map((feature) => (
                  <div key={feature.name} className="relative pl-9">
                    <dt className="inline font-semibold text-gray-900">
                      <feature.icon
                        aria-hidden="true"
                        className="absolute top-1 left-1 size-5 text-orange-500"
                      />
                      {feature.name}
                    </dt>{' '}
                    <dd className="inline">{feature.description}</dd>
                  </div>
                ))}
              </dl>
              <button
                onClick={() => setOpen(true)}
                className="z-20 text-sm font-semibold text-gray-700 hover:text-blue-800"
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
            className="w-3xl max-w-none rounded-xl shadow-xl ring-1 ring-gray-400/10 sm:w-228 md:-ml-4 lg:ml-0"
          />
        </div>
      </div>

{open && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    {/* backdrop */}
    <div
      className="absolute inset-0 bg-black/60"
      onClick={() => setOpen(false)}
    />

    <div className="relative">
      {/* orelhinha */}
      <button
        onClick={() => setOpen(false)}
        className="absolute -right-12 top-4 bg-white rounded-r-xl w-12 h-12 flex items-center justify-center shadow-xl text-gray-600 hover:text-red-600 hover:bg-red-50 transition"
      >
        ✕
      </button>

      {/* modal */}
      <div className="bg-white max-w-6xl w-full max-h-[90vh] overflow-y-auto rounded-xl p-8 shadow-xl">
        <RotaPrincipal />
      </div>
    </div>
  </div>
)}

    </div>
  )
}

