import { useState } from 'react'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline'

export default function Form() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Tipagem corrigida para TypeScript
  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Enviando...");
    
    // Captura o formulário de forma segura para o TS
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Configurações do Web3Forms
    // Lembre-se de substituir pela sua chave real
    formData.append("access_key", "3d36bc6d-2054-4b9c-b47d-036136b53a73"); 
    formData.append("subject", "Novo contato via Site - Confraria Marítima");
    formData.append("from_name", "Site Confraria");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Mensagem enviada com sucesso!");
        form.reset(); 
      } else {
        setResult("Erro ao enviar. Tente novamente.");
      }
    } catch (error) {
      setResult("Erro de conexão.");
    } finally {
      setIsSubmitting(false);
      // Limpa o feedback após 5 segundos
      setTimeout(() => setResult(""), 5000);
    }
  };

  return (
    <>
      <div id="contatos"></div>
      <section className="bg-blue-900 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-base font-semibold text-blue-300">Contatos</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-200 lg:text-5xl lg:font-semibold">
              Fale com nossos especialistas
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200 lg:text-base">
              Entre em contato com a Confraria Marítima para conversar sobre
              desafios operacionais, conformidade regulatória e aprimoramento de
              sistemas de Saúde, Segurança e Meio Ambiente (SSMA).
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
            {/* FORMULÁRIO */}
            <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white p-8 shadow-2xl lg:p-10">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  name="empresa"
                  placeholder="Empresa solicitante"
                  required
                  className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base lg:text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-1 focus:ring-blue-400"
                />
                <input
                  name="responsavel"
                  placeholder="Nome do responsável"
                  required
                  className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base lg:text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-1 focus:ring-blue-400"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  name="email"
                  type="email"
                  placeholder="E-mail de contato"
                  required
                  className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base lg:text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-1 focus:ring-blue-400"
                />
                <input
                  name="telefone"
                  placeholder="Telefone ou WhatsApp"
                  required
                  className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-base lg:text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-1 focus:ring-blue-400"
                />
              </div>

              <textarea
                name="message"
                placeholder="Como podemos ajudar?"
                required
                className="h-32 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-4 text-base lg:text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-1 focus:ring-blue-400"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className={`mt-2 h-14 w-full rounded-xl font-bold text-white transition duration-300 active:scale-[0.98] ${
                  result.includes("sucesso") ? "bg-green-600" : "bg-blue-800 hover:bg-blue-700 shadow-lg"
                }`}
              >
                {result ? result : "Enviar mensagem"}
              </button>
            </form>

            {/* BLOCO INSTITUCIONAL */}
            <div className="flex h-full flex-col justify-center space-y-10">
              <div className="space-y-8 text-gray-200">
                {/* Telefone */}
                <div className="flex items-center gap-4">
                  <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-lg bg-blue-800/50">
                    <PhoneIcon className="h-7 w-7 text-blue-300" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Telefone</span>
                    <span className="text-xl font-medium lg:text-lg">+55 (85) 9809-6075</span>
                  </div>
                </div>

                {/* E-mail */}
                <div className="flex items-center gap-4">
                  <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-lg bg-blue-800/50">
                    <EnvelopeIcon className="h-7 w-7 text-blue-300" />
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">E-mail</span>
                    <span className="break-all text-xl font-medium lg:text-lg">confraria@confrariamaritima.com.br</span>
                  </div>
                </div>

                {/* Localização */}
                <div className="flex items-center gap-4">
                  <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-lg bg-blue-800/50">
                    <MapPinIcon className="h-7 w-7 text-blue-300" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Localização</span>
                    <span className="text-xl font-medium lg:text-lg">São Paulo - SP, Brasil</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MAPA */}
          <div className="mt-16 overflow-hidden rounded-3xl shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d467688.8949511674!2d-46.92493392419826!3d-23.68153145025752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce44818353e501%3A0x30197e41662d53e0!2zU8OjbyBQYXVsbywgU1A!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
              title="Mapa de São Paulo"
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  )
}