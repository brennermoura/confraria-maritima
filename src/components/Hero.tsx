// 'use client'

// export default function Hero() {
//   return (
//     <section className="relative isolate flex h-screen items-center overflow-hidden px-6 lg:px-8">
//       {/* Background image */}
//       <div
//         className="absolute inset-0 -z-20 bg-cover bg-top"
//         style={{
//           backgroundImage: "url('/hero-top-s.jpg')",
//         }}
//       />

//       {/* Overlay */}
//       <div className="absolute inset-0 -z-10 bg-blue-800/50" />

//       {/* Conteúdo */}
//       <div className="relative z-10 mx-auto max-w-6xl text-center">
//         <div className="mx-auto mb-12 max-w-sm rounded-full bg-blue-500/30 py-1 text-sm/6 text-gray-200 ring-1 ring-white/30 hover:ring-white/20">
//           <a href="#" className="font-semibold">
//             <span aria-hidden="true" className="absolute inset-0" /> Consultoria
//             & Treinamentos em SSMA
//             <span aria-hidden="true">&rarr;</span>
//           </a>
//         </div>
//         <h1 className="text-6xl font-semibold tracking-tight text-white">
//           Excelência Técnica em Saúde, Segurança e Meio Ambiente no Setor
//           Marítimo
//         </h1>
//         <div className="relative z-10 mx-auto max-w-5xl text-center">
//           <p className="mt-8 text-lg font-medium text-gray-300 sm:text-xl">
//             Apoiamos terminais aquaviários e empresas de
//             navegação na construção e no aprimoramento de sistemas de gestão
//             seguros, eficientes e alinhados às exigências regulatórias nacionais
//             e internacionais.
//           </p>
//         </div>

//         <div className="mt-14 flex items-center justify-center gap-x-6">
//           <a
//             href="#"
//             className="rounded-full bg-orange-500 px-7 py-3 font-semibold text-white hover:bg-orange-600"
//           >
//             Nossos serviços
//           </a>
//           <a href="#" className="text-sm font-semibold text-white">
//             Fale com o Especialista →
//           </a>
//         </div>
//       </div>
//     </section>
//   )
// }


// export default function Hero() {
//   return (
//     // Alterado de h-screen para h-[500px] ou min-h-[500px]
//     <section className="relative isolate flex  h-svh items-center low-hidden">
//       {/* Background image */}
//       <div
//         className="absolute inset-0 -z-20 bg-cover bg-center"
//         style={{
//           backgroundImage: "url('hero-top-s.jpg')",
//         }}
//       />

//       {/* Overlay */}
//       <div className="absolute inset-0 -z-10 bg-gray-100/60" />

//       {/* Conteúdo */}
//       <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
//         <h1 className="text-4xl font-semibold tracking-tight text-blue-900 uppercase lg:text-7xl">
//           Confraria Marítima
//         </h1>

//         {/* Divisor Ajustado */}
//         <div className="mx-auto my-7 flex items-center justify-center gap-0">
//           {/* Bolinha Esquerda */}
//           <div className="h-3 w-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>

//           {/* O Travessão (Linha) - Ajustado para largura fixa */}
//           <div className="h-1 w-100 bg-orange-500"></div>

//           {/* Bolinha Direita */}
//           <div className="h-3 w-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
//         </div>

//         <h2 className="text-xl font-semibold tracking-tight text-blue-900 uppercase lg:text-2xl">
//           SEGURANÇA E RESPONSABILIDADE QUE IMPULSIONAM O FUTURO
//         </h2>

//         <div className="mx-auto max-w-5xl text-center">
//           <p className="mt-8 text-xl font-medium text-gray-700">
//             Apoiamos terminais aquaviários e empresas de navegação na construção
//             e no aprimoramento de sistemas de gestão seguros, eficientes e
//             alinhados às exigências regulatórias nacionais e internacionais.
//           </p>
//         </div>

//         <div className="mt-10 flex items-center justify-center gap-x-6">
//           <a
//             href="#"
//             className="z-20 rounded-full bg-orange-500 px-5 py-3 font-bold text-white transition-colors hover:bg-orange-600"
//           >
//             Fale com o Especialista →
//           </a>
//         </div>
//       </div>
//     </section>
//   )
// }


export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden py-12">
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('hero-top-s.jpg')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 -z-10 bg-gray-100/60" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 text-center sm:px-6">
        {/* Aumentado: text-4xl no mobile */}
        <h1 className="text-4xl font-bold tracking-tight text-blue-900 uppercase sm:text-5xl lg:text-7xl">
          Confraria Marítima
        </h1>

        {/* Divisor com margem vertical maior no mobile */}
        <div className="mx-auto my-8 flex items-center justify-center gap-0">
          <div className="h-3 w-3 shrink-0 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>

          {/* Linha um pouco mais robusta no mobile */}
          <div className="h-[3px] w-28 bg-orange-500 sm:h-1 sm:w-64"></div>

          <div className="h-3 w-3 shrink-0 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
        </div>

        {/* Aumentado: text-xl no mobile */}
        <h2 className="px-1 text-xl font-bold tracking-tight text-blue-900 uppercase sm:text-2xl">
          SEGURANÇA E RESPONSABILIDADE QUE IMPULSIONAM O FUTURO
        </h2>

        <div className="mx-auto max-w-5xl text-center">
          {/* Aumentado: text-lg com mais peso no mobile */}
          <p className="mt-8 text-lg font-semibold text-gray-800 sm:text-xl sm:font-medium">
            Apoiamos terminais aquaviários e empresas de navegação na construção
            e no aprimoramento de sistemas de gestão seguros, eficientes e
            alinhados às exigências regulatórias nacionais e internacionais.
          </p>
        </div>

        <div className="mt-12 flex items-center justify-center">
          {/* Botão com padding maior para facilitar o clique no celular */}
          <a
            href="/#contatos"
            className="z-20 rounded-full bg-orange-500 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-orange-600 sm:px-5 sm:py-3"
          >
            Fale com o Especialista →
          </a>
        </div>
      </div>
    </section>
  )
}