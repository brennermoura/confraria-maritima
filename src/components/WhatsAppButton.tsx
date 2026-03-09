import { FaWhatsapp } from 'react-icons/fa'; // Se não tiver react-icons, use uma img ou svg

export default function WhatsAppButton() {
  const phoneNumber = "558598096075"; // Substitua pelo número real (DDI + DDD + Número)
  const message = encodeURIComponent("Olá! Gostaria de saber mais sobre a Confraria Marítima.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-10 right-10 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] active:scale-95 group"
      aria-label="Contato via WhatsApp"
    >
      {/* Efeito de Pulso (opcional, mas fica foda) */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20"></span>
      
      {/* Ícone */}
      <FaWhatsapp className="w-9 h-9 z-10" />

      {/* Tooltip (Aparece no hover no desktop) */}
      <span className="absolute right-20 scale-0 transition-all rounded bg-blue-900 p-2 text-xs text-white group-hover:scale-100 whitespace-nowrap font-medium">
        Fale com o Especialista →
      </span>
    </a>
  );
}