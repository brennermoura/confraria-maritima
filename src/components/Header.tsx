
import { useState } from 'react'
import { Link } from 'react-router-dom'
// @ts-ignore
import { HashLink } from 'react-router-hash-link'
import { Dialog, DialogPanel } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface NavItem {
  name: string;
  href: string;
  external: boolean;
  isHash?: boolean;
}

const navigation: NavItem[] = [
  { name: 'Home', href: '/', external: false },
  { name: 'Travessia', href: '/sobre#travessia', external: false, isHash: true },
  { name: 'Cartas Nauticas', href: '/sobre#cartas-nauticas', external: false, isHash: true },
  { name: 'Portos de Atuação', href: '/sobre#portos-de-atuacao', external: false, isHash: true },
  { name: 'Farol', href: '/sobre#farol', external: false, isHash: true },
  { name: 'Boletins de Segurança', href: '/', external: false, isHash: true },
  { name: 'Contatos', href: '/#contatos', external: false, isHash: true },
  { name: 'E-commerce', href: 'https://confrariamaritima.com.br/loja', external: true },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Agora renderizamos apenas o estilo de lista do menu lateral
  const renderNavItem = (item: NavItem) => {
    const className = "-mx-3 block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-gray-50";

    const handleClick = () => {
      setMobileMenuOpen(false);
    };

    if (item.external) {
      return (
        <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
          {item.name}
        </a>
      );
    }

    if (item.isHash) {
      return (
        <HashLink key={item.name} smooth to={item.href} className={className} onClick={handleClick}>
          {item.name}
        </HashLink>
      );
    }

    return (
      <Link key={item.name} to={item.href} className={className} onClick={handleClick}>
        {item.name}
      </Link>
    );
  };

return (
    <header className="sticky top-0 z-50 bg-blue-900 shadow-lg transition-all">
      <nav aria-label="Global" className="flex items-center justify-between py-3 max-w-6xl mx-auto px-6">
        
        {/* Logo */}
        <div className="flex flex-1">
          <Link to="/" className="-m-1.5 p-1.5 transition-transform hover:scale-105">
            <img alt="Confraria Marítima" src="/logo-w.webp" className="h-16 w-auto" />
          </Link>
        </div>

        {/* Menu Button Customizado */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="group flex items-center gap-x-3 rounded-full bg-blue-700/50 px-4 py-2 text-white transition-all hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className="text-xs font-bold uppercase tracking-widest transition-colors group-hover:text-blue-200">
              Navegue Aqui
            </span>
            <div className="flex flex-col gap-1">
              {/* Ícone customizado estilo "moderno" feito com spans para controle total */}
              <span className="h-0.5 w-6 rounded-full bg-white transition-all group-hover:bg-blue-200"></span>
              <span className="h-0.5 w-4 rounded-full bg-white transition-all group-hover:w-6 group-hover:bg-blue-200"></span>
              <span className="h-0.5 w-6 rounded-full bg-white transition-all group-hover:bg-blue-200"></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Menu Lateral (Drawer) */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50 bg-blue-950/60 backdrop-blur-sm" aria-hidden="true" />
        
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-6">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <img alt="Confraria Marítima" src="/logo.svg" className="h-10 w-auto" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all"
            >
              <span className="sr-only">Fechar menu</span>
              <XMarkIcon aria-hidden="true" className="h-8 w-8" />
            </button>
          </div>

          <div className="mt-8 flow-root">
            <div className="space-y-4">
              {navigation.map((item) => renderNavItem(item))}
              
              <div className="mt-8 border-t border-gray-100 pt-8">
                <Link
                  to="https://confrariamaritima.com.br/loja/wp-admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-xl bg-blue-900 px-3 py-3 text-base font-bold text-white shadow-md hover:bg-blue-800 transition-all active:scale-95"
                >
                  Área administrativa
                </Link>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}