import { motion } from 'framer-motion';

export function AcquirersPage() {
    return (
        <main className="flex-1 p-6 bg-gray-50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="font-display font-bold text-xl text-gray-900 mb-4">
                    Adquirentes
                </h1>

                <a href="/" className="text-blue-600 hover:underline text-sm mb-6 inline-block">
                    ver loja online ↗
                </a>

                <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                    <p className="text-gray-500">
                        Configuracao de adquirentes e gateways de pagamento.
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                        Em breve voce podera configurar suas integracoes de pagamento aqui.
                    </p>
                </div>
            </motion.div>
        </main>
    );
}
