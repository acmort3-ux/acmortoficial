export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  color: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Remera Básica Corta',
    image: '/placeholder.png',
    description:
      'Remera de algodón premium con corte ajustado. Ideal para el día a día con un estilo urbano y minimalista.',
    shortDescription: 'Algodón premium, corte ajustado, estilo urbano.',
    price: 22000,
    category: 'Remeras',
    color: 'Negro',
  },
  {
    id: 2,
    name: 'Remera Básica Larga',
    image: '/placeholder.png',
    description:
      'Remera de corte largo con tela de alta calidad. Diseño minimalista con el logo ACMORT bordado en pecho.',
    shortDescription: 'Corte largo, logo bordado, tela premium.',
    price: 22000,
    category: 'Remeras',
    color: 'Blanco',
  },
  {
    id: 3,
    name: 'Campera Deportiva',
    image: '/placeholder.png',
    description:
      'Campera liviana con capucha removible. Tela técnica resistente al viento, perfecta para entrenamientos o salidas.',
    shortDescription: 'Tela técnica, capucha removible, resistente al viento.',
    price: 26000,
    category: 'Camperas',
    color: 'Negro',
  },
  {
    id: 4,
    name: 'Buzo Collegiate',
    image: '/placeholder.png',
    description:
      'Buzo con capucha estilo collegiate. Interior afelpado para mayor calidez. Logo ACMORT en frente.',
    shortDescription: 'Interior afelpado, estilo collegiate, logo frontal.',
    price: 28000,
    category: 'Buzos',
    color: 'Gris',
  },
  {
    id: 5,
    name: 'Remera Oversize',
    image: '/placeholder.png',
    description:
      'Remera oversize con diseño gráfico exclusivo. Tela gruesa de algodón. Edición limitada.',
    shortDescription: 'Diseño gráfico exclusivo, corte oversize, ed. limitada.',
    price: 24000,
    category: 'Remeras',
    color: 'Negro',
  },
  {
    id: 6,
    name: 'Hoodie Signature',
    image: '/placeholder.png',
    description:
      'Nuestro hoodie insignia. Tela pesada, canguro frontal, cordones dorados. El clásico de ACMORT.',
    shortDescription: 'Tela pesada, cordones dorados, canguro frontal.',
    price: 32000,
    category: 'Buzos',
    color: 'Negro',
  },
]

export default products
