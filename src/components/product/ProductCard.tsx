import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../../types';
import { formatPrice } from '../../data/products';

interface ProductCardProps {
    product: Product;
    onAddToCart?: (product: Product) => void;
    index?: number;
}

export function ProductCard({ product, onAddToCart, index = 0 }: ProductCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="card group cursor-pointer"
        >
            {/* Image */}
            <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Offer Badge */}
                {product.isOffer && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-2 left-2 badge-offer"
                    >
                        Em oferta
                    </motion.span>
                )}

                {/* Discount Badge */}
                {product.discount && (
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        -{product.discount}%
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="space-y-2">
                <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-biovite-700 transition-colors">
                    {product.name}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-1">
                    {product.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                    <span className="font-display font-bold text-xl text-biovite-700">
                        {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>

                {/* Stock */}
                <p className="text-xs text-gray-400">
                    {product.stock} em estoque
                </p>

                {/* Add to Cart Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onAddToCart?.(product)}
                    className="w-full mt-2 flex items-center justify-center gap-2 btn-primary py-2.5 text-sm"
                >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Adicionar ao carrinho</span>
                </motion.button>
            </div>
        </motion.div>
    );
}
