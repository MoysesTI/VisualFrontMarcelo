import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
    { name: 'Proteinas', count: 45, image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=300&h=200&fit=crop' },
    { name: 'Pre-Treino', count: 28, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop' },
    { name: 'Vitaminas', count: 67, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=200&fit=crop' },
    { name: 'Naturais', count: 34, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop' },
];

const benefits = [
    { title: 'Entrega Rapida', desc: 'Receba em ate 24h na Grande Vitoria' },
    { title: 'Produtos Originais', desc: '100% garantia de autenticidade' },
    { title: 'Suporte 24/7', desc: 'Atendimento via WhatsApp' },
    { title: 'Melhores Precos', desc: 'Garantia do menor preco' },
];

const testimonials = [
    {
        name: 'Carlos Silva',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        role: 'Atleta Crossfit',
        text: 'Compro meus suplementos aqui ha 2 anos. Entrega sempre rapida e produtos de qualidade!',
    },
    {
        name: 'Ana Rodrigues',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        role: 'Personal Trainer',
        text: 'Recomendo para todos os meus alunos. Precos justos e variedade incrivel.',
    },
    {
        name: 'Pedro Almeida',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        role: 'Fisiculturista',
        text: 'Melhor loja de suplementos da regiao. Atendimento impecavel!',
    },
];

const stats = [
    { value: '10K+', label: 'Clientes Satisfeitos' },
    { value: '500+', label: 'Produtos Disponiveis' },
    { value: '24h', label: 'Entrega Express' },
    { value: '5', label: 'Anos de Experiencia' },
];

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(price);
};

export function LandingPage() {
    const [email, setEmail] = useState('');

    // Refs for GSAP animations
    const heroRef = useRef<HTMLElement>(null);
    const heroTitleRef = useRef<HTMLHeadingElement>(null);
    const heroSubtitleRef = useRef<HTMLParagraphElement>(null);
    const heroCTARef = useRef<HTMLDivElement>(null);
    const heroProductsRef = useRef<HTMLDivElement>(null);
    const benefitsRef = useRef<HTMLElement>(null);
    const categoriesRef = useRef<HTMLElement>(null);
    const statsRef = useRef<HTMLElement>(null);
    const howItWorksRef = useRef<HTMLElement>(null);
    const testimonialsRef = useRef<HTMLElement>(null);
    const ctaRef = useRef<HTMLElement>(null);
    const newsletterRef = useRef<HTMLElement>(null);

    useEffect(() => {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // Hero Section Animation
            const heroTl = gsap.timeline();

            heroTl.from(heroTitleRef.current, {
                y: 100,
                opacity: 0,
                duration: 1,
                ease: 'power4.out',
            })
                .from(heroSubtitleRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                }, '-=0.5')
                .from(heroCTARef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                }, '-=0.4')
                .from(heroProductsRef.current?.children || [], {
                    x: 100,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                }, '-=0.6');

            // Benefits Section - Scroll Triggered
            if (benefitsRef.current) {
                gsap.from(benefitsRef.current.querySelectorAll('.benefit-item'), {
                    scrollTrigger: {
                        trigger: benefitsRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 60,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                });
            }

            // Categories Section - Staggered Cards
            if (categoriesRef.current) {
                gsap.from(categoriesRef.current.querySelectorAll('.category-card'), {
                    scrollTrigger: {
                        trigger: categoriesRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    },
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: 'back.out(1.7)',
                });
            }

            // Stats Section - Counter Animation
            if (statsRef.current) {
                gsap.from(statsRef.current.querySelectorAll('.stat-item'), {
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 80,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: 'power4.out',
                });
            }

            // How it Works Section
            if (howItWorksRef.current) {
                gsap.from(howItWorksRef.current.querySelectorAll('.step-card'), {
                    scrollTrigger: {
                        trigger: howItWorksRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    },
                    x: -100,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                });
            }

            // Testimonials Section - Slide Up
            if (testimonialsRef.current) {
                gsap.from(testimonialsRef.current.querySelectorAll('.testimonial-card'), {
                    scrollTrigger: {
                        trigger: testimonialsRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 100,
                    opacity: 0,
                    rotation: 5,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: 'power4.out',
                });
            }

            // CTA Section - Scale Up
            if (ctaRef.current) {
                gsap.from(ctaRef.current.querySelector('.cta-content'), {
                    scrollTrigger: {
                        trigger: ctaRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                    scale: 0.9,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                });
            }

            // Newsletter Section
            if (newsletterRef.current) {
                gsap.from(newsletterRef.current.querySelector('.newsletter-content'), {
                    scrollTrigger: {
                        trigger: newsletterRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none reverse',
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-green-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl flex items-center justify-center">
                                <span className="font-bold text-white text-xl">B</span>
                            </div>
                            <span className="font-bold text-xl text-gray-900">Biovite</span>
                        </Link>

                        <div className="hidden md:flex items-center gap-8">
                            <a href="#produtos" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Produtos</a>
                            <a href="#categorias" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Categorias</a>
                            <a href="#sobre" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Sobre</a>
                            <a href="#contato" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Contato</a>
                        </div>

                        <div className="flex items-center gap-4">
                            <Link
                                to="/store"
                                className="px-5 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/25 transition-all cursor-pointer"
                            >
                                Ver Loja
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section ref={heroRef} className="pt-32 pb-20 bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden relative">
                {/* Organic shapes background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-200/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 -left-24 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6">
                                ✦ Lancamento: Nova linha de Pre-Treinos
                            </span>

                            <h1 ref={heroTitleRef} className="font-display text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                Potencialize seus
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500"> Resultados</span>
                            </h1>

                            <p ref={heroSubtitleRef} className="text-xl text-gray-600 mb-8 leading-relaxed">
                                Suplementos de alta qualidade para atletas e praticantes de atividade fisica.
                                <span className="text-green-600 font-medium"> Entrega rapida</span>, precos imbativeis e
                                <span className="text-green-600 font-medium"> produtos 100% originais</span>.
                            </p>

                            <div ref={heroCTARef} className="flex flex-col sm:flex-row gap-4 mb-8">
                                <Link
                                    to="/store"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold rounded-xl hover:shadow-xl hover:shadow-green-500/30 transition-all text-lg cursor-pointer hover:scale-105 transform"
                                >
                                    Comprar Agora →
                                </Link>
                                <button className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-green-200 text-gray-700 font-semibold rounded-xl hover:border-green-400 hover:bg-green-50 transition-all text-lg cursor-pointer">
                                    ▷ Como Funciona
                                </button>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="flex -space-x-3">
                                    {testimonials.slice(0, 3).map((t, i) => (
                                        <img
                                            key={i}
                                            src={t.avatar}
                                            alt={t.name}
                                            className="w-10 h-10 rounded-full border-2 border-white object-cover"
                                        />
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center gap-1 text-yellow-500 text-lg">
                                        ★★★★★
                                    </div>
                                    <p className="text-sm text-gray-600">+10.000 clientes satisfeitos</p>
                                </div>
                            </div>
                        </div>

                        <div ref={heroProductsRef} className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-green-200 to-emerald-200 rounded-3xl blur-3xl opacity-30" />
                            <div className="relative grid grid-cols-2 gap-4">
                                {heroProducts.map((product, index) => (
                                    <div
                                        key={product.name}
                                        className={`bg-white rounded-2xl p-4 shadow-xl shadow-green-100/50 ${index === 0 ? 'col-span-2' : ''} cursor-pointer hover:shadow-2xl transition-all hover:-translate-y-1`}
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
                                            <span className="font-bold text-green-600">{formatPrice(product.price)}</span>
                                            <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Bar */}
            <section ref={benefitsRef} className="py-8 bg-gradient-to-r from-green-800 to-emerald-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit) => (
                            <div key={benefit.title} className="benefit-item flex items-center gap-3 text-white">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">
                                    {benefit.title === 'Entrega Rapida' && '⚡'}
                                    {benefit.title === 'Produtos Originais' && '✓'}
                                    {benefit.title === 'Suporte 24/7' && '💬'}
                                    {benefit.title === 'Melhores Precos' && '🏆'}
                                </div>
                                <div>
                                    <h4 className="font-semibold">{benefit.title}</h4>
                                    <p className="text-sm text-green-100">{benefit.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section ref={categoriesRef} id="categorias" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                            Explore nossas <span className="text-green-600">Categorias</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Encontre o suplemento ideal para seu objetivo
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((category) => (
                            <div
                                key={category.name}
                                className="category-card relative overflow-hidden rounded-2xl cursor-pointer group aspect-[4/3]"
                            >
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/40 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                                    <p className="text-green-200 text-sm">{category.count} produtos</p>
                                </div>
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-white text-2xl">
                                    →
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="py-20 bg-gradient-to-br from-green-600 to-emerald-500 relative overflow-hidden">
                {/* Organic shapes */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                    <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full" />
                    <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-white rounded-full" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="stat-item text-center text-white">
                                <div className="text-5xl lg:text-6xl font-bold mb-2">{stat.value}</div>
                                <div className="text-green-100 text-lg">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section ref={howItWorksRef} id="sobre" className="py-20 bg-green-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                            Como <span className="text-green-600">Funciona</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Em 3 passos simples voce recebe seus suplementos
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Escolha seus Produtos', desc: 'Navegue por nossa variedade de suplementos de alta qualidade' },
                            { step: '02', title: 'Faca seu Pedido', desc: 'Adicione ao carrinho e finalize com pagamento seguro' },
                            { step: '03', title: 'Receba em Casa', desc: 'Entrega rapida em toda Grande Vitoria' },
                        ].map((item) => (
                            <div key={item.step} className="step-card relative bg-white rounded-2xl p-8 shadow-sm border border-green-100 hover:shadow-lg hover:border-green-200 transition-all">
                                <span className="text-8xl font-bold text-green-100 absolute top-4 right-6">{item.step}</span>
                                <div className="relative z-10">
                                    <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section ref={testimonialsRef} className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">
                            O que nossos <span className="text-green-600">clientes</span> dizem
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Milhares de atletas confiam na Biovite
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.name} className="testimonial-card bg-green-50 rounded-2xl p-6 border border-green-100">
                                <div className="flex items-center gap-1 text-yellow-500 mb-4 text-lg">
                                    ★★★★★
                                </div>
                                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                                <div className="flex items-center gap-3">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                        <p className="text-sm text-green-600">{testimonial.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section ref={ctaRef} className="py-20 bg-gradient-to-br from-green-800 to-emerald-700">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="cta-content">
                        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">
                            Pronto para alcancar seus objetivos?
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Junte-se a mais de 10.000 atletas que confiam na Biovite
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                            <Link
                                to="/store"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-green-700 font-bold rounded-xl hover:shadow-xl hover:shadow-white/20 transition-all text-lg cursor-pointer hover:scale-105 transform"
                            >
                                🛒 Ir para a Loja
                            </Link>
                        </div>

                        <div className="flex items-center justify-center gap-6 text-green-100 text-sm flex-wrap">
                            <div className="flex items-center gap-2">
                                <span className="text-green-300">✓</span>
                                Frete Gratis acima de R$150
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-green-300">✓</span>
                                Parcelamento em ate 12x
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section ref={newsletterRef} id="contato" className="py-16 bg-gradient-to-br from-green-600 to-emerald-500">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="newsletter-content bg-white rounded-3xl p-8 lg:p-12 shadow-2xl">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                                Receba ofertas <span className="text-green-600">exclusivas</span>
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
                                className="flex-1 px-6 py-4 border border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-green-500/30 transition-all cursor-pointer hover:scale-105 transform">
                                Cadastrar
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-green-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-400 rounded-xl flex items-center justify-center">
                                    <span className="font-bold text-white text-xl">B</span>
                                </div>
                                <span className="font-bold text-xl">Biovite</span>
                            </div>
                            <p className="text-green-300 text-sm leading-relaxed">
                                Suplementos de alta qualidade para potencializar seus resultados de forma natural.
                            </p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Produtos</h4>
                            <ul className="space-y-2 text-green-300 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Proteinas</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pre-Treino</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Vitaminas</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Naturais</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Empresa</h4>
                            <ul className="space-y-2 text-green-300 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Sobre Nos</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Suporte</h4>
                            <ul className="space-y-2 text-green-300 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Rastrear Pedido</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Politica de Troca</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-green-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-green-400 text-sm">
                            © 2026 Biovite. Todos os direitos reservados.
                        </p>
                        <div className="flex items-center gap-4">
                            <span className="text-green-400 text-sm">🌱 Naturalmente potente</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
