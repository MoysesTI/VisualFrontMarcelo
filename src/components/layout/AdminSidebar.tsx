import { motion } from 'framer-motion';
import {
    Package,
    Grid3X3,
    Clock,
    Zap,
    Settings,
    LogOut
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
    { icon: Package, label: 'Produtos', path: '/admin' },
    { icon: Grid3X3, label: 'Categorias', path: '/admin/categories' },
    { icon: Clock, label: 'Historico\nde vendas', path: '/admin/sales-history' },
    { icon: Zap, label: 'Acoes em\nmassa', path: '/admin/bulk-actions' },
    { icon: Settings, label: 'Configs', path: '/admin/settings' },
];

export function AdminSidebar() {
    const location = useLocation();

    return (
        <aside className="w-24 bg-white border-r border-gray-100 min-h-screen flex flex-col items-center py-4">
            {/* Logo */}
            <div className="mb-8">
                <Link to="/" className="flex items-center gap-2 shrink-0">
                    <span className="font-display font-bold text-xl text-biovite-800 hidden sm:block">
                        Logo
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 w-full">
                <ul className="space-y-2">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path ||
                            (item.path === '/admin' && location.pathname === '/admin');

                        return (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={`flex flex-col items-center gap-1 py-3 px-2 transition-colors relative group ${isActive
                                        ? 'text-blue-600 bg-blue-50'
                                        : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="sidebar-indicator"
                                            className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r"
                                        />
                                    )}
                                    <item.icon className="w-5 h-5" />
                                    <span className="text-xs text-center leading-tight whitespace-pre-line">{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Logout */}
            <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors py-3 w-full hover:bg-blue-50">
                <LogOut className="w-5 h-5" />
                <span className="text-xs">Sair</span>
            </button>
        </aside>
    );
}
