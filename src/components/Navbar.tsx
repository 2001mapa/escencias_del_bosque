"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiShoppingBag, HiHome, HiViewGrid, HiSparkles, HiOutlineShoppingBag } from "react-icons/hi";
import { useCarritoContext } from "../context/CarritoContext";

const LINKS = [
  { path: "/", label: "Inicio" },
  { path: "/tienda", label: "Catálogo" },
  { path: "/nosotros", label: "Filosofía" },
  { path: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { cantidadItems, setIsOpen } = useCarritoContext();

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-transparent pointer-events-none">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center md:justify-between h-[100px] pointer-events-auto">
          <Link
            href="/"
            className="font-space-grotesk text-[14px] text-ink-black flex items-center gap-2"
          >
            <span className="font-medium tracking-widest uppercase">esencias del bosque</span>
          </Link>
          <div className="hidden md:flex items-center gap-[45px]">
            {LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`font-space-grotesk text-[12px] uppercase tracking-widest transition-colors ${
                  pathname === link.path
                    ? "text-eucalyptus"
                    : "text-ink-black hover:text-graphite"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <Link
              href="/suscribirse"
              className="font-space-grotesk text-[12px] uppercase tracking-widest text-pure-canvas bg-eucalyptus rounded-[22.5px] py-[11px] px-[23px] hover:bg-ink-black transition-colors border border-transparent inline-block text-center"
            >
              Suscribirse
            </Link>

            <button
              onClick={() => setIsOpen(true)}
              className="relative text-ink-black hover:text-eucalyptus text-[18px] ml-2"
            >
              <HiShoppingBag />
              {cantidadItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-eucalyptus text-pure-canvas text-[10px] rounded-[22.5px] w-4 h-4 flex items-center justify-center">
                  {cantidadItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-pure-canvas/90 backdrop-blur-md border-t border-mist z-50 pb-safe">
        <div className="flex justify-around items-center h-[70px] px-2">
          <Link href="/" className={`flex flex-col items-center gap-1 ${pathname === "/" ? "text-eucalyptus" : "text-graphite"}`}>
            <HiHome className="text-[22px]" />
            <span className="font-space-grotesk text-[9px] uppercase tracking-widest">Inicio</span>
          </Link>
          <Link href="/tienda" className={`flex flex-col items-center gap-1 ${pathname === "/tienda" ? "text-eucalyptus" : "text-graphite"}`}>
            <HiViewGrid className="text-[22px]" />
            <span className="font-space-grotesk text-[9px] uppercase tracking-widest">Catálogo</span>
          </Link>

          <button 
            onClick={() => setIsOpen(true)} 
            className="flex flex-col items-center gap-1 text-graphite relative"
          >
            <div className="relative">
              <HiOutlineShoppingBag className="text-[22px]" />
              {cantidadItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-eucalyptus text-pure-canvas text-[9px] rounded-full w-4 h-4 flex items-center justify-center">
                  {cantidadItems}
                </span>
              )}
            </div>
            <span className="font-space-grotesk text-[9px] uppercase tracking-widest">Carrito</span>
          </button>
        </div>
      </div>
    </>
  );
}
