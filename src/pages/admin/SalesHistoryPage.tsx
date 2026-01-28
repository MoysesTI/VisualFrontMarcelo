import { useState } from 'react';
import { motion } from 'framer-motion';

interface Sale {
    id: string;
    products: number;
    paymentMethod: string;
    installments: number;
    total: number;
    shipping: number;
    status: string;
    date: string;
}

const mockSales: Sale[] = [
    {
        id: '1',
        products: 0,
        paymentMethod: 'Pagamento via cartao de credito',
        installments: 1,
        total: 2.00,
        shipping: 1.00,
        status: 'finalizado',
        date: '1 meses atras',
    },
    {
        id: '2',
        products: 2,
        paymentMethod: 'Pagamento via PIX',
        installments: 1,
        total: 159.90,
        shipping: 0,
        status: 'finalizado',
        date: '2 semanas atras',
    },
];

export function SalesHistoryPage() {
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [showAbsoluteDate, setShowAbsoluteDate] = useState(false);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(price);
    };

    return (
        <main className="flex-1 p-6 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="font-display font-bold text-xl text-gray-900 mb-4">
                    Historico de vendas
                </h1>

                <a href="/" className="text-blue-600 hover:underline text-sm mb-6 inline-block">
                    ver loja online ↗
                </a>

                <div className="flex items-center gap-4 mb-4">
                    <span className="text-gray-600 text-sm">de</span>
                    <input
                        type="date"
                        value={dateFrom}
                        onChange={(e) => setDateFrom(e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white"
                    />
                    <span className="text-gray-600 text-sm">ate</span>
                    <input
                        type="date"
                        value={dateTo}
                        onChange={(e) => setDateTo(e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white"
                    />
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
                        filtrar
                    </button>
                </div>

                <label className="flex items-center gap-2 mb-6 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={showAbsoluteDate}
                        onChange={(e) => setShowAbsoluteDate(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-gray-600 text-sm">mostrar datas em formato absoluto</span>
                </label>

                <div className="space-y-4">
                    {mockSales.map((sale, index) => (
                        <motion.div
                            key={sale.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl border border-gray-100 p-5"
                        >
                            <p className="text-gray-900 font-medium text-sm mb-2">
                                {sale.products} produto{sale.products !== 1 ? 's' : ''}
                            </p>

                            <p className="text-gray-600 text-sm mb-3">
                                {sale.paymentMethod}, parcelado em <span className="text-blue-600">{sale.installments}x</span> vez
                            </p>

                            <div className="space-y-1 mb-3 text-sm">
                                <p className="text-gray-600">
                                    Valor total de: <span className="text-blue-600">{formatPrice(sale.total)}</span>
                                </p>
                                <p className="text-gray-600">
                                    Frete de: <span className="text-blue-600">{formatPrice(sale.shipping)}</span>
                                </p>
                            </div>

                            <div className="mb-3">
                                <p className="text-gray-400 text-xs mb-1">Status</p>
                                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                    {sale.status}
                                </span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-gray-400 text-xs">{sale.date}</span>
                                <button className="px-4 py-1.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-xs">
                                    detalhes
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center mt-6">
                    <button className="px-6 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                        carregar
                    </button>
                </div>
            </motion.div>
        </main>
    );
}
