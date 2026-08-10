export interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  precio: number;
  descripcion: string;
  imagen: string;
  stock?: number;
}

export interface ProductoEnCarrito extends Producto {
  cantidad: number;
}

export interface DatosCliente {
  nombre: string;
  direccion: string;
  telefono: string;
}