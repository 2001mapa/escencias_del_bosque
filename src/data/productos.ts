import type { Producto } from '../types';

export const productos: Producto[] = [
  {
    id: '1',
    nombre: 'Tintura de Lavanda Silvestre',
    categoria: 'Remedios',
    precio: 45000,
    descripcion: 'Gotas de relajación pura. Extracto destilado al amanecer para calmar la mente y el espíritu.',
    imagen: '/lavanda.png',
  },
  {
    id: '2',
    nombre: 'Bálsamo de Romero',
    categoria: 'Remedios',
    precio: 32000,
    descripcion: 'Ungüento revitalizante. Estimula la circulación y alivia la tensión muscular con la fuerza del bosque.',
    imagen: '/romero.png',
  },
  {
    id: '3',
    nombre: 'Aceite de Eucalipto Puro',
    categoria: 'Esencias',
    precio: 38000,
    descripcion: 'Respiración profunda. Destilado puro que abre los sentidos y purifica el ambiente de tu hogar.',
    imagen: '/eucalipto.png',
  },
  {
    id: '4',
    nombre: 'Serum Clarificante de Tea Tree',
    categoria: 'Cuidado Facial',
    precio: 55000,
    descripcion: 'Claridad botánica. Fórmula ligera que equilibra y purifica la piel con cada gota.',
    imagen: '/tea-tree.png',
  }
];