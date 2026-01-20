import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, X, Flower, Star, ChevronRight, Menu, Check, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, Heart } from 'lucide-react';
import img1 from "./assets/img1.jpeg";
import img2 from "./assets/img2.jpeg";
import img3 from "./assets/img3.jpeg";
import img4 from "./assets/img4.jpeg";
import img5 from "./assets/img5.jpeg";
import img6 from "./assets/img6.jpeg";
import img7 from "./assets/img7.jpeg";
import img8 from "./assets/img8.jpeg";
import img9 from "./assets/img9.jpeg";
import img10 from "./assets/img10.jpeg";
import img11 from "./assets/img11.jpeg";

// --- Updated Mock Data with Categories and Rupee Pricing ---
const FLOWERS = [
  { id: 1, name: "अपराजिता", price: 3499, category: "Peonies", image: img1, color: "pink-400", desc: "Premium garden peonies in soft blush." },
  { id: 2, name: "धतूरा", price: 4999, category: "Roses", image: img2, color: "red-500", desc: "Deep red roses that speak of passion and love." },
  { id: 3, name: "भांग", price: 2199, category: "Lilies", image: img3, color: "pink-200", desc: "Elegant lilies mixed with seasonal greens." },
  { id: 4, name: "गेंदा", price: 1899, category: "Roses", image: img4, color: "orange-300", desc: "Cheerful tulips that brighten any room." },
  { id: 5, name: "अकवन माला", price: 4299, category: "Orchids", image: img5, color: "fuchsia-400", desc: "Long-lasting white and pink orchids." },
  { id: 6, name: "तुलसी", price: 2799, category: "All", image: img6, color: "pink-500", desc: "A wild, textured bouquet of field flowers." },
  { id: 7, name: "डूबी", price: 3299, category: "Roses", image: img7, color: "pink-300", desc: "Fresh spring flowers arranged with care." },
  { id: 8, name: "बेल पत्र", price: 3999, category: "Roses", image: img8, color: "white", desc: "Timeless white roses for elegant occasions." },
  { id: 9, name: "छोटा फूल", price: 2499, category: "All", image: img9, color: "yellow-400", desc: "Colorful mix of seasonal blooms." },
  { id: 10, name: "अकवन", price: 3199, category: "Peonies", image: img10, color: "pink-200", desc: "Soft pink peonies in full bloom." },
  { id: 11, name: "गुड़हल", price: 5499, category: "Orchids", image: img11, color: "purple-400", desc: "Premium orchid arrangement for special moments." },
];

const App = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle Navbar Background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter Logic
  const filteredFlowers = activeCategory === "All" 
    ? FLOWERS 
    : FLOWERS.filter(f => f.category === activeCategory);

  const addToCart = (flower) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === flower.id);
      if (existing) {
        return prev.map(item => item.id === flower.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...flower, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-pink-50 font-sans text-gray-800 selection:bg-pink-200">
      
      {/* --- Navbar --- */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <motion.div 
            whileHover={{ rotate: 12, scale: 1.1 }}
            className="p-2 bg-pink-500 rounded-full text-white"
          >
            <Flower size={24} />
          </motion.div>
          <span className="text-2xl font-serif font-bold text-pink-600 tracking-tight">Pushpanjurii</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-pink-900/70">
          {["Shop", "Occasions", "Subscriptions", "About"].map((item, idx) => (
            <motion.a 
              key={item}
              href="#" 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 + 0.3 }}
              whileHover={{ scale: 1.1, color: "#db2777" }}
              className="hover:text-pink-600 transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-4"
        >
          <motion.button 
            onClick={() => setIsCartOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-pink-600 text-white rounded-full shadow-lg shadow-pink-200 hover:bg-pink-700 transition-all flex items-center gap-2 relative"
          >
            <ShoppingCart size={20} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-white text-pink-600 text-xs font-bold px-1.5 py-0.5 rounded-full border-2 border-pink-600"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
            <span className="hidden sm:inline font-bold">₹{total.toLocaleString('en-IN')}</span>
          </motion.button>
        </motion.div>
      </motion.nav>

      {/* --- Hero Section --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-10 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-pink-100 rounded-full"
          />
        </div>

        <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 text-center md:text-left"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-block px-4 py-1.5 bg-pink-100 text-pink-600 rounded-full text-sm font-bold tracking-widest uppercase"
            >
              Fresh from Indian Gardens
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-6xl md:text-8xl font-serif font-black text-pink-900 leading-tight"
            >
              Gift Love with <br />
              <motion.span 
                animate={{ 
                  backgroundPosition: ["0%", "100%", "0%"]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-400 bg-[length:200%_auto]"
              >
                Pushpanjurii
              </motion.span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-xl text-pink-900/60 max-w-lg mx-auto md:mx-0"
            >
              Hand-picked, artistically arranged, and delivered fresh to your doorstep across India. Experience the poetry of petals.
            </motion.p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative group perspective-1000"
          >
            <motion.div 
              whileHover={{ rotate: 0, scale: 1.05 }}
              initial={{ rotate: 3 }}
              className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl"
            >
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
                src="https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&q=80&w=1000" 
                alt="Hero Flowers" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-900/40 to-transparent"></div>
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute bottom-6 left-6 p-4 bg-white/90 backdrop-blur rounded-xl shadow-lg border border-pink-50 max-w-[200px]"
              >
                <div className="flex gap-1 text-yellow-400 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <p className="text-xs font-bold text-pink-900">"The freshest roses in Mumbai!"</p>
                <p className="text-[10px] text-pink-500">- Ananya R.</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- Catalog Section --- */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 bg-white rounded-t-[4rem] shadow-inner"
      >
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div className="space-y-4">
              <h2 className="text-4xl font-serif font-bold text-pink-900">Seasonal Favorites</h2>
              <p className="text-pink-900/50">Explore our most loved arrangements of the week.</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
              {["All", "Roses", "Peonies", "Lilies", "Orchids"].map((cat, idx) => (
                <motion.button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-2 rounded-full whitespace-nowrap transition-all font-medium ${activeCategory === cat ? 'bg-pink-600 text-white shadow-lg shadow-pink-100' : 'bg-pink-50 text-pink-400 hover:bg-pink-100'}`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredFlowers.map((flower, idx) => (
                <motion.div 
                  key={flower.id}
                  layout
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                  transition={{ 
                    duration: 0.5,
                    delay: idx * 0.1,
                    layout: { duration: 0.3 }
                  }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative bg-pink-50/30 rounded-[2.5rem] p-4 transition-all hover:bg-white hover:shadow-2xl hover:shadow-pink-100 border border-transparent hover:border-pink-50"
                >
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-6"
                  >
                    <motion.img 
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      src={flower.image} 
                      alt={flower.name} 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <motion.button 
                        onClick={() => addToCart(flower)}
                        whileHover={{ scale: 1.05, y: -2, opacity: 1 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0.9 }}
                        className="w-full py-3 bg-pink-600 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-pink-700 cursor-pointer transition-opacity"
                      >
                        <Plus size={18} /> Add to Cart
                      </motion.button>
                    </div>
                  </motion.div>
                  
                  <div className="px-2 pb-2">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-pink-900 group-hover:text-pink-600 transition-colors">{flower.name}</h3>
                      <span className="text-xl font-black text-pink-600">₹{flower.price.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-sm text-pink-900/40 line-clamp-2">{flower.desc}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredFlowers.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-xl text-pink-300 italic">No arrangements found in this category currently.</p>
            </div>
          )}
        </div>
      </motion.section>

      {/* --- Why Choose Us --- */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 bg-pink-50 overflow-hidden"
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "Direct from Farms", desc: "We source directly from Ooty and Bangalore nurseries.", icon: <Check /> },
              { title: "Long-lasting Blooms", desc: "Special nutrition provided to keep flowers fresh for 7+ days.", icon: <Star /> },
              { title: "Pan-India Express", desc: "Same day delivery in major metros if ordered before noon.", icon: <ShoppingCart /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <motion.div 
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-pink-600 shadow-xl shadow-pink-100 mb-2"
                >
                  {item.icon}
                </motion.div>
                <h4 className="text-xl font-bold text-pink-900">{item.title}</h4>
                <p className="text-pink-900/50 max-w-[250px]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* --- Cart Drawer --- */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60]"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-pink-900/20 backdrop-blur-sm" 
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col"
            >
          <div className="p-6 flex items-center justify-between border-b border-pink-50">
            <h2 className="text-2xl font-serif font-bold text-pink-900 flex items-center gap-2">
              <ShoppingCart size={24} /> Your Bouquet
            </h2>
            <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-pink-50 rounded-full transition-colors">
              <X size={24} className="text-pink-400" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 text-pink-300"
              >
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                  className="w-24 h-24 bg-pink-50 rounded-full flex items-center justify-center"
                >
                  <Flower size={48} strokeWidth={1} />
                </motion.div>
                <p className="text-lg font-medium">Your cart is empty.<br/>Let's find some flowers!</p>
                <motion.button 
                  onClick={() => setIsCartOpen(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-pink-600 text-white rounded-full text-sm font-bold"
                >
                  Start Shopping
                </motion.button>
              </motion.div>
            ) : (
              <AnimatePresence>
                {cart.map((item, idx) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                    transition={{ delay: idx * 0.1 }}
                    layout
                    className="flex gap-4 group"
                  >
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-24 h-24 rounded-2xl overflow-hidden shadow-md"
                    >
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </motion.div>
                    <div className="flex-1 py-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-pink-900">{item.name}</h4>
                          <motion.button 
                            onClick={() => removeFromCart(item.id)}
                            whileHover={{ scale: 1.2, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-pink-300 hover:text-pink-600"
                          >
                            <X size={16} />
                          </motion.button>
                        </div>
                        <p className="text-sm font-bold text-pink-500">₹{item.price.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-pink-50 rounded-lg p-1">
                          <motion.button 
                            onClick={() => updateQuantity(item.id, -1)}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 hover:text-pink-600 transition-colors"
                          >
                            <Minus size={14} />
                          </motion.button>
                          <motion.span 
                            key={item.quantity}
                            initial={{ scale: 1.5 }}
                            animate={{ scale: 1 }}
                            className="w-8 text-center text-sm font-bold"
                          >
                            {item.quantity}
                          </motion.span>
                          <motion.button 
                            onClick={() => updateQuantity(item.id, 1)}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1 hover:text-pink-600 transition-colors"
                          >
                            <Plus size={14} />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {cart.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-pink-50 space-y-4"
            >
              <div className="space-y-2">
                <div className="flex justify-between text-pink-900/60">
                  <span>Subtotal</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-pink-900/60">
                  <span>Shipping</span>
                  <span className="text-pink-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-xl font-black text-pink-900 pt-2 border-t border-pink-200">
                  <span>Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <motion.button 
                onClick={() => setIsCheckingOut(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold shadow-xl shadow-pink-200 hover:bg-pink-700 transition-all flex items-center justify-center gap-2"
              >
                Checkout Now <ChevronRight size={20} />
              </motion.button>
            </motion.div>
          )}
            </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      {/* --- Checkout Modal Overlay --- */}
      <AnimatePresence>
        {isCheckingOut && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-pink-900/40 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setIsCheckingOut(false)}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl text-center space-y-6"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Check size={40} strokeWidth={3} />
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-serif font-black text-pink-900"
              >
                Order Placed!
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-pink-900/60"
              >
                Your beautiful arrangement from Pushpanjurii is being prepared with love.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-pink-50 p-6 rounded-2xl text-left"
              >
                <p className="text-xs uppercase font-bold text-pink-400 mb-2">Order Summary</p>
                {cart.map((item, idx) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="flex justify-between text-sm py-1"
                  >
                    <span className="text-pink-900">{item.name} x{item.quantity}</span>
                    <span className="font-bold text-pink-600">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </motion.div>
                ))}
              </motion.div>
              <motion.button 
                onClick={() => {
                  setCart([]);
                  setIsCheckingOut(false);
                  setIsCartOpen(false);
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold hover:bg-pink-700 transition-colors"
              >
                Back to Catalog
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Subscription Packages --- */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-20 w-64 h-64 bg-pink-300 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -30, 0],
              y: [0, -20, 0]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-rose-300 rounded-full blur-3xl"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="inline-block p-3 bg-pink-600 rounded-full mb-6"
            >
              <Flower size={32} className="text-white" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-pink-900 mb-4">
              Monthly Flower Subscriptions
            </h2>
            <p className="text-xl text-pink-700/70 max-w-2xl mx-auto mb-6">
              Choose your perfect monthly flower package and get fresh blooms delivered to your doorstep every month.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-pink-800">
              <p className="font-semibold">Contact Us:</p>
              <a href="tel:7838850888" className="hover:text-pink-600 transition-colors">7838850888</a>
              <span className="text-pink-400">|</span>
              <a href="tel:8054556766" className="hover:text-pink-600 transition-colors">8054556766</a>
            </div>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Package 1 - PRARTHANA DALIYA */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border-2 border-pink-100"
            >
              <div className="text-center mb-6">
                <div className="inline-block px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-bold mb-4">
                  PRARTHANA DALIYA
                </div>
                <h3 className="text-2xl font-bold text-pink-900 mb-3">प्रार्थना डालिया</h3>
                <p className="text-pink-600/70 text-sm mb-4">Traditional Flower Package</p>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-pink-800 mb-3">DALIYA CONTAINS:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">11 Marigold Flower (11 गेंदा फूल)</span>
                  </li>
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">1 Marigold Mala / Occasion Based Flower Mala (1 गेंदा माला)</span>
                  </li>
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">5 Hibiscus Flower (5 गुड़हल)</span>
                  </li>
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">5 Belpatra (5 बेल पत्र)</span>
                  </li>
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Dubhi (डूबी)</span>
                  </li>
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Tulsi (तुलसी)</span>
                  </li>
                  <li className="flex items-start gap-2 text-pink-800">
                    <Check size={18} className="text-pink-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Seasonal Flower as Chutta Flower (छोटा फूल)</span>
                  </li>
                </ul>
              </div>
              <motion.button
                onClick={() => addToCart({ id: 100, name: "PRARTHANA DALIYA Subscription", price: 199, category: "Subscription", image: img1 })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold shadow-lg hover:bg-pink-700 transition-all flex items-center justify-center gap-2"
              >
                Subscribe Now <ChevronRight size={18} />
              </motion.button>
            </motion.div>

            {/* Package 2 - AASTHA DALIYA */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="bg-gradient-to-br from-pink-600 to-rose-500 rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all border-4 border-pink-300 relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-yellow-400 text-pink-900 rounded-full text-xs font-black uppercase">
                Most Popular
              </div>
              <div className="text-center mb-6">
                <div className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-bold mb-4">
                  AASTHA DALIYA
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">आस्था डालिया</h3>
                <p className="text-pink-100 text-sm mb-4">Premium Flower Package</p>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-white mb-3">DALIYA CONTAINS:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-white">
                    <Check size={18} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-sm">8 Marigold Flower (8 गेंदा फूल)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check size={18} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-sm">3 Hibiscus Flower (3 गुड़हल)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check size={18} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-sm">5 Belpatra (5 बेल पत्र)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check size={18} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Dubhi (डूबी)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check size={18} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Tulsi (तुलसी)</span>
                  </li>
                  <li className="flex items-start gap-2 text-white">
                    <Check size={18} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Seasonal Flower as Chutta Flower (छोटा फूल)</span>
                  </li>
                </ul>
              </div>
              <motion.button
                onClick={() => addToCart({ id: 101, name: "AASTHA DALIYA Subscription", price: 299, category: "Subscription", image: img2 })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-4 bg-white text-pink-600 rounded-2xl font-bold shadow-xl hover:bg-pink-50 transition-all flex items-center justify-center gap-2"
              >
                Subscribe Now <ChevronRight size={18} />
              </motion.button>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto border-2 border-pink-200">
              <h4 className="text-xl font-bold text-pink-900 mb-3">PUSHPANJURII PRIVATE LIMITED</h4>
              <p className="text-pink-700 mb-4">For orders and inquiries, contact us:</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="tel:7838850888" className="px-6 py-2 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition-all">
                  📞 7838850888
                </a>
                <a href="tel:8054556766" className="px-6 py-2 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition-all">
                  📞 8054556766
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* --- Footer --- */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative bg-gradient-to-br from-pink-950 via-rose-950 to-pink-900 text-pink-100 overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div 
            animate={{ 
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              x: [0, -80, 0],
              y: [0, -40, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-0 left-0 w-80 h-80 bg-rose-500 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-6"
            >
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full text-white shadow-lg"
                >
                  <Flower size={24} />
                </motion.div>
                <span className="text-3xl font-serif font-bold text-white tracking-tight">Pushpanjurii</span>
              </motion.div>
              <p className="text-pink-200/80 max-w-md text-lg leading-relaxed">
                We bring the best of India's gardens to your doorstep. Every petal is a promise of joy, hand-picked with love and delivered fresh.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3 pt-4">
                <motion.a 
                  href="tel:7838850888"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-pink-200 hover:text-white transition-colors group"
                >
                  <div className="p-2 bg-pink-800/50 rounded-lg group-hover:bg-pink-700 transition-colors">
                    <Phone size={18} />
                  </div>
                  <span className="font-medium">7838850888</span>
                </motion.a>
                <motion.a 
                  href="tel:8054556766"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-pink-200 hover:text-white transition-colors group"
                >
                  <div className="p-2 bg-pink-800/50 rounded-lg group-hover:bg-pink-700 transition-colors">
                    <Phone size={18} />
                  </div>
                  <span className="font-medium">8054556766</span>
                </motion.a>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-pink-200 group"
                >
                  <div className="p-2 bg-pink-800/50 rounded-lg group-hover:bg-pink-700 transition-colors">
                    <MapPin size={18} />
                  </div>
                  <span className="font-medium">PUSHPANJURII PRIVATE LIMITED</span>
                </motion.div>
              </div>

              {/* Social Media */}
              <div className="pt-4">
                <p className="text-pink-300 mb-4 font-semibold">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, href: "#", color: "from-purple-500 to-pink-500" },
                    { icon: Facebook, href: "#", color: "from-blue-500 to-blue-600" },
                    { icon: Twitter, href: "#", color: "from-sky-400 to-sky-500" },
                    { icon: Youtube, href: "#", color: "from-red-500 to-red-600" }
                  ].map((social, idx) => (
                    <motion.a
                      key={idx}
                      href={social.href}
                      whileHover={{ scale: 1.15, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-3 bg-gradient-to-br ${social.color} rounded-xl text-white shadow-lg hover:shadow-xl transition-all`}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5"
            >
              <h5 className="font-bold text-white text-lg mb-6 flex items-center gap-2">
                <ChevronRight size={18} className="text-pink-400" />
                Quick Links
              </h5>
              <ul className="space-y-3">
                {["Our Story", "Bangalore Farms", "Contact Us", "About Us"].map((link, idx) => (
                  <motion.li 
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + 0.2 }}
                  >
                    <a 
                      href="#" 
                      className="flex items-center gap-2 text-pink-200/70 hover:text-pink-300 transition-colors group"
                    >
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      <span>{link}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-5"
            >
              <h5 className="font-bold text-white text-lg mb-6 flex items-center gap-2">
                <ChevronRight size={18} className="text-pink-400" />
                Support
              </h5>
              <ul className="space-y-3">
                {["Track Order", "Flower Care", "FAQs", "Terms & Privacy"].map((link, idx) => (
                  <motion.li 
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 + 0.3 }}
                  >
                    <a 
                      href="#" 
                      className="flex items-center gap-2 text-pink-200/70 hover:text-pink-300 transition-colors group"
                    >
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      <span>{link}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-12 mt-12 border-t border-pink-800/50"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-pink-200/60 text-sm flex items-center gap-2">
                Made with <Heart size={14} className="text-pink-400 fill-pink-400" /> in India
              </p>
              <p className="text-pink-200/60 text-sm">
                © 2024 <span className="text-pink-300 font-semibold">Pushpanjurii</span> Private Limited. All rights reserved.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(-5%); }
          50% { transform: translateY(5%); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}} />
    </div>
  );
};

export default App;