import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    ChevronLeft,
    ChevronRight,
    X,
    ExternalLink,
    Check
} from 'lucide-react';
import { AdminSidebar } from '../components/layout/AdminSidebar';
import { CategoriesPage } from './admin/CategoriesPage';
import { SalesHistoryPage } from './admin/SalesHistoryPage';
import { BulkActionsPage } from './admin/BulkActionsPage';
import { SettingsPage } from './admin/SettingsPage';
import { AcquirersPage } from './admin/AcquirersPage';
import { products, formatPrice } from '../data/products';

function ProductsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <main className="flex-1 p-6 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                {/* Header Row */}
                <div className="flex items-center justify-between mb-4">
                    <h1 className="font-display font-bold text-xl text-gray-900">
                        Meus produtos
                    </h1>

                    <div className="flex items-center gap-6">
                        <button className="flex flex-col items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                            <div className="w-12 h-12 border-2 border-blue-200 rounded-lg flex items-center justify-center bg-white">
                                <Plus className="w-5 h-5" />
                            </div>
                            <span className="text-xs text-center">adicionar novo<br />produto</span>
                        </button>

                        <button className="flex flex-col items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                            <div className="w-12 h-12 border-2 border-blue-200 rounded-lg flex items-center justify-center bg-white">
                                <Plus className="w-5 h-5" />
                            </div>
                            <span className="text-xs text-center">adicionar nova<br />categoria</span>
                        </button>
                    </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 mb-4">
                    <a href="/" className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                        ver loja online <ExternalLink className="w-3 h-3" />
                    </a>
                    <button className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                        selecionar <Check className="w-3 h-3" />
                    </button>
                </div>

                {/* Search */}
                <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="Buscar produtos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-3 text-gray-600 font-medium hover:text-blue-600 transition-colors">
                        buscar <Search className="w-4 h-4" />
                    </button>
                </div>

                {/* Filters */}
                <div className="flex items-center justify-between mb-6">
                    <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors text-sm">
                        filtrar <Filter className="w-4 h-4" />
                    </button>

                    <button className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm">
                        limpar filtros <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Products Grid - 2 columns */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-xl p-4 border border-gray-100 flex gap-4 hover:shadow-sm transition-shadow relative"
                        >
                            {/* Offer indicator */}
                            {product.isOffer && (
                                <div className="absolute top-4 right-4">
                                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                                </div>
                            )}

                            {/* Image */}
                            <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                                <p className="text-xs text-blue-600 mb-1">{product.stock} em estoque</p>

                                <div className="flex items-baseline gap-2 mb-0.5">
                                    <span className="font-bold text-gray-900">
                                        {formatPrice(product.price)}
                                    </span>
                                    {product.discount && (
                                        <span className="text-xs text-blue-600">{product.discount}% OFF</span>
                                    )}
                                </div>

                                {product.originalPrice && (
                                    <p className="text-xs text-gray-400 line-through mb-1">
                                        {formatPrice(product.originalPrice)}
                                    </p>
                                )}

                                <span className="inline-block text-blue-600 text-xs mb-2">
                                    Suplemento
                                </span>

                                <button className="text-blue-600 hover:underline text-xs block mb-2">
                                    descricao...
                                </button>

                                {/* Actions */}
                                <div className="flex items-center gap-2 text-xs">
                                    <button className="px-3 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors font-medium">
                                        deletar
                                    </button>
                                    <button className="px-3 py-1.5 border border-gray-300 text-gray-600 rounded hover:bg-gray-50 transition-colors">
                                        editar
                                    </button>
                                    {product.isOffer ? (
                                        <button className="px-3 py-1.5 border border-gray-300 text-gray-600 rounded hover:bg-gray-50 transition-colors">
                                            remover oferta
                                        </button>
                                    ) : (
                                        <button className="px-3 py-1.5 border border-gray-300 text-gray-600 rounded hover:bg-gray-50 transition-colors">
                                            colocar em oferta
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        className="flex items-center gap-1 text-gray-400 hover:text-gray-600 transition-colors text-sm"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        anterior
                    </button>
                    <span className="text-gray-600 font-medium">{currentPage}</span>
                    <button
                        onClick={() => setCurrentPage(p => p + 1)}
                        className="flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700 transition-colors text-sm"
                    >
                        proxima
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>

                {/* Floating Offer Button */}
                <div className="fixed bottom-6 right-6">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium shadow-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                        em oferta
                    </motion.button>
                </div>
            </motion.div>
        </main>
    );
}

export function AdminPage() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <AdminSidebar />

            <Routes>
                <Route index element={<ProductsPage />} />
                <Route path="categories" element={<CategoriesPage />} />
                <Route path="sales-history" element={<SalesHistoryPage />} />
                <Route path="bulk-actions" element={<BulkActionsPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="acquirers" element={<AcquirersPage />} />
            </Routes>
        </div>
    );
}
