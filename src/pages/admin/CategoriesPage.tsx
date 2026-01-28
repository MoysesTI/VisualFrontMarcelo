import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, Edit, Plus } from 'lucide-react';

const initialCategories = [
    { id: '1', name: 'Suplemento' },
    { id: '2', name: 'Vitaminas' },
    { id: '3', name: 'Proteinas' },
    { id: '4', name: 'Pre-Treino' },
];

export function CategoriesPage() {
    const [categories] = useState(initialCategories);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCategories = categories.filter(cat =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <main className="flex-1 p-6 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="flex items-center justify-between mb-4">
                    <h1 className="font-display font-bold text-xl text-gray-900">
                        Minhas categorias
                    </h1>

                    <button className="flex flex-col items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                        <div className="w-12 h-12 border-2 border-blue-200 rounded-lg flex items-center justify-center bg-white">
                            <Plus className="w-5 h-5" />
                        </div>
                        <span className="text-xs">adicionar nova<br />categoria</span>
                    </button>
                </div>

                <a href="/" className="text-blue-600 hover:underline text-sm mb-6 inline-block">
                    ver loja online ↗
                </a>

                <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1">
                        <input
                            type="text"
                            placeholder="buscar categoria"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-3 text-gray-600 font-medium hover:text-blue-600 transition-colors">
                        buscar <Search className="w-4 h-4" />
                    </button>
                </div>

                <div className="bg-white rounded-xl border border-gray-100">
                    {filteredCategories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={`flex items-center justify-between p-4 ${index !== filteredCategories.length - 1 ? 'border-b border-gray-100' : ''}`}
                        >
                            <span className="text-gray-900 font-medium">{category.name}</span>

                            <div className="flex items-center gap-2">
                                <button className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-yellow-500 hover:bg-yellow-50 rounded transition-colors">
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-blue-500 hover:bg-blue-50 rounded transition-colors">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredCategories.length === 0 && (
                    <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
                        <p className="text-gray-500">Nenhuma categoria encontrada.</p>
                    </div>
                )}
            </motion.div>
        </main>
    );
}
