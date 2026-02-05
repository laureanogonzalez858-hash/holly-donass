import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
    onOpenCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart }) => {
    const { totalItems } = useCart();

    return (
        <header className="bg-brand-orange text-white py-4 px-6 shadow-xl sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="text-4xl font-bold tracking-tighter">
                    HOLY DONA'S
                </h1>
                <div className="flex items-center gap-4">
                    <button
                        onClick={onOpenCart}
                        className="p-3 hover:bg-white/20 rounded-full transition-colors relative"
                    >
                        <ShoppingCart size={24} />
                        {totalItems > 0 && (
                            <span className="absolute top-0 right-0 bg-brand-mustard text-black text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-brand-orange animate-bounce">
                                {totalItems}
                            </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
