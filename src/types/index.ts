// Tipos para produtos e carrinho
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    image: string;
    category: string;
    stock: number;
    isOffer?: boolean;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Category {
    id: string;
    name: string;
    icon?: string;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    initials: string;
    addresses: Address[];
}

export interface Address {
    id: string;
    label: string;
    street: string;
    city: string;
    state: string;
    zip: string;
}
