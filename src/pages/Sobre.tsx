// import {
//   ChartBarIcon,
//   ShieldCheckIcon,
//   ArrowTrendingUpIcon,
//   Cog6ToothIcon,
// } from '@heroicons/react/24/outline'

// const features = [
//   {
//     name: 'Avaliação de Sistemas de Segurança',
//     description:
//       'Suporte a terminais aquaviários e empresas de navegação na avaliação e no aprimoramento de seus Sistemas de Gestão de Segurança (SMS).',
//     icon: ShieldCheckIcon,
//   },
//   {
//     name: 'Metodologia Baseada em KPIs',
//     description:
//       'Utilização de indicadores-chave de desempenho para definição de padrões mínimos e acompanhamento objetivo da performance.',
//     icon: ChartBarIcon,
//   },
//   {
//     name: 'Gestão de Maturidade e Melhoria Contínua',
//     description:
//       'Identificação de níveis crescentes de maturidade e orientação de processos estruturados de melhoria contínua.',
//     icon: ArrowTrendingUpIcon,
//   },
//   {
//     name: 'Redução de Riscos e Otimização Operacional',
//     description:
//       'Contribuição direta para a redução de incidentes, paralisações não planejadas, custos operacionais e de seguros.',
//     icon: Cog6ToothIcon,
//   },
// ]

// export default function Sobre() {
//   return (
//     <>
//       {/* HERO */}
//       <section className="relative isolate flex items-center overflow-hidden px-6 py-20 shadow-lg lg:px-8">
//         <div
//           className="absolute inset-0 -z-20 bg-cover bg-top"
//           style={{
//             backgroundImage: "url('capa-sobre.webp')",
//           }}
//         />

//         <div className="absolute inset-0 -z-10 bg-blue-800/50" />

//         <div className="relative z-10 mx-auto max-w-6xl text-center">
//           <h1 className="text-6xl font-semibold tracking-tight text-white">
//             Nossa Travessia
//           </h1>
//         </div>
//       </section>

//       {/* CONTEÚDO */}
//       <div className="overflow-hidden bg-gray-50 py-24 sm:py-32">
//         <div className="mx-auto max-w-6xl px-6">
//           <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">

//             {/* TEXTO */}
//             <div>
//               <h2 className="text-base font-semibold text-blue-800">
//                 Quem somos
//               </h2>

//               <p className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
//                 Confraria Marítima
//               </p>

//               <p className="mt-6 text-base/6 text-gray-600">
//                 Criada em 2021, a Confraria Marítima tem como propósito
//                 auxiliar e suportar terminais aquaviários e empresas de
//                 navegação na avaliação e no aprimoramento de seus Sistemas de
//                 Gestão de Segurança (SMS).
//               </p>

//               <p className="mt-6 text-base/6 text-gray-600">
//                 Nossa metodologia é baseada em indicadores-chave de desempenho
//                 (KPIs), que permitem estabelecer padrões mínimos, identificar
//                 níveis crescentes de maturidade e orientar processos
//                 estruturados de melhoria contínua.
//               </p>

//               <p className="mt-6 text-base/6 text-gray-600">
//                 Essa abordagem contribui diretamente para a redução de
//                 incidentes, a diminuição de paralisações não planejadas, o
//                 fortalecimento da reputação institucional e a otimização de
//                 custos operacionais e de seguros, além de promover um
//                 desempenho superior em segurança e proteção ambiental.
//               </p>
//             </div>

//             {/* METODOLOGIA EM CARDS */}
//             <div>
//               <h2 className="text-base font-semibold text-blue-800">
//                 Metodologia que usamos
//               </h2>

//               <div className="mt-6 grid grid-cols-1 gap-4">
//                 {features.map((feature) => (
//                   <div
//                     key={feature.name}
//                     className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
//                   >
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
//                       <feature.icon className="h-6 w-6" />
//                     </div>

//                     <div>
//                       <h3 className="text-sm font-semibold text-gray-900">
//                         {feature.name}
//                       </h3>
//                       <p className="mt-1 text-sm text-gray-600">
//                         {feature.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

import Form from '../components/Form'

import {
  ChartBarIcon,
  ShieldCheckIcon,
  ArrowTrendingUpIcon,
  Cog6ToothIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  MapPinIcon, // Para Portos/Localização
  GlobeAltIcon, // Para Meio Ambiente/Global
  UserGroupIcon, // Para Foco no Cliente
  LightBulbIcon, // Para Farol/Insights
  ScaleIcon, // Para Conformidade/Normas
  PresentationChartLineIcon, // Para Evidências/Dados
  BuildingOfficeIcon, // Para Empresas/Terminais
} from '@heroicons/react/24/outline'

const travessia = [
  {
    name: 'Avaliação de Sistemas de Segurança',
    description:
      'Suporte a terminais aquaviários e empresas de navegação na avaliação e no aprimoramento de seus Sistemas de Gestão de Segurança (SMS).',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Metodologia Baseada em KPIs',
    description:
      'Utilização de indicadores-chave de desempenho para definição de padrões mínimos e acompanhamento objetivo da performance.',
    icon: ChartBarIcon,
  },
  {
    name: 'Gestão de Maturidade e Melhoria Contínua',
    description:
      'Identificação de níveis crescentes de maturidade e orientação de processos estruturados de melhoria contínua.',
    icon: ArrowTrendingUpIcon,
  },
  {
    name: 'Redução de Riscos e Otimização Operacional',
    description:
      'Contribuição direta para a redução de incidentes, paralisações não planejadas, custos operacionais e de seguros.',
    icon: Cog6ToothIcon,
  },
]

const cartas = [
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

const portos = [
  {
    name: 'Terminais e Navegação',
    description:
      'Atuação focada em ambientes regulados e alta complexidade operacional.',
    icon: BuildingOfficeIcon,
  },
  {
    name: 'Presença Setorial',
    description:
      'Suporte especializado para diversos segmentos do setor marítimo nacional.',
    icon: MapPinIcon,
  },
  {
    name: 'Gestão de Riscos',
    description:
      'Soluções adaptadas ao porte e nível de maturidade de cada organização.',
    icon: ShieldCheckIcon, // Se este já estiver muito usado, tente o 'LockClosedIcon'
  },
  {
    name: 'Conformidade Ambiental',
    description:
      'Elevação de padrões para garantir operações sustentáveis e seguras.',
    icon: GlobeAltIcon,
  },
]

const farol = [
  {
    name: 'Cultura Centrada no Cliente',
    description:
      'Entendimento profundo dos desafios para gerar soluções personalizadas.',
    icon: UserGroupIcon,
  },
  {
    name: 'Inteligência de Dados',
    description:
      'Análises técnicas que transformam evidências em decisões seguras.',
    icon: PresentationChartLineIcon,
  },
  {
    name: 'Visão Estratégica',
    description:
      'Direcionamento claro alinhado às melhores práticas globais do setor.',
    icon: LightBulbIcon,
  },
  {
    name: 'Rigor Normativo',
    description:
      'Garantia de aderência técnica e sustentabilidade nos processos.',
    icon: ScaleIcon,
  },
]

// export default function Sobre() {
//   return (
//     <main className="w-full">
//       <section className="relative isolate flex items-center overflow-hidden px-6 py-20 shadow-lg lg:px-8">
//         <div
//           className="absolute inset-0 -z-20 bg-cover bg-top"
//           style={{
//             backgroundImage: "url('capa-sobre.webp')",
//           }}
//         />

//         <div className="absolute inset-0 -z-10 bg-blue-800/50" />

//         <div className="relative z-10 mx-auto max-w-6xl text-center">
//           <h1 className="text-6xl font-semibold tracking-tight text-white">
//             Nossa Travessia
//           </h1>
//         </div>
//       </section>

//       {/* Nossa Travessia */}
//       <section className="bg-white py-24 sm:py-32">
//         <div className="mx-auto max-w-4xl px-6">
//           <h1 className="mb-8 text-4xl font-semibold">Nossa Travessia</h1>

//           <p className="mb-4">
//             Criada em 2021, a Confraria Marítima tem como propósito auxiliar e
//             suportar terminais aquaviários e empresas de navegação na avaliação
//             e no aprimoramento de seus Sistemas de Gestão de Segurança (SMS).
//           </p>

//           <p className="mb-4">
//             Nossa metodologia é baseada em indicadores-chave de desempenho
//             (KPIs), que permitem estabelecer padrões mínimos, identificar níveis
//             crescentes de maturidade e orientar processos estruturados de
//             melhoria contínua.
//           </p>

//           <p className="mb-4">
//             Essa abordagem contribui diretamente para a redução de incidentes, a
//             diminuição de paralisações não planejadas, o fortalecimento da
//             reputação institucional e a otimização de custos operacionais e de
//             seguros, além de promover um desempenho superior em segurança e
//             proteção ambiental.
//           </p>

//           {/* METODOLOGIA EM CARDS */}
//           <h2 className="mt-8 text-base font-semibold text-blue-800">
//             Metodologia que usamos
//           </h2>

//           <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
//             {travessia.map((items) => (
//               <div
//                 key={items.name}
//                 className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
//               >
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
//                   <items.icon className="h-6 w-6" />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-900">
//                     {items.name}
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-600">
//                     {items.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Cartas Náuticas */}
//       <section className="bg-blue-50 py-24 sm:py-32">
//         <div className="mx-auto max-w-4xl px-6">
//           <h2 className="mb-8 text-3xl font-semibold">Cartas Náuticas</h2>

//           <p className="mb-6">
//             A Confraria Marítima atua de forma especializada na criação,
//             implementação e gestão de sistemas de SSMA, oferecendo soluções
//             completas que abrangem:
//           </p>

//           <div className="my-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
//             {cartas.map((items) => (
//               <div
//                 key={items.name}
//                 className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
//               >
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
//                   <items.icon className="h-6 w-6" />
//                 </div>

//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-900">
//                     {items.name}
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-600">
//                     {items.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <p>
//             Cada solução é desenvolvida a partir da realidade operacional do
//             cliente, garantindo aplicabilidade prática, aderência normativa e
//             resultados sustentáveis.
//           </p>
//         </div>
//       </section>

//       {/* Portos de Atuação */}
//       <section className="bg-white py-24 sm:py-32">
//         <div className="mx-auto max-w-4xl px-6">
//           <h2 className="mb-8 text-3xl font-semibold">Portos de Atuação</h2>

//           <p className="mb-4">
//             Atuamos junto a terminais aquaviários, empresas de navegação e
//             organizações que operam em ambientes regulados, apoiando diferentes
//             segmentos do setor marítimo na elevação de seus padrões de
//             segurança, desempenho operacional e conformidade ambiental.
//           </p>

//           <p className="mb-10">
//             Nossa experiência permite compreender as particularidades de cada
//             operação, adaptando soluções aos riscos, ao porte e ao nível de
//             maturidade de cada cliente.
//           </p>

//           {/* CARDS PORTOS */}
//           <h2 className="my-8 text-base font-semibold text-blue-800">
//             Onde ancoramos
//           </h2>

//           <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//             {portos.map((item) => (
//               <div
//                 key={item.name}
//                 className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
//               >
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
//                   <item.icon className="h-6 w-6" />
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-900">
//                     {item.name}
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-600">
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Farol */}
//       <section className="bg-blue-50 py-24 sm:py-32">
//         <div className="mx-auto max-w-4xl px-6">
//           <h2 className="mb-8 text-3xl font-semibold">Farol</h2>

//           <h3 className="mb-2 text-xl font-medium">
//             Foco no Cliente & Tomada de Decisão Baseada em Evidências
//           </h3>
//           <p className="mb-6">
//             Priorizamos as necessidades e expectativas de nossos clientes,
//             buscando compreender de forma aprofundada seus desafios operacionais
//             para oferecer soluções personalizadas, eficazes e alinhadas aos seus
//             objetivos estratégicos.
//           </p>

//           <p className="mb-10">
//             Nossas decisões e recomendações são fundamentadas em dados, análises
//             técnicas e indicadores confiáveis, assegurando soluções
//             consistentes, sustentáveis e alinhadas às melhores práticas do
//             setor.
//           </p>

//                     <h2 className="my-8 text-base font-semibold text-blue-800">
//             Nossas coordenadas
//           </h2>

//           <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//             {farol.map((item) => (
//               <div
//                 key={item.name}
//                 className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
//               >
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
//                   <item.icon className="h-6 w-6" />
//                 </div>
//                 <div>
//                   <h3 className="text-sm font-semibold text-gray-900">
//                     {item.name}
//                   </h3>
//                   <p className="mt-1 text-sm text-gray-600">
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Ponto de Atracação */}
//       <section className="bg-white py-24 sm:py-32">
//         <div className="mx-auto max-w-4xl px-6">
//           <h2 className="mb-8 text-3xl font-semibold">Ponto de Atracação</h2>

//           <p className="mb-4">
//             Entre em contato com a Confraria Marítima para conversar sobre
//             desafios operacionais, conformidade regulatória e aprimoramento de
//             sistemas de Saúde, Segurança e Meio Ambiente (SSMA).
//           </p>

//           <p className="mb-10">
//             Estamos prontos para apoiar sua operação com soluções técnicas,
//             seguras e alinhadas às exigências do setor marítimo.
//           </p>
//         </div>
//       </section>

//       <Form />
//     </main>
//   )
// }

export default function Sobre() {
  return (
    <main className="w-full bg-white text-gray-900">
      {/* HERO - Layout limpo */}
      <section className="relative isolate flex items-center justify-center overflow-hidden px-6 py-30 shadow-lg lg:px-8">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-top"
          style={{ backgroundImage: "url('capa-sobre.webp')" }}
        />
        <div className="absolute inset-0 -z-10 bg-blue-900/60" />
        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Por dentro da Confraria
          </h1>

          <p className="mt-8 text-xl font-medium text-gray-300">
            Dos princípios que nos guiam à prática operacional: veja como
            operamos.
          </p>
        </div>
      </section>

      {/* Nossa Travessia - Conteúdo Original com Grid lateral */}
      <div id="travessia"></div>
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-2 text-base/7 font-semibold text-blue-800">
                Quem somos
              </h2>

              <h2 className="mb-8 text-4xl font-semibold text-gray-900">
                Nossa Travessia
              </h2>
              <div className="space-y-4 text-base/7 text-gray-600">
                <p>
                  Criada em 2021, a Confraria Marítima tem como propósito
                  auxiliar e suportar terminais aquaviários e empresas de
                  navegação na avaliação e no aprimoramento de seus Sistemas de
                  Gestão de Segurança (SMS).
                </p>
                <p>
                  Nossa metodologia é baseada em indicadores-chave de desempenho
                  (KPIs), que permitem estabelecer padrões mínimos, identificar
                  níveis crescentes de maturidade e orientar processos
                  estruturados de melhoria contínua.
                </p>
                <p>
                  Essa abordagem contribui diretamente para a redução de
                  incidentes, a diminuição de paralisações não planejadas, o
                  fortalecimento da reputação institucional e a otimização de
                  custos operacionais e de seguros, além de promover um
                  desempenho superior em segurança e proteção ambiental.
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-bold tracking-widest text-blue-800 uppercase">
                Metodologia que usamos
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {travessia.map((items) => (
                  <div
                    key={items.name}
                    className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                      <items.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">
                        {items.name}
                      </h4>
                      <p className="mt-1 text-sm text-gray-600">
                        {items.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cartas Náuticas - Conteúdo Original Centralizado */}
      <div id="cartas-nauticas"></div>
      <section className="bg-blue-50 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-3xl">
            <h2 className="mb-2 text-base/7 font-semibold text-blue-800">
              Nossos Serviços
            </h2>

            <h2 className="mb-8 text-3xl font-semibold text-gray-900">
              Cartas Náuticas
            </h2>
            <p className="text-base/7 text-gray-600">
              A Confraria Marítima atua de forma especializada na criação,
              implementação e gestão de sistemas de SSMA, oferecendo soluções
              completas que abrangem:
            </p>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {cartas.map((items) => (
              <div
                key={items.name}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800">
                  <items.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    {items.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {items.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="max-w-3xl text-base/7 text-gray-600">
            Cada solução é desenvolvida a partir da realidade operacional do
            cliente, garantindo aplicabilidade prática, aderência normativa e
            resultados sustentáveis.
          </p>
        </div>
      </section>

      {/* Portos de Atuação - Texto + Cards Laterais */}
      <div id="portos-de-atuacao"></div>
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-2 text-base/7 font-semibold text-blue-800">
              Clientes / Setores
            </h2>
            <h2 className="mb-8 text-3xl font-semibold text-gray-900">
              Portos de Atuação
            </h2>
            <div className="space-y-4 text-base/7 text-gray-600">
              <p>
                Atuamos junto a terminais aquaviários, empresas de navegação e
                organizações que operam em ambientes regulados, apoiando
                diferentes segmentos do setor marítimo na elevação de seus
                padrões de segurança, desempenho operacional e conformidade
                ambiental.
              </p>
              <p>
                Nossa experiência permite compreender as particularidades de
                cada operação, adaptando soluções aos riscos, ao porte e ao
                nível de maturidade de cada cliente.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {portos.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md"
              >
                <item.icon className="h-5 w-5 shrink-0 text-blue-800" />
                <span className="text-sm font-medium text-gray-900">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farol - Respeitando Títulos e Textos originais */}
      <div id="farol"></div>
      <section className="bg-blue-50 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-2 text-base/7 font-semibold text-blue-800">
            Princípios e valores
          </h2>
          <h2 className="mb-12 text-3xl font-semibold text-gray-900">
            Farol
          </h2>

          <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <h3 className="mb-4 text-xl font-bold text-blue-800">
                Foco no Cliente
              </h3>
              <p className="leading-relaxed text-gray-600">
                Priorizamos as necessidades e expectativas de nossos clientes,
                buscando compreender de forma aprofundada seus desafios
                operacionais para oferecer soluções personalizadas, eficazes e
                alinhadas aos seus objetivos estratégicos.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:shadow-md">
              <h3 className="mb-4 text-xl font-bold text-blue-800">
                Tomada de Decisão Baseada em Evidências
              </h3>
              <p className="leading-relaxed text-gray-600">
                Nossas decisões e recomendações são fundamentadas em dados,
                análises técnicas e indicadores confiáveis, assegurando soluções
                consistentes, sustentáveis e alinhadas às melhores práticas do
                setor.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {farol.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white/50 p-5 shadow-sm backdrop-blur-sm transition hover:shadow-md"
              >
                <item.icon className="h-6 w-6 text-blue-800" />
                <h4 className="text-xs font-bold tracking-wider text-gray-900 uppercase">
                  {item.name}
                </h4>
                <p className="text-xs text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ponto de Atracação - Conteúdo Original + Form */}
      {/* <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-8 text-3xl font-semibold text-gray-900">Ponto de Atracação</h2>
          <div className="text-base/7 text-gray-600">
            <p className="mb-4">
              Entre em contato com a Confraria Marítima para conversar sobre
              desafios operacionais, conformidade regulatória e aprimoramento de
              sistemas de Saúde, Segurança e Meio Ambiente (SSMA).
            </p>
            <p>
              Estamos prontos para apoiar sua operação com soluções técnicas,
              seguras e alinhadas às exigências do setor marítimo.
            </p>
          </div>
        </div>
      </section> */}
      <Form />
    </main>
  )
}
