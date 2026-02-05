import { Phone, Instagram, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-brand-mustard text-black py-10 px-6 mt-auto">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">HOLY DONA'S</h2>
                    <p className="font-medium">Las hamburguesas más sagradas de Argentina.</p>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 uppercase">Contacto</h3>
                    <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                            <Phone size={18} />
                            <span className="font-semibold">+54 9 280 457-7989</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <Instagram size={18} />
                            <a href="https://www.instagram.com/holy.donas/?hl=es-es" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">
                                @holy.donas
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin size={18} />
                            <span className="font-semibold">Trelew, Chubut, Argentina</span>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 uppercase">Horarios</h3>
                    <p className="font-semibold">Lunes a Domingo</p>
                    <p className="text-sm font-bold">19:00 - 00:00</p>
                </div>
            </div>
            <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-black/10 text-center text-sm font-bold">
                © {new Date().getFullYear()} HOLY DONA'S. Todos los derechos reservados.
            </div>
        </footer>
    );
};

export default Footer;
