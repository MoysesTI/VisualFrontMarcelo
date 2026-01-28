import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
    cartItemsCount?: number;
    onCartClick?: () => void;
    onProfileClick?: () => void;
}

export function Header({ cartItemsCount = 0, onCartClick, onProfileClick }: HeaderProps) {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');

    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 bg-white border-b border-gray-100"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 shrink-0">
                        <span className="font-display font-bold text-xl text-biovite-800 hidden sm:block">
                            Logo
                        </span>
                    </Link>

                    {/* Search Bar - Hidden on admin */}
                    {!isAdmin && (
                        <div className="flex-1 max-w-xl">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Buscar suplementos..."
                                    className="input pl-10 py-2.5"
                                />
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        {!isAdmin && (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onCartClick}
                                className="relative p-2 rounded-lg hover:bg-biovite-50 transition-colors"
                            >
                                <ShoppingCart className="w-6 h-6 text-biovite-700" />
                                {cartItemsCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-1 -right-1 w-5 h-5 bg-biovite-600 text-white text-xs font-bold rounded-full flex items-center justify-center"
                                    >
                                        {cartItemsCount}
                                    </motion.span>
                                )}
                            </motion.button>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onProfileClick}
                            className="p-2 rounded-lg hover:bg-biovite-50 transition-colors"
                        >
                            <User className="w-6 h-6 text-biovite-700" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
