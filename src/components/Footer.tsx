import Link from "next/link";
import { FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-mist mt-[120px] bg-transparent pb-[45px] pt-[75px]">
      <div className="max-w-[1200px] mx-auto px-[23px] sm:px-[30px] grid grid-cols-1 md:grid-cols-4 gap-[60px]">
        <div className="col-span-1 md:col-span-2 flex flex-col items-start gap-[23px]">
          <Link
            href="/"
            className="font-space-grotesk text-[14px] text-ink-black flex items-center gap-[8px]"
          >
            <span className="font-medium tracking-widest uppercase">esencias del bosque</span>
          </Link>
          <p className="font-suisse-regular text-body text-graphite max-w-[45ch]">
            Un invernadero al amanecer. Fórmulas botánicas creadas a ritmo lento para calmar la mente, el cuerpo y el espíritu.
          </p>
        </div>

        <div className="flex flex-col gap-[15px]">
          <Link href="/tienda" className="font-suisse-regular text-body text-graphite hover:text-ink-black transition-colors">
            Catálogo
          </Link>
          <Link href="/nosotros" className="font-suisse-regular text-body text-graphite hover:text-ink-black transition-colors">
            Filosofía
          </Link>
          <Link href="/contacto" className="font-suisse-regular text-body text-graphite hover:text-ink-black transition-colors">
            Contacto
          </Link>
        </div>

        <div className="flex flex-col gap-[15px] border-l border-mist pl-[23px]">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="font-suisse-regular text-body text-graphite hover:text-ink-black transition-colors flex items-center gap-[8px]">
            <FaInstagram className="text-[18px]" /> Instagram
          </a>
          <a href="mailto:hola@esenciasdelbosque.com" className="font-suisse-regular text-body text-graphite hover:text-ink-black transition-colors flex items-center gap-[8px]">
            <FaEnvelope className="text-[18px]" /> Email
          </a>
          <div className="font-suisse-regular text-body text-graphite mt-[23px]">
            © 2026 Oevra
          </div>
        </div>
      </div>
    </footer>
  );
}
