import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { CartItem as CartItemComponent } from '../components/product/CartItem';
import { CartItem } from '../types';
import { formatPrice } from '../data/products';

interface CartPageProps {
    cart: CartItem[];
    onUpdateQuantity: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
    onProfileClick?: () => void;
    onCheckout?: () => void;
}

export function CartPage({ cart, onUpdateQuantity, onRemove, onProfileClick, onCheckout }: CartPageProps) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="min-h-screen bg-white">
            {/* Background decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-biovite-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-biovite-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50" />
                <div className="absolute top-1/3 left-1/4 w-2 h-24 bg-biovite-100 rounded-full opacity-30 rotate-45" />
                <div className="absolute bottom-1/3 right-1/3 w-2 h-32 bg-biovite-100 rounded-full opacity-30 -rotate-12" />
            </div>

            <Header
                cartItemsCount={itemsCount}
                onProfileClick={onProfileClick}
            />

            <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-8">
                        <ShoppingCart className="w-6 h-6 text-biovite-600" />
                        <h1 className="font-display font-bold text-2xl text-gray-900">
                            Meu Carrinho
                        </h1>
                    </div>

                    {cart.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-xl p-12 text-center border border-gray-100 shadow-sm"
                        >
                            <div className="w-16 h-16 bg-biovite-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ShoppingCart className="w-8 h-8 text-biovite-400" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">Seu carrinho esta vazio</h3>
                            <p className="text-gray-500 mb-4">Adicione produtos para continuar comprando</p>
                            <Link to="/" className="btn-primary inline-block">
                                Ver produtos
                            </Link>
                        </motion.div>
                    ) : (
                        <>
                            {/* Items Count */}
                            <p className="text-biovite-600 font-medium mb-4">
                                {itemsCount} {itemsCount === 1 ? 'item' : 'itens'} no carrinho
                            </p>

                            {/* Cart Items */}
                            <div className="space-y-4 mb-8">
                                <AnimatePresence>
                                    {cart.map(item => (
                                        <CartItemComponent
                                            key={item.id}
                                            item={item}
                                            onUpdateQuantity={onUpdateQuantity}
                                            onRemove={onRemove}
                                        />
                                    ))}
                                </AnimatePresence>
                            </div>

                            {/* Total */}
                            <motion.div
                                layout
                                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-gray-600">Total</span>
                                    <span className="font-display font-bold text-2xl text-biovite-700">
                                        {formatPrice(total)}
                                    </span>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={onCheckout}
                                    className="btn-primary w-full flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                    Finalizar pedido
                                </motion.button>
                            </motion.div>
                        </>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
