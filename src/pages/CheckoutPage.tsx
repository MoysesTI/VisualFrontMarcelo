import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    CreditCard,
    QrCode,
    ArrowLeft,
    Check,
    Lock,
    ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { CartItem } from '../types';
import { formatPrice } from '../data/products';

interface CheckoutPageProps {
    cart: CartItem[];
    onProfileClick?: () => void;
}

type PaymentMethod = 'credit' | 'debit' | 'pix' | null;

export function CheckoutPage({ cart, onProfileClick }: CheckoutPageProps) {
    const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(null);
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');
    const [installments, setInstallments] = useState(1);

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const paymentMethods = [
        {
            id: 'credit' as PaymentMethod,
            name: 'Cartao de Credito',
            icon: CreditCard,
            description: 'Parcelamento em ate 12x'
        },
        {
            id: 'debit' as PaymentMethod,
            name: 'Cartao de Debito',
            icon: CreditCard,
            description: 'Pagamento a vista'
        },
        {
            id: 'pix' as PaymentMethod,
            name: 'PIX',
            icon: QrCode,
            description: 'Aprovacao instantanea'
        },
    ];

    const formatCardNumber = (value: string) => {
        const cleaned = value.replace(/\D/g, '');
        const formatted = cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
        return formatted.slice(0, 19);
    };

    const formatExpiryDate = (value: string) => {
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length >= 2) {
            return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
        }
        return cleaned;
    };

    return (
        <div className="min-h-screen bg-white">
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-biovite-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-biovite-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50" />
            </div>

            <Header cartItemsCount={itemsCount} onProfileClick={onProfileClick} />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Link to="/cart" className="inline-flex items-center gap-2 text-biovite-600 hover:text-biovite-700 mb-8 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    Voltar ao carrinho
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <h1 className="font-display font-bold text-2xl text-gray-900 mb-2">Finalize seu pedido</h1>
                            <p className="text-gray-500 mb-8">Escolha a forma de pagamento</p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                {paymentMethods.map((method) => (
                                    <motion.button
                                        key={method.id}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setSelectedPayment(method.id)}
                                        className={`relative p-6 rounded-xl border-2 transition-all text-left ${selectedPayment === method.id
                                                ? 'border-biovite-500 bg-biovite-50'
                                                : 'border-gray-200 hover:border-biovite-200 bg-white'
                                            }`}
                                    >
                                        {selectedPayment === method.id && (
                                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 right-3 w-6 h-6 bg-biovite-500 rounded-full flex items-center justify-center">
                                                <Check className="w-4 h-4 text-white" />
                                            </motion.div>
                                        )}
                                        <method.icon className={`w-8 h-8 mb-3 ${selectedPayment === method.id ? 'text-biovite-600' : 'text-gray-400'}`} />
                                        <h3 className={`font-semibold mb-1 ${selectedPayment === method.id ? 'text-biovite-700' : 'text-gray-900'}`}>{method.name}</h3>
                                        <p className="text-sm text-gray-500">{method.description}</p>
                                    </motion.button>
                                ))}
                            </div>

                            {(selectedPayment === 'credit' || selectedPayment === 'debit') && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                                    <h3 className="font-semibold text-gray-900 mb-4">Dados do cartao</h3>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Numero do cartao</label>
                                        <input type="text" value={cardNumber} onChange={(e) => setCardNumber(formatCardNumber(e.target.value))} placeholder="0000 0000 0000 0000" className="input" maxLength={19} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Nome no cartao</label>
                                        <input type="text" value={cardName} onChange={(e) => setCardName(e.target.value.toUpperCase())} placeholder="NOME COMO ESTA NO CARTAO" className="input" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Validade</label>
                                            <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(formatExpiryDate(e.target.value))} placeholder="MM/AA" className="input" maxLength={5} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                                            <input type="text" value={cardCvv} onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="000" className="input" maxLength={4} />
                                        </div>
                                    </div>
                                    {selectedPayment === 'credit' && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Parcelas</label>
                                            <select value={installments} onChange={(e) => setInstallments(Number(e.target.value))} className="input">
                                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                                                    <option key={n} value={n}>{n}x de {formatPrice(total / n)} {n === 1 ? '(a vista)' : 'sem juros'}</option>
                                                ))}
                                            </select>
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {selectedPayment === 'pix' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                                    <div className="w-48 h-48 bg-gray-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
                                        <QrCode className="w-24 h-24 text-biovite-600" />
                                    </div>
                                    <p className="text-gray-600 mb-2">Escaneie o QR Code ou copie o codigo PIX</p>
                                    <div className="bg-gray-50 rounded-lg p-3 font-mono text-sm text-gray-600 break-all">00020126580014br.gov.bcb.pix0136biovite-loja@email.com</div>
                                    <button className="mt-4 btn-secondary text-sm">Copiar codigo</button>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>

                    <div className="lg:col-span-1">
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
                            <h2 className="font-semibold text-gray-900 mb-4">Resumo do pedido</h2>
                            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                                {cart.map(item => (
                                    <div key={item.id} className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                                            <p className="text-xs text-gray-500">Qtd: {item.quantity}</p>
                                        </div>
                                        <p className="text-sm font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="text-gray-900">{formatPrice(total)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Frete</span>
                                    <span className="text-biovite-600 font-medium">Gratis</span>
                                </div>
                            </div>
                            <div className="border-t border-gray-100 mt-4 pt-4">
                                <div className="flex justify-between mb-4">
                                    <span className="font-semibold text-gray-900">Total</span>
                                    <span className="font-display font-bold text-xl text-biovite-700">{formatPrice(total)}</span>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={!selectedPayment}
                                    className={`w-full py-4 rounded-full font-semibold transition-all flex items-center justify-center gap-2 ${selectedPayment ? 'bg-biovite-600 text-white hover:bg-biovite-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                                >
                                    <Lock className="w-4 h-4" />
                                    Confirmar pagamento
                                </motion.button>
                                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                                    <ShieldCheck className="w-4 h-4 text-biovite-600" />
                                    Pagamento 100% seguro
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
