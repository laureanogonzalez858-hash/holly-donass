import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Send, Trash2 } from 'lucide-react';

interface CartModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
    const { cart, addToCart, removeFromCart, totalPrice, clearCart } = useCart();
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        payment: 'Efectivo'
    });

    if (!isOpen) return null;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSendOrder = () => {
        if (!formData.name || !formData.address) {
            alert("Por favor completá tu nombre y dirección.");
            return;
        }

        if (cart.length === 0) {
            alert("El carrito está vacío.");
            return;
        }

        const orderLines = cart.map(item => `${item.quantity}x ${item.name} ($${item.price})`).join('\n');
        const totalFormatted = new Intl.NumberFormat('es-AR').format(totalPrice);

        const message = `👋 Hola Holy Dona's! Quiero hacer un pedido:
🛒 RESUMEN:
${orderLines}

💰 TOTAL: $${totalFormatted}

📍 DATOS DE ENVÍO:
Nombre: ${formData.name}
Dirección: ${formData.address}
Pago: ${formData.payment}`;

        const whatsappUrl = `https://wa.me/5492804577989?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Slider */}
            <div className="relative w-full max-w-md bg-brand-cream h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                <div className="bg-brand-orange text-white p-6 flex justify-between items-center">
                    <h2 className="text-3xl font-bold">TU CARRITO</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-grow overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-xl font-bold text-gray-500">¿Aún no pecaste?<br />¡Pedite algo sagrado!</p>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-4">
                                {cart.map((item) => (
                                    <div key={item.name} className="flex gap-4 bg-white p-3 rounded-xl shadow-sm border border-orange-100">
                                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                                        <div className="flex-grow">
                                            <h4 className="font-bold text-lg leading-tight">{item.name}</h4>
                                            <p className="text-brand-orange font-bold">${item.price}</p>
                                            <div className="flex items-center gap-3 mt-2">
                                                <button
                                                    onClick={() => removeFromCart(item.name)}
                                                    className="bg-gray-100 p-1 rounded-md hover:bg-gray-200"
                                                >
                                                    <Minus size={16} />
                                                </button>
                                                <span className="font-bold">{item.quantity}</span>
                                                <button
                                                    onClick={() => addToCart(item)}
                                                    className="bg-gray-100 p-1 rounded-md hover:bg-gray-200"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-orange-200 pt-6 space-y-4">
                                <h3 className="text-xl font-bold uppercase tracking-tight">Datos de Envío</h3>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Tu Nombre"
                                        className="w-full p-3 rounded-xl border border-orange-200 focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Dirección (Trelew)"
                                        className="w-full p-3 rounded-xl border border-orange-200 focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    />
                                    <select
                                        name="payment"
                                        className="w-full p-3 rounded-xl border border-orange-200 focus:outline-none focus:ring-2 focus:ring-brand-orange bg-white outline-none"
                                        value={formData.payment}
                                        onChange={handleInputChange}
                                    >
                                        <option value="Efectivo">Efectivo</option>
                                        <option value="Transferencia/MP">Transferencia / Mercado Pago</option>
                                    </select>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="p-6 bg-white border-t border-orange-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-xl font-bold text-gray-600">TOTAL:</span>
                            <span className="text-4xl font-black text-brand-orange">
                                ${new Intl.NumberFormat('es-AR').format(totalPrice)}
                            </span>
                        </div>
                        <button
                            onClick={handleSendOrder}
                            className="w-full bg-green-600 text-white p-4 rounded-xl flex items-center justify-center gap-3 font-bold text-xl hover:bg-green-700 transition-colors shadow-lg active:scale-95"
                        >
                            <Send size={24} />
                            ENVIAR PEDIDO
                        </button>
                        <button
                            onClick={clearCart}
                            className="w-full mt-3 text-red-500 font-bold text-sm flex items-center justify-center gap-1 hover:underline"
                        >
                            <Trash2 size={14} /> Vaciar carrito
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartModal;
