import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, ChevronLeft, ChevronRight, X } from 'lucide-react';

export function BulkActionsPage() {
    const [currentPage, setCurrentPage] = useState(1);

    return (
        <main className="flex-1 p-6 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="font-display font-bold text-xl text-gray-900 mb-4">
                    Acoes em massa
                </h1>

                <a href="/" className="text-blue-600 hover:underline text-sm mb-6 inline-block">
                    ver loja online ↗
                </a>

                <div className="flex items-center justify-between mb-6">
                    <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors text-sm">
                        filtrar <Filter className="w-4 h-4" />
                    </button>

                    <button className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm">
                        limpar filtros <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="bg-white rounded-xl border border-gray-100 p-12 text-center mb-6">
                    <p className="text-gray-500">
                        Nenhum produto selecionado para acoes em massa.
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                        Selecione produtos na pagina de produtos para aplicar acoes em massa.
                    </p>
                </div>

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
            </motion.div>
        </main>
    );
}
