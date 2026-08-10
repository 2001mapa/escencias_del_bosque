"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import toast from "react-hot-toast";
import type { Producto, ProductoEnCarrito } from "../types";

interface CarritoContextType {
  carrito: ProductoEnCarrito[];
  agregarProducto: (producto: Producto) => void;
  eliminarProducto: (id: string) => void;
  actualizarCantidad: (id: string, cantidad: number) => void;
  vaciarCarrito: () => void;
  total: number;
  cantidadItems: number;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [carrito, setCarrito] = useState<ProductoEnCarrito[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("carrito-esencias");
    if (saved) {
      try {
        setCarrito(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing carrito", e);
      }
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("carrito-esencias", JSON.stringify(carrito));
    }
  }, [carrito, isMounted]);

  const agregarProducto = (producto: Producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
    toast.success(`${producto.nombre} añadido a tu archivo`, {
      style: {
        borderRadius: '15px',
        background: '#FAF9F6',
        color: '#1A1A1A',
        border: '1px solid #1A1A1A',
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: '12px',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      },
    });
    setIsOpen(true);
  };

  const eliminarProducto = (id: string) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  const actualizarCantidad = (id: string, cantidad: number) => {
    if (cantidad <= 0) {
      eliminarProducto(id);
      return;
    }
    setCarrito((prev) =>
      prev.map((item) => (item.id === id ? { ...item, cantidad } : item)),
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
    setIsOpen(false);
  };

  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0,
  );
  const cantidadItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarProducto,
        eliminarProducto,
        actualizarCantidad,
        vaciarCarrito,
        total,
        cantidadItems,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarritoContext() {
  const context = useContext(CarritoContext);
  if (!context)
    throw new Error("useCarritoContext debe usarse dentro de CarritoProvider");
  return context;
}
