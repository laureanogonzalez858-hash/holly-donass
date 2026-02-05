import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import ImageModal from './components/ImageModal';
import { CartProvider, useCart } from './context/CartContext';

const products = [
  {
    name: "LA DE HUEVO",
    ingredients: "Simple beef, Bacon, Huevo frito, Cheddar",
    price: "22.000",
    promo: "2X",
    image: "/assets/menu/burger_huevo.jpg" // High Quality
  },
  {
    name: "LA CLÁSICA",
    ingredients: "Simple beef, Pepinillo, Lechuga, Cheddar, Cebolla morada",
    price: "22.000",
    promo: "2X",
    image: "/assets/menu/burger_classic.jpg" // High Quality
  },
  {
    name: "LA DOBLE BACON",
    ingredients: "Doble burger, Doble bacon, Doble cheddar",
    price: "24.000",
    promo: "2X",
    image: "/assets/menu/burger_doble.jpg"
  },
  {
    name: "LA GUACAMOLE",
    ingredients: "Simple beef, Guacamole, Cheddar, Nachos",
    price: "23.000",
    promo: "2X",
    image: "/assets/menu/burger_guacamole.jpg"
  },
  {
    name: "LA DE BASTONES",
    ingredients: "Doble burger, Bacon, Cheddar, Bastones",
    price: "26.000",
    promo: "2X",
    image: "/assets/menu/burger_bastones.jpg"
  },
  {
    name: "LA DOBLE HUEVO",
    ingredients: "Doble burger, Bacon, Cheddar, Huevo frito",
    price: "25.000",
    promo: "2X",
    image: "/assets/menu/burger_doble_huevo.jpg"
  },
  {
    name: "LA COMPLETA",
    ingredients: "Simple beef, Queso blanco, Bacon, Huevo frito, Lechuga, Tomate",
    price: "24.000",
    promo: "2X",
    image: "/assets/menu/burger_completa.jpg"
  }
];

const ProductCard: React.FC<{
  product: typeof products[0],
  onImageClick: (url: string) => void
}> = ({ product, onImageClick }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="card group overflow-hidden flex flex-col hover:border-brand-orange transition-all hover:shadow-2xl h-full pb-6">
      <div
        className="relative overflow-hidden cursor-zoom-in bg-white/50 rounded-xl mb-6 shadow-inner flex items-center justify-center p-2 min-h-[300px]"
        onClick={() => onImageClick(product.image)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-green-700 text-white font-bold px-3 py-1 rounded-md text-[10px] rotate-[-5deg] shadow-md border border-white/20 uppercase tracking-widest">
          LIMITED STOCK!
        </div>
        {product.promo && (
          <div className="absolute top-4 right-4 bg-brand-orange text-white font-black px-4 py-2 rounded-full text-xl shadow-lg border-2 border-white">
            {product.promo}
          </div>
        )}
      </div>
      <div className="px-1 flex flex-col flex-grow">
        <h3 className="text-3xl mb-2 font-oswald tracking-tight">{product.name}</h3>
        <p className="text-gray-600 mb-6 font-medium flex-grow italic">{product.ingredients}</p>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-3xl font-black text-brand-orange tracking-tighter">${product.price}</span>
          <button
            onClick={handleAdd}
            className={`px-6 py-2 rounded-lg font-bold transition-all uppercase tracking-wider ${added ? 'bg-green-600 text-white scale-105 shadow-md' : 'bg-black text-white hover:bg-brand-orange shadow-lg'
              }`}
          >
            {added ? '¡Agregado!' : 'Pedir'}
          </button>
        </div>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream">
      <Header onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-12">
        <section className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-brand-orange leading-tight">
            ¡LA BENDICIÓN <br className="hidden md:block" /> HECHA HAMBURGUESA!
          </h2>
          <p className="text-xl font-medium text-gray-700 max-w-2xl mx-auto mb-8">
            En Holy Dona's no hacemos comida rápida, hacemos arte sagrado.
            Probá nuestras burgers artesanales con los mejores ingredientes.
          </p>
          <a href="#menu" className="btn-primary text-xl px-12 py-4 inline-block">
            VER EL MENÚ
          </a>
        </section>

        {/* Product Grid */}
        <div id="menu" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              onImageClick={(url) => setSelectedImage(url)}
            />
          ))}
        </div>
      </main>

      <Footer />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <ImageModal
        imageUrl={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;
