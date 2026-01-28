import { Product, Category, Customer } from '../types';

// Imagens reais de suplementos
export const products: Product[] = [
    {
        id: '1',
        name: 'Whey Protein Concentrado',
        description: 'Whey Protein Concentrado 900g - Sabor Chocolate',
        price: 89.90,
        originalPrice: 109.90,
        discount: 18,
        image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
        category: 'proteinas',
        stock: 45,
        isOffer: true,
    },
    {
        id: '2',
        name: 'Creatina Monohidratada',
        description: 'Creatina Pura 300g - Alta Absorcao',
        price: 49.90,
        originalPrice: 69.90,
        discount: 29,
        image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop',
        category: 'performance',
        stock: 120,
        isOffer: true,
    },
    {
        id: '3',
        name: 'BCAA 2:1:1',
        description: 'BCAA em Po 300g - Recuperacao Muscular',
        price: 79.90,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
        category: 'aminoacidos',
        stock: 78,
    },
    {
        id: '4',
        name: 'Whey Protein Isolado',
        description: 'Whey Isolado Premium 900g - Zero Lactose',
        price: 159.90,
        originalPrice: 199.90,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1579722820903-4e67eb2f9fa8?w=400&h=400&fit=crop',
        category: 'proteinas',
        stock: 32,
        isOffer: true,
    },
    {
        id: '5',
        name: 'Glutamina Pura',
        description: 'L-Glutamina 300g - Imunidade e Recuperacao',
        price: 69.90,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
        category: 'aminoacidos',
        stock: 56,
    },
    {
        id: '6',
        name: 'Pre-Treino Extreme',
        description: 'Pre-Workout 300g - Energia e Foco',
        price: 89.90,
        originalPrice: 119.90,
        discount: 25,
        image: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?w=400&h=400&fit=crop',
        category: 'pre-treino',
        stock: 23,
        isOffer: true,
    },
    {
        id: '7',
        name: 'Vitamina D3 2000UI',
        description: 'Vitamina D3 60 capsulas - Saude Ossea',
        price: 29.90,
        image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop',
        category: 'vitaminas',
        stock: 200,
    },
    {
        id: '8',
        name: 'Omega 3 EPA/DHA',
        description: 'Omega 3 120 capsulas - Saude Cardiovascular',
        price: 59.90,
        image: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?w=400&h=400&fit=crop',
        category: 'vitaminas',
        stock: 85,
    },
];

export const categories: Category[] = [
    { id: 'todos', name: 'Todos' },
    { id: 'proteinas', name: 'Proteinas' },
    { id: 'aminoacidos', name: 'Aminoacidos' },
    { id: 'performance', name: 'Performance' },
    { id: 'pre-treino', name: 'Pre-Treino' },
    { id: 'vitaminas', name: 'Vitaminas' },
];

export const mockCustomer: Customer = {
    id: '1',
    name: 'Moyses Maciel Vieira Silva',
    email: 'moyses@email.com',
    initials: 'MS',
    addresses: [
        {
            id: '1',
            label: 'Casa',
            street: 'Rua das Flores, 123',
            city: 'Sao Paulo',
            state: 'SP',
            zip: '01234-567',
        },
    ],
};

export const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(price);
};
