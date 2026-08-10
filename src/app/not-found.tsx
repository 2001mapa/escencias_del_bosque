import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[70vh] px-[23px] text-center relative z-10">
      <h1 className="font-suisse-intl font-light text-[100px] leading-none text-eucalyptus mb-[23px]">404</h1>
      <h2 className="font-suisse-intl font-light text-[32px] text-ink-black mb-[23px]">Ruta no encontrada</h2>
      <p className="font-space-grotesk text-body text-graphite mb-[45px] max-w-[40ch]">
        El sendero que buscas se ha perdido en la espesura del bosque. Vuelve al inicio para encontrar tu camino.
      </p>
      <Link
        href="/"
        className="font-space-grotesk text-[12px] uppercase tracking-widest text-pure-canvas bg-eucalyptus rounded-buttons py-[11px] px-[23px] hover:bg-ink-black transition-colors"
      >
        Volver al Invernadero
      </Link>
    </div>
  );
}
