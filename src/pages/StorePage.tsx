import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { ProductCard } from '../components/product/ProductCard';
import { products, categories } from '../data/products';
import { Product, CartItem } from '../types';

interface StorePageProps {
    cart: CartItem[];
    onAddToCart: (product: Product) => void;
    onCartClick: () => void;
    onProfileClick?: () => void;
}

export function StorePage({ cart, onAddToCart, onCartClick, onProfileClick }: StorePageProps) {
    const [selectedCategory, setSelectedCategory] = useState('todos');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });

    const offerProducts = products.filter(p => p.isOffer);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
            const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max;
            return matchesCategory && matchesPrice;
        });
    }, [selectedCategory, priceRange]);

    const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen bg-white">
            {/* Background decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-biovite-50 rounded-full -translate-y-1/2 translate-x-1/3 opacity-40" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-biovite-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-40" />
                <div className="absolute top-1/4 left-10 w-1 h-32 bg-biovite-200 rounded-full opacity-50" />
                <div className="absolute top-1/2 right-20 w-1 h-24 bg-biovite-200 rounded-full opacity-50" />
                <div className="absolute bottom-1/4 left-1/3 w-16 h-16 border-2 border-biovite-100 rounded-full opacity-30" />
            </div>

            <Header
                cartItemsCount={cartItemsCount}
                onCartClick={onCartClick}
                onProfileClick={onProfileClick}
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Offers Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h2 className="font-display font-bold text-2xl text-biovite-800 mb-6">
                        Em oferta
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {offerProducts.map((product, index) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                                index={index}
                            />
                        ))}
                    </div>
                </motion.section>

                {/* All Products Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="font-display font-bold text-2xl text-biovite-800 mb-6">
                        Todos os produtos da loja
                    </h2>

                    <div className="flex gap-8">
                        {/* Filters Sidebar */}
                        <motion.aside
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="w-64 shrink-0 hidden lg:block"
                        >
                            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                        <Filter className="w-5 h-5" />
                                        Filtros
                                    </h3>
                                </div>

                                {/* Categories */}
                                <div className="mb-6">
                                    <h4 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                                        Categorias
                                        <ChevronDown className="w-4 h-4" />
                                    </h4>
                                    <div className="space-y-2">
                                        {categories.map(category => (
                                            <button
                                                key={category.id}
                                                onClick={() => setSelectedCategory(category.id)}
                                                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === category.id
                                                        ? 'bg-biovite-100 text-biovite-700 font-medium'
                                                        : 'text-gray-600 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {category.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div className="mb-6">
                                    <h4 className="font-medium text-gray-700 mb-3">Preco</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="text-xs text-gray-500">Minimo</label>
                                            <input
                                                type="number"
                                                value={priceRange.min}
                                                onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                                                className="input py-2 text-sm"
                                                placeholder="0"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs text-gray-500">Maximo</label>
                                            <input
                                                type="number"
                                                value={priceRange.max}
                                                onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                                                className="input py-2 text-sm"
                                                placeholder="500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Shipping */}
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-3">Frete</h4>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                            <input type="checkbox" className="rounded border-gray-300 text-biovite-600 focus:ring-biovite-500" />
                                            Frete gratis
                                        </label>
                                        <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                            <input type="checkbox" className="rounded border-gray-300 text-biovite-600 focus:ring-biovite-500" />
                                            Entrega expressa
                                        </label>
                                    </div>
                                </div>

                                <button className="btn-primary w-full mt-6 py-2.5 text-sm">
                                    Aplicar filtros
                                </button>
                            </div>
                        </motion.aside>

                        {/* Products Grid */}
                        <div className="flex-1">
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map((product, index) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAddToCart={onAddToCart}
                                        index={index}
                                    />
                                ))}
                            </div>

                            {filteredProducts.length === 0 && (
                                <div className="text-center py-12">
                                    <p className="text-gray-500">Nenhum produto encontrado com os filtros selecionados.</p>
                                </div>
                            )}

                            {/* Load More */}
                            <div className="flex justify-center mt-8">
                                <button className="btn-secondary">
                                    Mais produtos
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
