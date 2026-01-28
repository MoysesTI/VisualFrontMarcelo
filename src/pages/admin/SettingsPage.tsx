import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit, Plus } from 'lucide-react';

interface ShippingPrice {
    id: string;
    state: string;
    city?: string;
    price: number;
}

interface Address {
    id: string;
    country: string;
    state: string;
    city: string;
    street: string;
    cep: string;
}

export function SettingsPage() {
    const [storeName, setStoreName] = useState('Biovite');
    const [showCarousel, setShowCarousel] = useState(true);
    const [pickupEnabled, setPickupEnabled] = useState(true);
    const [flashDelivery, setFlashDelivery] = useState(true);
    const [mailDelivery, setMailDelivery] = useState(true);
    const [distributionCep, setDistributionCep] = useState('29102-003');

    const [shippingPrices] = useState<ShippingPrice[]>([
        { id: '1', state: 'ES', price: 2.00 },
        { id: '2', state: 'ES', city: 'Vila Velha', price: 1.00 },
    ]);

    const [addresses] = useState<Address[]>([
        {
            id: '1',
            country: 'Brasil',
            state: 'ES',
            city: 'Vila Velha',
            street: 'rua x coqueral de itaparica',
            cep: '29102-903',
        },
    ]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        }).format(price);
    };

    const toggleSwitch = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
        setter(prev => !prev);
    };

    return (
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="font-display font-bold text-xl text-gray-900 mb-4">
                    Configuracoes
                </h1>

                <a href="/" className="text-blue-600 hover:underline text-sm mb-6 inline-block">
                    ver loja online ↗
                </a>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                            <input
                                type="text"
                                value={storeName}
                                onChange={(e) => setStoreName(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            />
                        </div>

                        <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-3">Opcoes visuais</h3>
                            <button
                                onClick={() => toggleSwitch(setShowCarousel)}
                                className="flex items-center gap-3"
                            >
                                <div className={`w-10 h-6 rounded-full transition-colors ${showCarousel ? 'bg-blue-600' : 'bg-gray-300'}`}>
                                    <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${showCarousel ? 'translate-x-5' : 'translate-x-0.5'} translate-y-0.5`} />
                                </div>
                                <span className="text-blue-600 text-sm">Mostrar carrossel de ofertas na pagina inicial</span>
                            </button>
                        </div>

                        <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-3">Modelos de entrega</h3>
                            <div className="space-y-3">
                                <button onClick={() => toggleSwitch(setPickupEnabled)} className="flex items-center gap-3">
                                    <div className={`w-10 h-6 rounded-full transition-colors ${pickupEnabled ? 'bg-blue-600' : 'bg-gray-300'}`}>
                                        <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${pickupEnabled ? 'translate-x-5' : 'translate-x-0.5'} translate-y-0.5`} />
                                    </div>
                                    <span className="text-blue-600 text-sm">Ativar retirada no estabelecimento</span>
                                </button>
                                <button onClick={() => toggleSwitch(setFlashDelivery)} className="flex items-center gap-3">
                                    <div className={`w-10 h-6 rounded-full transition-colors ${flashDelivery ? 'bg-blue-600' : 'bg-gray-300'}`}>
                                        <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${flashDelivery ? 'translate-x-5' : 'translate-x-0.5'} translate-y-0.5`} />
                                    </div>
                                    <span className="text-blue-600 text-sm">Ativar modelo de entregas Flash</span>
                                </button>
                                <button onClick={() => toggleSwitch(setMailDelivery)} className="flex items-center gap-3">
                                    <div className={`w-10 h-6 rounded-full transition-colors ${mailDelivery ? 'bg-blue-600' : 'bg-gray-300'}`}>
                                        <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${mailDelivery ? 'translate-x-5' : 'translate-x-0.5'} translate-y-0.5`} />
                                    </div>
                                    <span className="text-blue-600 text-sm">Ativar modelo de entrega pelos correios</span>
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                CEP do centro de distribuicao
                            </label>
                            <input
                                type="text"
                                value={distributionCep}
                                onChange={(e) => setDistributionCep(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                            />
                        </div>

                        <div>
                            <div className="grid grid-cols-7 gap-2 mb-2">
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">primaria</span>
                                    <div className="w-10 h-10 rounded bg-blue-600 mx-auto" />
                                    <span className="text-xs text-gray-400">#3B82F6</span>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">claro</span>
                                    <div className="w-10 h-10 rounded bg-blue-100 mx-auto" />
                                    <span className="text-xs text-gray-400">#DBEAFE</span>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">texto</span>
                                    <div className="w-10 h-10 rounded bg-gray-900 mx-auto" />
                                    <span className="text-xs text-gray-400">#111827</span>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">texto claro</span>
                                    <div className="w-10 h-10 rounded bg-gray-500 mx-auto" />
                                    <span className="text-xs text-gray-400">#6B7280</span>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">fundo</span>
                                    <div className="w-10 h-10 rounded bg-gray-100 mx-auto" />
                                    <span className="text-xs text-gray-400">#F3F4F6</span>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">sucesso</span>
                                    <div className="w-10 h-10 rounded bg-green-500 mx-auto" />
                                    <span className="text-xs text-gray-400">#22C55E</span>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-gray-500 block mb-1">erro</span>
                                    <div className="w-10 h-10 rounded bg-red-500 mx-auto" />
                                    <span className="text-xs text-gray-400">#EF4444</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Logo da loja</label>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
                                Fazer upload
                            </button>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                            <div className="w-48 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                                <span className="text-gray-400 text-sm">Nenhuma imagem</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h3 className="text-sm font-medium text-gray-700 mb-4">
                        Preco/Localidade para entregas no modelo Flash
                    </h3>

                    <div className="space-y-2 mb-4">
                        {shippingPrices.map((price) => (
                            <div key={price.id} className="flex items-center gap-4 p-3 bg-white rounded-lg border border-gray-100">
                                <span className="text-gray-900 font-medium w-20">{price.state}</span>
                                {price.city && (
                                    <span className="text-gray-600">{price.city}</span>
                                )}
                                <span className="text-gray-600 ml-auto">{formatPrice(price.price)}</span>
                                <button className="p-1 text-red-500 hover:bg-red-50 rounded">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                                <button className="p-1 text-yellow-500 hover:bg-yellow-50 rounded">
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button className="p-1 text-blue-500 hover:bg-blue-50 rounded">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
                        Novo Estado
                    </button>
                </div>

                <div className="mt-8">
                    <h3 className="text-sm font-medium text-gray-700 mb-4">
                        Enderecos para retirada no local
                    </h3>

                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm mb-4">
                        Novo Endereco
                    </button>

                    <div className="space-y-4">
                        {addresses.map((address) => (
                            <div key={address.id} className="p-4 bg-white rounded-lg border border-gray-100">
                                <div className="flex items-start justify-between">
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                                        <span className="text-blue-600">Pais</span>
                                        <span className="text-gray-900">{address.country}</span>
                                        <span className="text-blue-600">Estado</span>
                                        <span className="text-gray-900">{address.state}</span>
                                        <span className="text-blue-600">Cidade</span>
                                        <span className="text-gray-900">{address.city}</span>
                                        <span className="text-blue-600">Rua</span>
                                        <span className="text-gray-900">{address.street}</span>
                                        <span className="text-blue-600">CEP</span>
                                        <span className="text-gray-900">{address.cep}</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-1 text-red-500 hover:bg-red-50 rounded">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <button className="p-1 text-yellow-500 hover:bg-yellow-50 rounded">
                                            <Edit className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center mt-8">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                        salvar
                    </motion.button>
                </div>
            </motion.div>
        </main>
    );
}
