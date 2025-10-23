import { Template, Script } from './types';

// Templates baseados no conteúdo dos PDFs
export const templates: Template[] = [
  // Templates Gratuitos
  {
    id: '1',
    title: 'Natal Gramado',
    description: 'Festas de fim de ano, chocolate e magia no sul',
    canvaLink: 'https://www.canva.com/design/DAG2N5iiD_g/qSqV4BXxZNT629GfErS42A/view?utm_content=DAG2N5iiD_g&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink&mode=preview',
    tags: ['festas', 'natal', 'sul', 'gramado'],
    category: 'cidade',
    duration: '30s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=600&fit=crop'
  },
  {
    id: '2',
    title: 'Maragogi - Promo 30s',
    description: 'Abertura aérea, mergulho e CTA "Reserve já"',
    canvaLink: 'https://www.canva.com/design/DAGhw_eHvbM/qxWP7WwLFPC7KF7NySVs4g/view?utm_content=DAGhw_eHvbM&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink&mode=preview',
    tags: ['praia', 'promo', '30s', 'nordeste'],
    category: 'praia',
    duration: '30s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=600&fit=crop'
  },
  {
    id: '3',
    title: 'Maragogi - Praia dos Carneiros',
    description: 'Praia paradisíaca com igrejas e coqueiros',
    canvaLink: 'https://www.canva.com/design/DAGgIc5rv80/gVw4XEdLKrZwSdcz1yXHug/view?utm_content=DAGgIc5rv80&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink&mode=preview',
    tags: ['praia', 'carneiros', 'alagoas', 'romance'],
    category: 'praia',
    duration: '60s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=600&fit=crop'
  },
  {
    id: '4',
    title: 'Destinos Europa',
    description: 'Roteiros completos pela Europa romântica',
    canvaLink: 'https://www.canva.com/design/DAGgIUG7euo/Js89o2jxqADTtUSWygOcXQ/view?utm_content=DAGgIUG7euo&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink&mode=preview',
    tags: ['europa', 'romance', 'cultura', 'viagem'],
    category: 'cidade',
    duration: '60s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=600&fit=crop'
  },
  {
    id: '5',
    title: 'Paris - Cidade Luz',
    description: 'Torre Eiffel, Louvre e cruzeiro no Sena',
    canvaLink: 'https://www.canva.com/design/DAGgIVn4s4Q/6CSoVcYM3EqimBownlS3Bw/view?utm_content=DAGgIVn4s4Q&utm_campaign=designshare&utm_medium=link&utm_source=publishsharelink&mode=preview',
    tags: ['paris', 'torre eiffel', 'romance', 'europa'],
    category: 'cidade',
    duration: '30s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop'
  },
  {
    id: '6',
    title: 'Fernando de Noronha - Paraíso',
    description: 'Golfinhos, praias cristalinas e pôr do sol',
    canvaLink: 'https://www.canva.com/design/example2',
    tags: ['praia', 'paraíso', '60s', 'nordeste'],
    category: 'praia',
    duration: '60s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&h=600&fit=crop'
  },
  {
    id: '7',
    title: 'Jericoacoara - Aventura',
    description: 'Kitesurf, dunas e lagoas azuis',
    canvaLink: 'https://www.canva.com/design/example3',
    tags: ['aventura', 'praia', '30s', 'ceará'],
    category: 'aventura',
    duration: '30s',
    isPremium: false,
    thumbnail: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=600&fit=crop'
  },
  
  // Templates Premium (aproximadamente 200 disponíveis)
  {
    id: '8',
    title: 'Maldivas - Luxo Absoluto',
    description: 'Bangalôs sobre a água e spa exclusivo',
    canvaLink: 'https://www.canva.com/design/example5',
    tags: ['luxo', 'praia', '30s', 'internacional'],
    category: 'luxo',
    duration: '30s',
    isPremium: true,
    thumbnail: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=600&fit=crop'
  },
  {
    id: '9',
    title: 'Machu Picchu - Aventura Épica',
    description: 'Trilha inca, nascer do sol e história milenar',
    canvaLink: 'https://www.canva.com/design/example6',
    tags: ['aventura', 'cultura', '60s', 'peru'],
    category: 'aventura',
    duration: '60s',
    isPremium: true,
    thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=600&fit=crop'
  },
  {
    id: '10',
    title: 'Dubai - Futuro e Tradição',
    description: 'Burj Khalifa, deserto e compras de luxo',
    canvaLink: 'https://www.canva.com/design/example7',
    tags: ['luxo', 'cidade', '30s', 'emirados'],
    category: 'luxo',
    duration: '30s',
    isPremium: true,
    thumbnail: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=400&h=600&fit=crop'
  },
  {
    id: '11',
    title: 'Santorini - Pôr do Sol Mágico',
    description: 'Casas brancas, mar azul e romance grego',
    canvaLink: 'https://www.canva.com/design/example8',
    tags: ['romance', 'praia', '60s', 'grécia'],
    category: 'cidade',
    duration: '60s',
    isPremium: true,
    thumbnail: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=600&fit=crop'
  }
];