import { useEffect, useState } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'

type Product = {
  id: number
  title: { rendered: string }
  excerpt: { rendered: string }
  link: string
  // Nova propriedade vinda do MU-Plugin
  flipbook_url?: string | null 
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string
    }>
  }
}

export default function Download() {
  // Tipagem explícita no useState para evitar erro de 'never[]'
  const [products, setProducts] = useState<Product[]>([])
  const [activeFlipbook, setActiveFlipbook] = useState<string | null>(null)

  useEffect(() => {
    fetch(
      'https://confrariamaritima.com.br/loja/wp-json/wp/v2/product?per_page=12&orderby=date&order=desc&_embed'
    )
      .then((res) => res.json())
      .then((data: Product[]) => {
        // Garante que os dados sejam um array antes de setar
        if (Array.isArray(data)) {
          setProducts(data)
        }
      })
      .catch((err) => console.error("Erro ao buscar produtos:", err))
  }, [])

  // CÁLCULO DINÂMICO DE COLUNAS (Lógica 3x3, 4x4, 5x5 automática) - MANTIDO
  const total = products.length
  // Divide por 2, arredonda para cima, mínimo de 1 e máximo de 5 colunas
  const dynamicCols = total > 0 ? Math.min(Math.ceil(total / 2), 5) : 4

  return (
    <section>
      <div className="mx-auto max-w-6xl py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:text-center">
          <h2 className="text-base font-semibold text-blue-800">Downloads</h2>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-gray-700 sm:text-5xl">
            Nosso acervo
          </p>
          <p className="mt-6 text-lg text-gray-600 lg:text-base">
            Explore nossa biblioteca técnica especializada: guias, manuais e
            conteúdos exclusivos desenvolvidos por especialistas para fortalecer
            a segurança e a eficiência das suas operações marítimas.
          </p>
        </div>

        {/* GRID COM VARIÁVEL CSS - MANTIDO */}
        <div 
          className="mt-16 grid gap-8 px-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(var(--cols),_minmax(0,_1fr))]"
          style={{ '--cols': dynamicCols } as React.CSSProperties}
        >
          {products.map((product) => {
            const featuredImage =
              product._embedded?.['wp:featuredmedia']?.[0]?.source_url

            return (
              <div
                key={product.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-400/10"
              >
                <img
                  src={featuredImage || '/covers/placeholder.jpg'}
                  alt={product.title.rendered}
                  className="h-48 w-full object-cover lg:h-auto"
                />

                <div className="flex flex-1 flex-col p-5">
                  <h3
                    className="text-lg font-semibold text-gray-700 lg:text-md"
                    dangerouslySetInnerHTML={{ __html: product.title.rendered }}
                  />

                  <div
                    className="mt-2 line-clamp-3 text-base text-gray-500 lg:text-sm"
                    dangerouslySetInnerHTML={{
                      __html: product.excerpt.rendered,
                    }}
                  />

                  <div className="mt-auto flex flex-col gap-3 pt-5">
                    {/* Botão agora dinâmico e só aparece se houver link cadastrado */}
                    {product.flipbook_url ? (
                      <button
                        onClick={() => setActiveFlipbook(product.flipbook_url!)}
                        className="block rounded-full bg-blue-800 px-4 py-3 text-center text-base font-semibold text-white hover:bg-blue-700 lg:py-2 lg:text-sm lg:text-blue-200"
                      >
                        Ver produto
                      </button>
                    ) : (
                      <button
                        disabled
                        className="block rounded-full bg-gray-300 px-4 py-3 text-center text-base font-semibold text-gray-500 cursor-not-allowed lg:py-2 lg:text-sm"
                      >
                        Indisponível
                      </button>
                    )}

                    <a
                      href={product.link}
                      className="flex-1 rounded-full px-4 py-3 text-center text-base font-semibold text-orange-500 ring-1 ring-orange-500 transition-colors hover:bg-orange-50 lg:py-2 lg:text-sm"
                    >
                      Download
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-15 flex items-center justify-center gap-x-6 px-6">
          <a
            href="https://confrariamaritima.com.br/loja"
            className="z-20 w-full rounded-full bg-orange-500 px-5 py-4 text-center font-bold text-white transition-colors hover:bg-orange-600 sm:w-auto sm:py-3"
          >
            Ver todos os e-books →
          </a>
        </div>
      </div>

      {/* MODAL - MANTIDO COM ESTILO ORIGINAL */}
      {activeFlipbook && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center sm:p-6">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveFlipbook(null)}
          />

          <div className="relative flex h-full w-full flex-col overflow-hidden bg-white shadow-2xl sm:h-[90vh] sm:max-w-7xl sm:rounded-2xl">
            <button
              onClick={() => setActiveFlipbook(null)}
              className="absolute top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white text-gray-600 shadow-md transition-all hover:text-red-600"
            >
              <XMarkIcon className="size-6" aria-hidden="true" />
            </button>

            <div className="flex-1 bg-white">
              <iframe
                src={activeFlipbook}
                className="h-full w-full border-0"
                allowFullScreen
                allow="clipboard-write"
              />
            </div>

            <div className="pointer-events-none absolute bottom-8 left-1/2 w-full -translate-x-1/2 px-6 text-center landscape:hidden">
              <span className="animate-pulse rounded-full bg-blue-900/90 px-4 py-2 text-xs font-bold text-white shadow-lg">
                Gire o celular para ler melhor ↻
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}