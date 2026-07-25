import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBag, Plus, Minus, ChevronRight, X, Trash2, Utensils, Facebook, MapPin, Loader2, Gift, Star, Heart, Coffee, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { fetchSheetData, submitSheetData, SheetDish, SheetCategory, SHEET_ID } from './services/googleSheets';
import { DEFAULT_MENU_DATA } from './data/menuData';
import { GlazieLogo } from './components/GlazieLogo';

// ==========================================
// 📋 CONFIGURACIÓN DE GLAZIE CAFETERÍA
// ==========================================
const RESTAURANTE_NAME = "Glazie Cafetería";
const RESTAURANTE_SLOGAN = "Café que te abraza";
const WHATSAPP_NUMBER = "51900000000"; // Reemplaza con tu número de WhatsApp con código de país
const FACEBOOK_URL = "https://facebook.com/glazie.cafeteria";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Glazie+Cafeteria";
const LOGO_FOOTER_PATH = "/logo.svg";
const MARQUEE_TEXT = "☕ BIENVENIDOS A GLAZIE CAFETERÍA • POSTRES CUCHAREABLES & COOKIES ARTESANALES • CAFÉ QUE TE ABRAZA • HAZ TU PEDIDO POR WHATSAPP ☕ ";
// ==========================================

const LOCAL_IMAGES: Record<string, string> = {
  "Chocofudge": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
  "Tres Leches": "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80",
  "Alfajor con Fresas": "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
  "Pie de Limón": "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80",
  "Vainilla con Manjar y Fresas": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
  "Cookie de Chocolate": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
  "Cookie Cookies & Cream": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
  "Cookie rellena de Fudge": "https://images.unsplash.com/photo-1607920592519-bab4d7db727d?auto=format&fit=crop&w=600&q=80",
  "Cookie rellena de Manjar": "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80",
  "Empanada de Jamón y Queso": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80",
  "Jugo Surtido": "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
  "Jugo de Piña": "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=600&q=80",
  "Jugo de Fresa con Leche": "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80",
  "Box de Alfajores Clásicos (10 unidades)": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
  "Box de Alfajores Bañados en Chocolate (10 unidades)": "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=600&q=80",
  "Box de Alfajores con Chispas de Chocolate (10 unidades)": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
  "Box Mixto (12 unidades)": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
  "Combo Dúo Glazie": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80",
  "Combo Empanada + Jugo": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80"
};

interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
  destacado?: boolean;
}

interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

interface CartItem {
  nombre: string;
  precio: string;
  cantidad: number;
}

export default function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // States for Birthday Form
  const [showBirthdayForm, setShowBirthdayForm] = useState(false);
  const [isSubmittingBirthday, setIsSubmittingBirthday] = useState(false);
  const [birthdaySuccess, setBirthdaySuccess] = useState(false);
  const [birthdayData, setBirthdayData] = useState({
    nombre: '',
    telefono: '',
    fechaNacimiento: '',
    distrito: '',
    correo: ''
  });

  // States for Review Form
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewData, setReviewData] = useState({
    estrellasMozo: 0,
    estrellasComida: 0,
    comentario: ''
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!SHEET_ID) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const [cats, dishes] = await Promise.all([
          fetchSheetData<SheetCategory>('Categorías'),
          fetchSheetData<SheetDish>('Platos')
        ]);

        if (cats.length === 0 && dishes.length === 0) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const formattedCategories: Category[] = cats.map(c => ({
          id: c.nombre.toLowerCase().replace(/\s+/g, '-'),
          nombre: c.nombre,
          items: dishes
            .filter(d => d.categoría === c.nombre)
            .map(d => ({
              nombre: d['nombre del plato'],
              descripcion: d.descripción,
              precio: d.precio,
              imagen: LOCAL_IMAGES[d['nombre del plato']] || d['URL de imagen'] || undefined
            }))
        }));

        setCategories(formattedCategories);
        if (formattedCategories.length > 0) {
          setActiveCategory(formattedCategories[0].id);
        }
      } catch (error) {
        console.error("Error loading data:", error);
        setCategories(DEFAULT_MENU_DATA);
        if (DEFAULT_MENU_DATA.length > 0) {
          setActiveCategory(DEFAULT_MENU_DATA[0].id);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.cantidad, 0), [cart]);

  const addToCart = (dish: Dish) => {
    setCart(prev => {
      const existing = prev.find(i => i.nombre === dish.nombre && i.precio === dish.precio);
      if (existing) {
        return prev.map(i =>
          (i.nombre === dish.nombre && i.precio === dish.precio)
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...prev, { nombre: dish.nombre, precio: dish.precio, cantidad: 1 }];
    });
  };

  const updateQuantity = (nombre: string, precio: string, delta: number) => {
    setCart(prev =>
      prev
        .map(i => {
          if (i.nombre === nombre && i.precio === precio) {
            const newQty = i.cantidad + delta;
            return newQty > 0 ? { ...i, cantidad: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => {
      const cleanPrice = item.precio.replace(/^[^\d,.]*/, '').replace(',', '.');
      const num = parseFloat(cleanPrice) || 0;
      return acc + num * item.cantidad;
    }, 0);
  };

  const sendToWhatsApp = () => {
    const total = calculateTotal();
    let message = `*Hola ${RESTAURANTE_NAME}, deseo realizar un pedido:*\n\n`;
    cart.forEach(item => {
      message += `• ${item.cantidad} x ${item.nombre} (${item.precio})\n`;
    });
    message += `\n*TOTAL: S/ ${total.toFixed(2)}*\n\n¡Gracias! ☕🍰`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = document.getElementById(`cat-${catId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBirthdaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingBirthday(true);
    const success = await submitSheetData('Cumpleaños', {
      timestamp: new Date().toLocaleString('es-PE'),
      nombre: birthdayData.nombre,
      telefono: birthdayData.telefono,
      fechaNacimiento: birthdayData.fechaNacimiento,
      distrito: birthdayData.distrito,
      correo: birthdayData.correo || 'No indicado'
    });
    
    setIsSubmittingBirthday(false);
    if (success) {
      setBirthdaySuccess(true);
      setTimeout(() => {
        setShowBirthdayForm(false);
        setBirthdaySuccess(false);
        setBirthdayData({ nombre: '', telefono: '', fechaNacimiento: '', distrito: '', correo: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tus datos. Por favor, inténtalo de nuevo.");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewData.estrellasMozo === 0 || reviewData.estrellasComida === 0) {
      alert("Por favor califica ambas opciones con estrellas.");
      return;
    }

    setIsSubmittingReview(true);
    const success = await submitSheetData('Reseñas', {
      timestamp: new Date().toLocaleString('es-PE'),
      estrellasMozo: reviewData.estrellasMozo,
      estrellasComida: reviewData.estrellasComida,
      comentario: reviewData.comentario || 'Sin comentarios'
    });
    
    setIsSubmittingReview(false);
    if (success) {
      setReviewSuccess(true);
      setTimeout(() => {
        setShowReviewForm(false);
        setReviewSuccess(false);
        setReviewData({ estrellasMozo: 0, estrellasComida: 0, comentario: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tu reseña. Por favor, inténtalo de nuevo.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#FDF8F3] px-6 text-center">
        <motion.div
          animate={{ scale: [0.95, 1.05, 0.95], rotate: [0, 2, -2, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="mb-4"
        >
          <GlazieLogo size={160} showSlogan={false} />
        </motion.div>
        <Loader2 className="w-8 h-8 text-[#3D2314] animate-spin mb-3" />
        <p className="font-slogan text-[#3D2314] font-bold tracking-widest uppercase text-xs">
          Preparando tu experiencia dulce... ☕🍰
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-[#FDF8F3] min-h-screen relative shadow-2xl overflow-hidden flex flex-col font-sans">
      
      {/* HEADER STICKY CON ESTILO GLAZIE */}
      <header className="sticky top-0 bg-[#FDF8F3]/95 backdrop-blur-md z-50 px-5 py-3 flex justify-between items-center border-b border-[#C47B49]/15 shadow-sm">
        <div className="flex items-center gap-3">
          <GlazieLogo size={42} showSlogan={false} />
          <div className="flex flex-col items-start">
            <h1 className="font-brand text-2xl text-[#3D2314] leading-none font-bold tracking-tight">Glazie</h1>
            <span className="font-slogan text-[9px] text-[#C47B49] font-bold tracking-[0.2em] uppercase mt-0.5">CAFETERÍA</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {FACEBOOK_URL && (
            <motion.a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.92 }}
              className="w-9 h-9 bg-[#3D2314]/5 rounded-full flex items-center justify-center text-[#3D2314] hover:bg-[#3D2314]/10 transition-colors"
            >
              <Facebook size={18} />
            </motion.a>
          )}
          {MAPS_URL && (
            <motion.a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.92 }}
              className="w-9 h-9 bg-[#3D2314]/5 rounded-full flex items-center justify-center text-[#3D2314] hover:bg-[#3D2314]/10 transition-colors"
            >
              <MapPin size={18} />
            </motion.a>
          )}
          <motion.div
            onClick={() => cartCount > 0 && setShowSummary(true)}
            whileTap={{ scale: 0.92 }}
            className="w-10 h-10 bg-[#3D2314] text-white rounded-full flex items-center justify-center relative cursor-pointer shadow-md shadow-[#3D2314]/20"
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-[#C47B49] text-white rounded-full text-[10px] font-bold flex items-center justify-center px-1 border-2 border-[#FDF8F3]">
                {cartCount}
              </span>
            )}
          </motion.div>
        </div>
      </header>

      {/* MARQUEE BANNER DE BIENVENIDA */}
      <div className="w-full bg-[#3D2314] py-2 overflow-hidden flex items-center border-b border-[#C47B49]/30">
        <div className="animate-marquee flex gap-6 text-[#FAF3E0] font-slogan font-bold text-[10.5px] tracking-[0.25em] uppercase whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center gap-2">
              <span>{MARQUEE_TEXT}</span>
            </span>
          ))}
        </div>
      </div>

      {/* HERO SECTION DE BRANDING CON LOGO COMPLETO */}
      <div className="px-5 pt-5 pb-3">
        <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-[#FAF3E0] via-[#FAF3E0]/80 to-[#FDF8F3] p-6 border border-[#C47B49]/20 shadow-sm flex flex-col items-center text-center">
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-2"
          >
            <GlazieLogo size={190} showSlogan={true} />
          </motion.div>

          <p className="font-dish text-xs text-[#3D2314]/80 max-w-[280px] leading-relaxed mt-1 font-medium">
            Postres cuchareables, cookies artesanales horneadas diariamente, alfajores y bebidas frescas.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <span className="bg-[#3D2314]/5 text-[#3D2314] text-[10px] font-bold px-3 py-1 rounded-full border border-[#3D2314]/10">
              🥄 Cuchareables
            </span>
            <span className="bg-[#C47B49]/10 text-[#C47B49] text-[10px] font-bold px-3 py-1 rounded-full border border-[#C47B49]/20">
              🍪 Cookies
            </span>
            <span className="bg-[#6B705C]/10 text-[#6B705C] text-[10px] font-bold px-3 py-1 rounded-full border border-[#6B705C]/20">
              🥟 Empanadas
            </span>
            <span className="bg-[#D49B58]/15 text-[#3D2314] text-[10px] font-bold px-3 py-1 rounded-full border border-[#D49B58]/30">
              📦 Boxes
            </span>
          </div>
        </div>
      </div>

      {/* BOTÓN PROMO CUMPLEAÑOS */}
      <div className="px-5 pt-2 pb-2">
        <motion.button 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.96 }}
          animate={{ 
            boxShadow: ["0px 0px 0px 0px rgba(196,123,73,0.4)", "0px 0px 18px 4px rgba(196,123,73,0)", "0px 0px 0px 0px rgba(196,123,73,0)"] 
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={() => setShowBirthdayForm(true)}
          className="w-full bg-gradient-to-r from-[#3D2314] via-[#4A2E1B] to-[#C47B49] text-white py-3.5 px-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-[11px] uppercase tracking-wider border border-[#D49B58]/40 relative overflow-hidden text-left shadow-md"
        >
          <div className="absolute inset-0 shimmer opacity-25 mix-blend-overlay"></div>
          <div className="w-8 h-8 rounded-full bg-[#FAF3E0]/20 flex items-center justify-center shrink-0 border border-white/30">
            <Gift size={18} className="text-[#FAF3E0] animate-bounce" />
          </div>
          <div className="flex flex-col">
            <span className="text-[#FAF3E0] font-extrabold text-[12px] flex items-center gap-1">
              ¡Celebra tu Cumpleaños en Glazie! 🍰🎉
            </span>
            <span className="text-white/80 text-[9.5px] font-normal normal-case">
              Déjanos tu fecha especial y recibe una sorpresa de cortesía. <span className="text-[#D49B58] font-bold underline">Regístrate aquí</span>
            </span>
          </div>
        </motion.button>
      </div>

      {/* NAVEGACIÓN POR CATEGORÍAS */}
      <div className="px-5 py-3 sticky top-[57px] bg-[#FDF8F3]/95 backdrop-blur-md z-40 border-b border-[#C47B49]/10">
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-[11.5px] font-category font-bold whitespace-nowrap transition-all duration-200 border
                ${activeCategory === cat.id
                  ? 'bg-[#3D2314] text-[#FAF3E0] border-[#3D2314] shadow-md shadow-[#3D2314]/20 scale-[1.02]'
                  : 'bg-white text-[#3D2314] border-[#C47B49]/20 hover:border-[#C47B49] hover:text-[#C47B49]'
                }`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* LISTADO DE PLATOS POR CATEGORÍA */}
      <main className="flex-1 overflow-y-auto pb-32 px-5 pt-4">
        {categories.map(cat => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-10 scroll-mt-28">
            
            {/* Header de Categoría */}
            <div className="mb-5 pt-2">
              <div className="flex items-center gap-2 mb-1">
                <Coffee className="text-[#C47B49] float-icon" size={20} />
                <h3 className="font-category font-bold text-[#3D2314] text-[22px] leading-tight tracking-wide category-underline">
                  {cat.nombre}
                </h3>
              </div>
            </div>

            {/* Grid de Platos */}
            <div className="grid grid-cols-2 gap-4">
              {cat.items.map((dish, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-[2rem] overflow-hidden flex flex-col shadow-sm border border-[#C47B49]/15 hover:border-[#C47B49]/40 hover:shadow-md transition-all duration-200 group"
                >
                  {/* Foto del producto */}
                  <div 
                    onClick={() => dish.imagen && setSelectedImage(dish.imagen)}
                    className="bg-[#FAF3E0] aspect-square flex items-center justify-center relative overflow-hidden cursor-pointer"
                  >
                    {dish.imagen ? (
                      <img 
                        src={dish.imagen} 
                        alt={dish.nombre}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-4 text-center">
                        <GlazieLogo size={60} showSlogan={false} />
                        <span className="font-brand text-xs text-[#3D2314] mt-1">Glazie</span>
                      </div>
                    )}

                    {dish.destacado && (
                      <span className="absolute top-2 left-2 bg-[#C47B49] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                        <Sparkles size={10} /> Favorito
                      </span>
                    )}
                  </div>
                  
                  {/* Contenido del plato */}
                  <div className="p-3.5 flex flex-col flex-1">
                    <h4 className="font-dish font-bold text-[#3D2314] text-[13px] leading-snug mb-1">
                      {dish.nombre}
                    </h4>
                    {dish.descripcion && (
                      <p className="text-[10px] text-gray-500 leading-tight mb-2 line-clamp-3 font-normal">
                        {dish.descripcion}
                      </p>
                    )}
                    
                    <div className="flex-1"></div>

                    {/* Precio y Botón Agregar */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-dashed border-gray-100">
                      <span className="font-dish font-extrabold text-[#3D2314] text-[15px]">
                        {dish.precio}
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.82 }}
                        onClick={() => addToCart(dish)}
                        className="w-8 h-8 bg-[#3D2314] text-white rounded-full flex items-center justify-center shadow-md shadow-[#3D2314]/20 hover:bg-[#C47B49] transition-colors shrink-0"
                      >
                        <Plus size={16} strokeWidth={2.5} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}

        {/* SECCIÓN DE RESEÑA */}
        <section className="mt-8 mb-4 border border-[#C47B49]/20 bg-[#FAF3E0]/60 rounded-3xl p-5 text-center shadow-sm">
          <div className="w-10 h-10 bg-[#3D2314] rounded-full flex items-center justify-center mx-auto mb-3 text-[#FAF3E0]">
            <Heart size={20} />
          </div>
          <h3 className="font-brand text-2xl text-[#3D2314] leading-tight mb-1">¿Cómo estuvo tu momento Glazie?</h3>
          <p className="text-[11px] text-gray-600 mb-4 px-4 leading-relaxed">
            Tu opinión nos ayuda a seguir brindándote el café y los postres más deliciosos.
          </p>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowReviewForm(true)}
            className="bg-[#3D2314] text-[#FAF3E0] px-6 py-3 rounded-2xl font-bold text-xs shadow-md shadow-[#3D2314]/20 flex items-center justify-center gap-2 mx-auto w-full uppercase tracking-wider hover:bg-[#C47B49] transition-colors"
          >
            <Star size={16} className="fill-[#FAF3E0]" />
            Dejar una reseña
          </motion.button>
        </section>

        {/* FOOTER GLAZIE */}
        <footer className="mt-10 pt-8 pb-10 border-t border-[#C47B49]/20 flex flex-col items-center justify-center text-center">
          <GlazieLogo size={140} showSlogan={true} />
          
          <p className="font-dish text-xs text-[#3D2314] font-semibold mt-3 max-w-[260px]">
            "Café que te abraza y postres que conquistan el corazón"
          </p>

          <p className="text-[11px] text-gray-400 font-medium mt-6">© 2026 Glazie Cafetería. Todos los derechos reservados.</p>
        </footer>

        {/* CREDITOS TYMA SOLUTIONS */}
        <div className="bg-[#3D2314] py-5 flex flex-col items-center justify-center rounded-2xl mt-4">
          <p className="text-[9px] font-bold tracking-[0.25em] uppercase mb-1 text-[#FAF3E0]/50">Digital Menu Experience</p>
          <motion.a 
            href="https://tymasolutions.lat/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-bold text-xs tracking-tight group cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-white group-hover:text-[#D49B58] transition-colors duration-200">Hecho por Tyma</span>
            <span className="text-[#D49B58] group-hover:text-white transition-colors duration-200">Solutions</span>
          </motion.a>
        </div>
      </main>

      {/* BARRA FLOTANTE DE RESUMEN DE CARRITO */}
      <AnimatePresence>
        {cartCount > 0 && !showSummary && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 w-full max-w-md p-4 z-40"
          >
            <div className="glass rounded-[2rem] p-4 flex items-center justify-between border border-white/60 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#3D2314] rounded-2xl flex items-center justify-center relative overflow-hidden shadow-md">
                  <div className="shimmer absolute inset-0 opacity-20"></div>
                  <ShoppingBag size={20} className="text-[#FAF3E0]" />
                </div>
                <div>
                  <p className="text-[9.5px] font-bold text-[#C47B49] uppercase tracking-widest">Tu Pedido</p>
                  <p className="font-bold text-[#3D2314] text-base">{cartCount} {cartCount === 1 ? 'Producto' : 'Productos'}</p>
                </div>
              </div>
              <button
                onClick={() => setShowSummary(true)}
                className="bg-[#3D2314] text-[#FAF3E0] px-5 py-3 rounded-2xl flex items-center gap-2 shadow-lg shadow-[#3D2314]/30 font-bold text-xs uppercase tracking-wider hover:bg-[#C47B49] transition-colors"
              >
                Ver Pedido
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL DETALLE DE PEDIDO */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-end justify-center p-0"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-[#FDF8F3] w-full max-w-md rounded-t-[3rem] p-6 max-h-[85vh] overflow-y-auto border-t border-[#C47B49]/30"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-[#3D2314]" size={22} />
                  <h2 className="font-brand text-3xl text-[#3D2314]">Mi Pedido</h2>
                </div>
                <button
                  onClick={() => setShowSummary(false)}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                >
                  <X size={18} className="text-gray-600" />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div
                    key={`${item.nombre}-${item.precio}`}
                    className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#C47B49]/15 shadow-sm"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-dish font-bold text-[#3D2314] text-xs truncate">{item.nombre}</h4>
                      <p className="font-dish text-xs text-[#C47B49] font-extrabold mt-0.5">{item.precio}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 bg-[#FAF3E0] px-2.5 py-1.5 rounded-xl border border-[#C47B49]/20">
                      <button onClick={() => updateQuantity(item.nombre, item.precio, -1)} className="text-[#3D2314]">
                        <Minus size={14} />
                      </button>
                      <span className="font-dish font-bold text-xs w-4 text-center text-[#3D2314]">{item.cantidad}</span>
                      <button onClick={() => updateQuantity(item.nombre, item.precio, 1)} className="text-[#3D2314]">
                        <Plus size={14} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => updateQuantity(item.nombre, item.precio, -item.cantidad)}
                      className="text-red-400 p-1 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-[#C47B49]/30 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-dish text-base font-bold text-[#3D2314]">Total a pagar</h3>
                  <h3 className="font-dish text-xl font-extrabold text-[#3D2314]">S/ {calculateTotal().toFixed(2)}</h3>
                </div>
              </div>

              <button
                onClick={sendToWhatsApp}
                className="w-full bg-[#25D366] text-white py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 hover:scale-[1.01] transition-transform font-bold text-sm uppercase tracking-wider"
              >
                Enviar Pedido por WhatsApp
                <ChevronRight size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL VISOR DE IMÁGENES DE PLATOS */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              src={selectedImage}
              alt="Plato Glazie ampliado"
              className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL FORMULARIO DE CUMPLEAÑOS */}
      <AnimatePresence>
        {showBirthdayForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FDF8F3] w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-[#C47B49]/30"
            >
              <button
                onClick={() => setShowBirthdayForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X size={16} className="text-gray-500" />
              </button>

              <div className="flex flex-col items-center text-center mb-5 mt-1">
                <div className="w-12 h-12 bg-[#FAF3E0] rounded-full flex items-center justify-center mb-2 border border-[#C47B49]/30">
                  <Gift size={24} className="text-[#C47B49]" />
                </div>
                <h2 className="font-brand text-3xl text-[#3D2314] leading-none mb-1">¡Tu Cumpleaños!</h2>
                <p className="text-xs text-gray-600">Regístrate para recibir un detalle especial en tu día.</p>
              </div>

              {birthdaySuccess ? (
                <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-center text-xs font-bold border border-green-200">
                  ¡Gracias! Tus datos han sido guardados con éxito. 🍰
                </div>
              ) : (
                <form onSubmit={handleBirthdaySubmit} className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-[#3D2314] uppercase ml-1">Nombre Completo</label>
                    <input required type="text" value={birthdayData.nombre} onChange={e => setBirthdayData({...birthdayData, nombre: e.target.value})} className="w-full bg-white border border-[#C47B49]/20 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#3D2314] transition-colors" placeholder="Ej. Ana García" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#3D2314] uppercase ml-1">Teléfono WhatsApp</label>
                    <input required type="tel" minLength={9} maxLength={11} pattern="[0-9]*" value={birthdayData.telefono} onChange={e => {
                      const val = e.target.value.replace(/\D/g, '');
                      setBirthdayData({...birthdayData, telefono: val});
                    }} className="w-full bg-white border border-[#C47B49]/20 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#3D2314] transition-colors" placeholder="Ej. 987654321" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#3D2314] uppercase ml-1">Fecha de Nacimiento</label>
                    <input required type="date" value={birthdayData.fechaNacimiento} onChange={e => setBirthdayData({...birthdayData, fechaNacimiento: e.target.value})} className="w-full bg-white border border-[#C47B49]/20 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#3D2314] transition-colors text-gray-700" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#3D2314] uppercase ml-1">Distrito</label>
                    <input required type="text" value={birthdayData.distrito} onChange={e => setBirthdayData({...birthdayData, distrito: e.target.value})} className="w-full bg-white border border-[#C47B49]/20 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#3D2314] transition-colors" placeholder="Ej. Miraflores" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-[#3D2314] uppercase ml-1">Correo (Opcional)</label>
                    <input type="email" value={birthdayData.correo} onChange={e => setBirthdayData({...birthdayData, correo: e.target.value})} className="w-full bg-white border border-[#C47B49]/20 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-[#3D2314] transition-colors" placeholder="correo@ejemplo.com" />
                  </div>
                  
                  <button disabled={isSubmittingBirthday} type="submit" className="w-full bg-[#3D2314] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md shadow-[#3D2314]/20 mt-2 disabled:opacity-70 flex justify-center items-center hover:bg-[#C47B49] transition-colors">
                    {isSubmittingBirthday ? <Loader2 size={16} className="animate-spin" /> : "Guardar mis datos"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL FORMULARIO DE RESEÑA */}
      <AnimatePresence>
        {showReviewForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FDF8F3] w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-[#C47B49]/30"
            >
              <button
                onClick={() => setShowReviewForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X size={16} className="text-gray-500" />
              </button>

              <div className="flex flex-col items-center text-center mb-4 mt-1">
                <div className="w-12 h-12 bg-[#FAF3E0] rounded-full flex items-center justify-center mb-2 border border-[#C47B49]/30">
                  <Star size={24} className="text-[#3D2314] fill-[#3D2314]" />
                </div>
                <h2 className="font-brand text-3xl text-[#3D2314] leading-none mb-1">¡Califica tu experiencia!</h2>
                <p className="text-xs text-gray-600">Ayúdanos a brindarte siempre lo mejor.</p>
              </div>

              {reviewSuccess ? (
                <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-center text-xs font-bold border border-green-200">
                  ¡Muchas gracias por tus comentarios! Nos inspiran a mejorar. ☕❤️
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  <div className="bg-white p-3.5 rounded-2xl border border-[#C47B49]/20 flex flex-col items-center">
                    <p className="text-xs font-bold text-[#3D2314] mb-2">Atención del Personal</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasMozo: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={26} className={reviewData.estrellasMozo >= star ? "text-amber-500 fill-amber-500" : "text-gray-200"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-[#C47B49]/20 flex flex-col items-center">
                    <p className="text-xs font-bold text-[#3D2314] mb-2">Sabor de Postres y Bebidas</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasComida: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={26} className={reviewData.estrellasComida >= star ? "text-amber-500 fill-amber-500" : "text-gray-200"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#3D2314] uppercase ml-1">Comentario (Opcional)</label>
                    <textarea 
                      rows={3} 
                      value={reviewData.comentario} 
                      onChange={e => setReviewData({...reviewData, comentario: e.target.value})} 
                      className="w-full bg-white border border-[#C47B49]/20 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#3D2314] transition-colors resize-none mt-1" 
                      placeholder="¿Qué fue lo que más te gustó?..." 
                    />
                  </div>
                  
                  <button disabled={isSubmittingReview} type="submit" className="w-full bg-[#3D2314] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md shadow-[#3D2314]/20 mt-2 disabled:opacity-70 flex justify-center items-center hover:bg-[#C47B49] transition-colors">
                    {isSubmittingReview ? <Loader2 size={16} className="animate-spin" /> : "Enviar Reseña"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
