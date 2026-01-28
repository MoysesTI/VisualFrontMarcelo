import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ShoppingCart,
    Truck,
    Shield,
    Star,
    ChevronRight,
    Zap,
    Heart,
    Award,
    Users,
    Clock,
    ArrowRight,
    Play,
    Check
} from 'lucide-react';

const heroProducts = [
    {
        name: 'Whey Protein Concentrado',
        image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&h=400&fit=crop',
        price: 89.90,
        originalPrice: 109.90,
    },
    {
        name: 'Creatina Monohidratada',
        image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=400&h=400&fit=crop',
        price: 49.90,
        originalPrice: 69.90,
    },
    {
        name: 'BCAA 2:1:1',
        image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop',
        price: 79.90,
        originalPrice: 99.90,
    },
];

const categories = [
    { name: 'Proteinas', icon: Zap, color: 'from-red-500 to-orange-500', count: 45 },
    { name: 'Pre-Treino', icon: Heart, color: 'from-blue-500 to-cyan-500', count: 28 },
    { name: 'Vitaminas', icon: Shield, color: 'from-green-500 to-emerald-500', count: 67 },
    { name: 'Emagrecedores', icon: Award, color: 'from-purple-500 to-pink-500', count: 34 },
];

const benefits = [
    { icon: Truck, title: 'Entrega Rapida', desc: 'Receba em ate 24h na Grande Vitoria' },
    { icon: Shield, title: 'Produtos Originais', desc: '100% garantia de autenticidade' },
    { icon: Clock, title: 'Suporte 24/7', desc: 'Atendimento via WhatsApp' },
    { icon: Award, title: 'Melhores Precos', desc: 'Garantia do menor preco' },
];

const testimonials = [
    {
        name: 'Carlos Silva',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        role: 'Atleta Crossfit',
        text: 'Compro meus suplementos aqui ha 2 anos. Entrega sempre rapida e produtos de qualidade!',
        rating: 5,
    },
    {
        name: 'Ana Rodrigues',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        role: 'Personal Trainer',
        text: 'Recomendo para todos os meus alunos. Precos justos e variedade incrivel.',
        rating: 5,
    },
    {
        name: 'Pedro Almeida',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        role: 'Fisiculturista',
        text: 'Melhor loja de suplementos da regiao. Atendimento impecavel!',
        rating: 5,
    },
];

const stats = [
    { value: '10K+', label: 'Clientes Satisfeitos' },
    { value: '500+', label: 'Produtos Disponiveis' },
    { value: '24h', label: 'Entrega Express' },
    { value: '5 Anos', label: 'No Mercado' },
];

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(price);
};

export function LandingPage() {
    const [email, setEmail] = useState('');

    return (
        <div className="min-h-screen bg-white">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                                <span className="font-bold text-white text-xl">B</span>
                            </div>
                            <span className="font-bold text-xl text-gray-900">Biovite</span>
                        </Link>

                        <div className="hidden md:flex items-center gap-8">
                            <a href="#produtos" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Produtos</a>
                            <a href="#categorias" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Categorias</a>
                            <a href="#sobre" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Sobre</a>
                            <a href="#contato" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Contato</a>
                        </div>

                        <div className="flex items-center gap-4">
                            <Link
                                to="/store"
                                className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-red-500/25 transition-all cursor-pointer"
                            >
                                Ver Loja
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 via-white to-red-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-6">
                                <Zap className="w-4 h-4" />
                                Lancamento: Nova linha de Pre-Treinos
                            </span>

                            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                Potencialize seus
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> Resultados</span>
                            </h1>

                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                Suplementos de alta qualidade para atletas e praticantes de atividade fisica.
                                Entrega rapida, precos imbativeis e produtos 100% originais.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <Link
                                    to="/store"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-xl hover:shadow-red-500/30 transition-all text-lg cursor-pointer"
                                >
                                    Comprar Agora
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <button className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all text-lg cursor-pointer">
                                    <Play className="w-5 h-5" />
                                    Como Funciona
                                </button>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="flex -space-x-3">
                                    {testimonials.slice(0, 3).map((t, i) => (
                                        <img
                                            key={i}
                                            src={t.avatar}
                                            alt={t.name}
                                            className="w-10 h-10 rounded-full border-2 border-white"
                                        />
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center gap-1 text-yellow-500">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-current" />
                                        ))}
                                    </div>
                                    <p className="text-sm text-gray-600">+10.000 clientes satisfeitos</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-red-200 to-orange-200 rounded-3xl blur-3xl opacity-30" />
                            <div className="relative grid grid-cols-2 gap-4">
                                {heroProducts.map((product, index) => (
                                    <motion.div
                                        key={product.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + index * 0.1 }}
                                        className={`bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 ${index === 0 ? 'col-span-2' : ''} cursor-pointer hover:shadow-2xl transition-shadow`}
                                    >
                                        <div className={`${index === 0 ? 'h-48' : 'h-32'} rounded-xl overflow-hidden bg-gray-100 mb-3`}>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <h3 className="font-semibold text-gray-900 text-sm">{product.name}</h3>
                                        <div className="flex items-baseline gap-2">
                                            <span className="font-bold text-gray-900">{formatPrice(product.price)}</span>
                                            <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Benefits Bar */}
            <section className="py-8 bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={benefit.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3 text-white"
                            >
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <benefit.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">{benefit.title}</h4>
                                    <p className="text-sm text-gray-400">{benefit.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section id="categorias" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                            Explore nossas Categorias
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Encontre o suplemento ideal para seu objetivo
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="relative overflow-hidden rounded-2xl p-8 cursor-pointer group"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90`} />
                                <div className="relative z-10 text-white">
                                    <category.icon className="w-10 h-10 mb-4" />
                                    <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                                    <p className="text-white/80 text-sm">{category.count} produtos</p>
                                </div>
                                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ChevronRight className="w-6 h-6 text-white" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-br from-red-500 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center text-white"
                            >
                                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                                <div className="text-white/80">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section id="sobre" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                            Como Funciona
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Em 3 passos simples voce recebe seus suplementos
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Escolha seus Produtos', desc: 'Navegue por nossa variedade de suplementos de alta qualidade' },
                            { step: '02', title: 'Faca seu Pedido', desc: 'Adicione ao carrinho e finalize com pagamento seguro' },
                            { step: '03', title: 'Receba em Casa', desc: 'Entrega rapida em toda Grande Vitoria' },
                        ].map((item, index) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative bg-white rounded-2xl p-8 shadow-sm"
                            >
                                <span className="text-7xl font-bold text-gray-100 absolute top-4 right-6">{item.step}</span>
                                <div className="relative z-10">
                                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                            O que nossos clientes dizem
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Milhares de atletas confiam na Biovite
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-gray-50 rounded-2xl p-6"
                            >
                                <div className="flex items-center gap-1 text-yellow-500 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                                <div className="flex items-center gap-3">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full"
                                    />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gray-900">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">
                            Pronto para alcancar seus objetivos?
                        </h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Junte-se a mais de 10.000 atletas que confiam na Biovite
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                            <Link
                                to="/store"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-xl hover:shadow-red-500/30 transition-all text-lg cursor-pointer"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Ir para a Loja
                            </Link>
                        </div>

                        <div className="flex items-center justify-center gap-6 text-gray-400 text-sm">
                            <div className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-green-500" />
                                Frete Gratis acima de R$150
                            </div>
                            <div className="flex items-center gap-2">
                                <Check className="w-4 h-4 text-green-500" />
                                Parcelamento em ate 12x
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Newsletter */}
            <section id="contato" className="py-16 bg-gradient-to-br from-red-500 to-orange-500">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl"
                    >
                        <div className="text-center mb-8">
                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                Receba ofertas exclusivas
                            </h3>
                            <p className="text-gray-600">
                                Cadastre-se e ganhe 10% de desconto na primeira compra
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Digite seu email"
                                className="flex-1 px-6 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            />
                            <button className="px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-red-500/30 transition-all cursor-pointer">
                                Cadastrar
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                                    <span className="font-bold text-white text-xl">B</span>
                                </div>
                                <span className="font-bold text-xl">Biovite</span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Suplementos de alta qualidade para potencializar seus resultados.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Produtos</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Proteinas</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pre-Treino</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Vitaminas</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Emagrecedores</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Empresa</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Sobre Nos</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Suporte</h4>
                            <ul className="space-y-2 text-gray-400 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Rastrear Pedido</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Politica de Troca</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-400 text-sm">
                            © 2026 Biovite. Todos os direitos reservados.
                        </p>
                        <div className="flex items-center gap-4">
                            <Users className="w-5 h-5 text-gray-400" />
                            <span className="text-gray-400 text-sm">+10.000 clientes ativos</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
