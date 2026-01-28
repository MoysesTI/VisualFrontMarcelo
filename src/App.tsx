import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { StorePage } from './pages/StorePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminPage } from './pages/AdminPage';
import { CustomerDrawer } from './components/layout/CustomerDrawer';
import { Product, CartItem } from './types';
import { mockCustomer } from './data/products';

function App() {
    const navigate = useNavigate();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleAddToCart = (product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const handleUpdateQuantity = (id: string, quantity: number) => {
        setCart(prevCart =>
            prevCart.map(item =>
                item.id === id ? { ...item, quantity } : item
            )
        );
    };

    const handleRemoveFromCart = (id: string) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    const handleCartClick = () => {
        navigate('/cart');
    };

    const handleProfileClick = () => {
        setIsProfileOpen(true);
    };

    const handleCheckout = () => {
        navigate('/checkout');
    };

    return (
        <>
            <Routes>
                {/* Landing Page - Pagina inicial */}
                <Route path="/" element={<LandingPage />} />

                {/* Store Page - Loja com produtos */}
                <Route
                    path="/store"
                    element={
                        <StorePage
                            cart={cart}
                            onAddToCart={handleAddToCart}
                            onCartClick={handleCartClick}
                            onProfileClick={handleProfileClick}
                        />
                    }
                />
                <Route
                    path="/cart"
                    element={
                        <CartPage
                            cart={cart}
                            onUpdateQuantity={handleUpdateQuantity}
                            onRemove={handleRemoveFromCart}
                            onProfileClick={handleProfileClick}
                            onCheckout={handleCheckout}
                        />
                    }
                />
                <Route
                    path="/checkout"
                    element={
                        <CheckoutPage
                            cart={cart}
                            onProfileClick={handleProfileClick}
                        />
                    }
                />
                <Route path="/admin/*" element={<AdminPage />} />
            </Routes>

            {/* Customer Profile Drawer */}
            <CustomerDrawer
                isOpen={isProfileOpen}
                onClose={() => setIsProfileOpen(false)}
                customer={mockCustomer}
            />
        </>
    );
}

export default App;
