import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, History } from 'lucide-react';
import { Customer } from '../../types';

interface CustomerDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    customer: Customer;
}

export function CustomerDrawer({ isOpen, onClose, customer }: CustomerDrawerProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/20 z-40"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <h2 className="font-display font-semibold text-lg text-gray-900">Minha Conta</h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        {/* Profile */}
                        <div className="p-6 border-b border-gray-100">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-16 h-16 bg-biovite-100 rounded-full flex items-center justify-center mb-3">
                                    <span className="font-display font-bold text-xl text-biovite-700">
                                        {customer.initials}
                                    </span>
                                </div>
                                <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                                <p className="text-sm text-gray-500">{customer.email}</p>
                            </div>
                        </div>

                        {/* Menu Items */}
                        <div className="flex-1 p-4 space-y-2">
                            <motion.button
                                whileHover={{ x: 4 }}
                                className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-biovite-50 transition-colors text-left"
                            >
                                <MapPin className="w-5 h-5 text-biovite-600" />
                                <span className="text-gray-700">Enderecos</span>
                            </motion.button>

                            <motion.button
                                whileHover={{ x: 4 }}
                                className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-biovite-50 transition-colors text-left"
                            >
                                <History className="w-5 h-5 text-biovite-600" />
                                <span className="text-gray-700">Historico de compras</span>
                            </motion.button>
                        </div>

                        {/* Edit Button */}
                        <div className="p-4 border-t border-gray-100">
                            <button className="btn-primary w-full">
                                Editar
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
