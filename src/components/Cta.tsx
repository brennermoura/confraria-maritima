export default function Cta() {
  return (
    <div className="overflow-hidden bg-blue-50 py-16 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-y-12 lg:max-w-none lg:grid-cols-2 lg:gap-y-20">
          
          {/* Coluna 1: Imagem - Ajustada para não vazar no mobile */}
          <div className="flex items-center justify-center lg:justify-end">
            <img
              alt="Sobre a Confraria Marítima"
              src="cta.webp"
              className="w-full rounded-xl shadow-xl ring-1 ring-gray-400/10 lg:w-[48rem] lg:max-w-none lg:-ml-24"
            />
          </div>

          {/* Coluna 2: Texto */}
          <div className="lg:ml-auto lg:pt-4 lg:pl-16 text-center lg:text-left">
            <div className="lg:max-w-lg">
              <h2 className="text-base font-bold tracking-wider text-blue-800 uppercase">
                Seja membro
              </h2>

              {/* Mobile: text-4xl | Desktop: text-5xl */}
              <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl lg:font-semibold">
                Assuma o seu Lugar na Elite da Operação Naval!
              </p>

              {/* Mobile: text-lg | Desktop: text-base */}
              <p className="mt-6 text-lg leading-8 text-gray-600 lg:mt-4 lg:text-base lg:leading-relaxed">
                Faça parte da nossa rede de excelência e entre para o time que transforma desafios operacionais em resultados seguros e sustentáveis.
              </p>

              <div className="mt-10 flex items-center justify-center lg:justify-start">
                <a
                  href="/#contatos"
                  className="z-20 w-full rounded-full bg-orange-500 px-8 py-4 text-center text-base font-bold text-white transition-colors hover:bg-orange-600 sm:w-auto lg:px-5 lg:py-3 lg:text-sm"
                >
                  Comece aqui →
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}