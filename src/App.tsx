import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Car, 
  Droplets, 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  ChevronDown,
  CheckCircle2,
  Menu,
  X,
  Star,
  Zap,
  Wrench,
  ArrowUpRight,
  Award,
  Shield,
  Clock4
} from "lucide-react";
import { useState, useRef } from "react";

const SERVICE_CATEGORIES = [
  {
    id: "packages",
    name: "Detailing Packages",
    services: [
      {
        title: "Signature Detail",
        price: "From $200",
        description: "Essential exterior and interior care for maintaining your vehicle's pristine condition.",
        features: ["Wheel Deep Clean", "Glass Clarity Treatment", "Premium Spray Sealant (2-3 Months)", "Tire Conditioning"],
        icon: <Sparkles className="w-6 h-6" />
      },
      {
        title: "Exclusive Detail",
        price: "From $350",
        tag: "Most Popular",
        description: "Our signature transformation. A deep restorative process for a complete showroom reset.",
        features: ["All Signature Services", "Clay Bar Decontamination", "Iron Fallout Treatment", "6-Month Protection"],
        icon: <Award className="w-6 h-6" />
      },
      {
        title: "Interior Reset",
        price: "From $200",
        description: "Total cabin rejuvenation focused on hygiene, odor removal, and surface protection.",
        features: ["Deep Multi-stage Vacuum", "Vapor Steam Sanitization", "Ozone Odor Treatment", "UV Surface Protection", "Leather Conditioning"],
        icon: <Car className="w-6 h-6" />
      }
    ]
  },
  {
    id: "ceramic",
    name: "Ceramic Coatings",
    description: "Professional Installation • Extreme Gloss • Long-Term Paint Protection • Hydrophobic Finish",
    services: [
      {
        title: "1 Year Protection",
        price: "From $700",
        description: "Entry-level ceramic protection for incredible gloss and ease of maintenance.",
        icon: <ShieldCheck className="w-6 h-6" />
      },
      {
        title: "3-5 Year Elite",
        price: "From $1300",
        description: "Dual-layer protection including a 2-step paint correction for a flawless finish.",
        icon: <ShieldCheck className="w-6 h-6" />
      },
      {
        title: "7-10 Year Ultimate",
        price: "From $1600",
        description: "The pinnacle of paint protection. Includes full multi-stage correction.",
        icon: <ShieldCheck className="w-6 h-6" />
      }
    ]
  }
];

const ADD_ONS = [
  { title: "Engine Bay Detail", price: "$75" },
  { title: "Headlight Restoration", price: "$75" },
  { title: "Pet Hair Removal", price: "$60" },
  { title: "Shampoo Extraction", price: "$90" },
  { title: "Undercarriage Wash", price: "$60" },
  { title: "Trim Restoration", price: "$100" }
];

const GALLERY_IMAGES = [
  "/gallery-1.PNG",
  "/gallery-2.PNG",
  "/gallery-3.PNG",
  "/gallery-4.PNG",
  "/gallery-5.PNG",
  "/gallery-6.PNG",
  "/gallery-7.PNG"
];

const MARQUEE_ITEMS = [
  "SIGNATURE DETAIL", "EXCLUSIVE DETAIL", "CERAMIC COATING", "INTERIOR RESET", 
  "ENGINE BAY DETAIL", "HEADLIGHT RESTORATION", "TRIM RESTORATION"
];

const REVIEWS = [
  {
    name: "Zach L",
    role: "Truck Owner",
    text: "My truck was shining rite away... interior was spotless... smelled good again awesome gift idea.",
    location: "Elverson, PA"
  },
  {
    name: "Kevin K",
    role: "Car Owner",
    text: "True professionals. Made my wife's 15 year old car look brand new inside and out.",
    location: "Morgantown, PA"
  },
  {
    name: "Sarah M",
    role: "SUV Owner",
    text: "The ceramic coating is incredible. Water just beads off and the shine is better than when I bought it.",
    location: "Honey Brook, PA"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen selection:bg-red-500/30 mesh-gradient overflow-x-hidden bg-white text-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between h-24 items-center">
            <div className="flex items-center cursor-pointer">
              <span className="text-3xl font-display font-black tracking-tighter uppercase text-slate-950">
                CKSUDZ<span className="text-red-600">LLC</span>
              </span>
            </div>
            
            <div className="hidden lg:flex items-center gap-12">
              <div className="relative group">
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-xs font-bold uppercase tracking-[0.2em] hover:text-red-600 transition-colors flex items-center gap-2"
                >
                  Services
                  <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                </motion.button>
                
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 w-64 backdrop-blur-xl bg-white/90">
                    <div className="space-y-4">
                      {[
                        { name: "Detailing Packages", href: "#packages" },
                        { name: "Ceramic Coatings", href: "#ceramic" },
                        { name: "Premium Add-ons", href: "#addons" },
                        { name: "Recent Results", href: "#gallery" }
                      ].map((subItem) => (
                        <a 
                          key={subItem.name}
                          href={subItem.href}
                          className="block text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-600 transition-colors"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {[
                { name: "About", href: "#reviews" },
                { name: "FAQ", href: "#faq" }
              ].map((item) => (
                <motion.a 
                  key={item.name}
                  href={item.href} 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-xs font-bold uppercase tracking-[0.2em] hover:text-red-600 transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full" />
                </motion.a>
              ))}
              <motion.a 
                href="#contact" 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-red-600 hover:bg-red-700 px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] text-white"
              >
                Book Now
              </motion.a>
            </div>

            <button 
              className="lg:hidden p-3 glass rounded-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6 text-red-600" /> : <Menu className="w-6 h-6 text-red-600" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed inset-x-0 bottom-0 top-[96px] bg-white z-[60] p-6 sm:p-8 space-y-6 sm:space-y-8 lg:hidden overflow-y-auto shadow-2xl border-t border-slate-100"
        >
          {[
            { 
              name: "Services", 
              href: "#services",
              subItems: [
                { name: "Detailing Packages", href: "#packages" },
                { name: "Ceramic Coatings", href: "#ceramic" },
                { name: "Premium Add-ons", href: "#addons" },
                { name: "Recent Results", href: "#gallery" }
              ]
            },
            { name: "About", href: "#reviews" },
            { name: "FAQ", href: "#faq" }
          ].map((item) => (
            <div key={item.name} className="space-y-3 sm:space-y-4">
              <a 
                href={item.href} 
                className="block text-3xl sm:text-5xl font-display font-black uppercase tracking-tighter text-slate-950"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
              {item.subItems && (
                <div className="flex flex-col gap-3 sm:gap-4 pl-4 border-l-4 border-red-600">
                  {item.subItems.map(sub => (
                    <a 
                      key={sub.name}
                      href={sub.href}
                      className="text-lg sm:text-xl font-display font-black uppercase text-slate-500 hover:text-red-600 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {sub.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a 
            href="#contact" 
            className="block w-full bg-red-600 text-center py-4 sm:py-6 rounded-2xl text-lg sm:text-2xl font-black uppercase tracking-widest text-white hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
            onClick={() => setIsMenuOpen(false)}
          >
            Book Now
          </a>
        </motion.div>
      )}

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />
        </div>

        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full flex flex-col items-center text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full"
          >
            <div className="flex items-center justify-center gap-4 mb-8 lg:mb-12">
              <div className="h-px w-8 lg:w-12 bg-red-600" />
              <span className="micro-label text-[8px] lg:text-[10px]">
                MOBILE DETAILING IN ELVERSON, PA
              </span>
              <div className="h-px w-8 lg:w-12 bg-red-600" />
            </div>
            
            <h1 className="text-[clamp(3rem,12vw,6rem)] lg:text-[clamp(5rem,10vw,10rem)] xl:text-[clamp(6rem,9vw,12rem)] font-display font-black leading-[0.85] tracking-tight uppercase mb-8 lg:mb-12 text-slate-950">
              BEYOND <br />
              <span className="text-gradient">DETAIL</span> <br />
              <span className="relative inline-block">
                REFINED
                <motion.span 
                  style={{ opacity }}
                  className="absolute -top-8 -right-8 lg:-top-16 lg:-right-16 text-[clamp(2rem,5vw,4rem)] text-outline select-none pointer-events-none serif-italic lowercase"
                >
                  sudz
                </motion.span>
              </span>
            </h1>

            <div className="flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 lg:gap-6 w-full sm:w-auto max-w-sm sm:max-w-none">
                <a href="#contact" className="px-6 py-4 sm:px-8 sm:py-4 lg:px-12 lg:py-6 bg-red-600 hover:bg-red-700 rounded-full text-base sm:text-lg lg:text-xl font-black uppercase tracking-widest transition-all shadow-2xl shadow-red-500/40 flex items-center justify-center gap-3 group text-white relative overflow-hidden w-full sm:w-auto">
                  <span className="relative z-10 flex items-center gap-3">
                    Book Now <ArrowUpRight className="w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                    animate={{ translateX: ["100%", "-100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                </a>
                <a href="#services" className="px-6 py-4 sm:px-8 sm:py-4 lg:px-12 lg:py-6 glass hover:bg-slate-100 rounded-full text-base sm:text-lg lg:text-xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 text-slate-950 w-full sm:w-auto">
                  Services
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Marquee Section - Positioned at bottom of Hero */}
        <div className="absolute bottom-0 w-full py-8 lg:py-12 bg-red-600 overflow-hidden border-t-4 border-white -rotate-1 scale-105 z-20 shadow-2xl translate-y-4 lg:translate-y-6">
          <div className="flex whitespace-nowrap animate-marquee py-2">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <div key={i} className="flex items-center gap-8 lg:gap-12 mx-8 lg:mx-12">
                <span className="text-3xl lg:text-6xl font-display font-black text-white uppercase tracking-tighter italic opacity-90">
                  {item}
                </span>
                <div className="w-2 h-2 lg:w-3 lg:h-3 bg-white rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section Reworked */}
      <section id="services" className="py-32 relative bg-slate-50/50 overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col items-center text-center mb-24 max-w-4xl mx-auto">
            <span className="micro-label mb-6 block">The Menu • Mobile Detailing in Elverson, PA</span>
            <h2 className="text-6xl lg:text-8xl font-display font-black uppercase leading-[0.85] tracking-tight text-slate-950 mb-8">
              CURATED <br />
              <span className="text-red-600 serif-italic">Excellence</span>
            </h2>
            <p className="text-slate-600 text-xl leading-relaxed font-quicksand">
              Precision-engineered detailing packages and state-of-the-art protection systems for the modern enthusiast.
            </p>
          </div>

          <div className="space-y-32">
            {SERVICE_CATEGORIES.map((category, catIdx) => (
              <div key={category.name} id={category.id} className="relative scroll-mt-32">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 mb-12">
                  <h3 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black uppercase text-slate-950">
                    {category.name}
                  </h3>
                  <div className="h-px w-full bg-slate-200" />
                </div>

                {category.description && (
                  <div className="mb-12 flex flex-wrap gap-x-12 gap-y-6">
                    {category.description.split(' • ').map((feature, i) => (
                      <div key={feature} className="flex flex-col gap-1">
                        <span className="text-sm font-display font-black uppercase text-slate-900 tracking-tight">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                  {category.services.map((service, index) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`group relative p-6 sm:p-8 lg:p-12 rounded-[2rem] sm:rounded-[2.5rem] bg-white border border-slate-200 hover:border-red-500/50 transition-all duration-500 flex flex-col ${
                        service.tag === 'Most Popular' ? 'shadow-2xl shadow-red-500/5 lg:scale-[1.02] border-red-100' : 'shadow-sm'
                      }`}
                    >
                      {service.tag && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-red-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/40">
                          {service.tag}
                        </div>
                      )}
                      
                      <div className="flex justify-between items-start mb-8">
                        <div className="w-14 h-14 bg-red-600/5 rounded-2xl flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                          {service.icon}
                        </div>
                        <span className="text-xl font-display font-black uppercase text-red-600">
                          {service.price}
                        </span>
                      </div>
                      
                      <h4 className="text-3xl font-display font-black uppercase mb-4 tracking-tight text-slate-950">
                        {service.title}
                      </h4>
                      
                      <p className="text-slate-500 text-base leading-relaxed mb-8 font-quicksand">
                        {service.description}
                      </p>
                      
                      {service.features && service.features.length > 0 && (
                        <div className="mt-auto space-y-4">
                          <div className="h-px w-8 bg-red-600/20" />
                          <ul className="space-y-3">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-600/30" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {/* Add-ons Reworked - Dark Theme with Maximum Visibility */}
            <div id="addons" className="bg-slate-950 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12 lg:p-20 relative overflow-hidden group shadow-2xl scroll-mt-32">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
              
              <div className="relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24">
                <div className="lg:w-1/3">
                  <span className="micro-label text-red-500 mb-6 block">Micro-Enhancements</span>
                  <h3 className="text-3xl sm:text-5xl lg:text-7xl font-display font-black uppercase text-white leading-[0.9] tracking-tighter mb-8">
                    PREMIUM <br />
                    <span className="serif-italic text-red-500 lowercase tracking-normal">Add-ons</span>
                  </h3>
                  <p className="text-slate-400 text-lg font-quicksand leading-relaxed">
                    Targeted precision treatments to elevate any package. Focused care for specific areas.
                  </p>
                </div>

                <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ADD_ONS.map((addon, i) => (
                    <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 group/item">
                      <div className="flex-1 min-w-0 pr-4">
                        <span className="text-sm font-display font-black uppercase tracking-[0.1em] text-slate-200 leading-tight">
                          {addon.title}
                        </span>
                      </div>
                      <div className="flex-shrink-0">
                        <span className="inline-block bg-white text-red-600 font-mono font-black text-lg px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                          {addon.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Image Gallery */}
            <div id="gallery" className="pt-32 scroll-mt-32">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                <div className="max-w-2xl">
                  <span className="micro-label text-red-600 mb-6 block">Our Portfolio</span>
                  <h3 className="text-4xl lg:text-7xl font-display font-black uppercase text-slate-950 leading-[0.9] tracking-tighter">
                    RECENT <br />
                    <span className="serif-italic text-red-600 lowercase tracking-normal">Results</span>
                  </h3>
                  <p className="text-slate-500 text-lg mt-8 font-quicksand">
                    Every project is treated with a surgical eye for detail. Browse our recent work below.
                  </p>
                </div>
              </div>

              <div className="relative h-[300px] sm:h-[450px] lg:h-[750px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden group shadow-2xl bg-slate-950">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={galleryIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    {/* Blurred Background Layer for "Filling" the box on wider/contained images */}
                    {galleryIndex === 5 && (
                      <img 
                        src={GALLERY_IMAGES[galleryIndex]} 
                        className="absolute inset-0 w-full h-full object-cover blur-3xl scale-125 opacity-100"
                        alt=""
                      />
                    )}
                    <img
                      src={GALLERY_IMAGES[galleryIndex]}
                      className={`absolute inset-0 w-full h-full ${galleryIndex === 5 ? 'object-contain' : 'object-cover'}`}
                      alt="Detailing result"
                    />
                  </motion.div>
                </AnimatePresence>
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />

                {/* Overlaid Navigation Arrows */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 sm:px-8 z-10 pointer-events-none">
                  <button 
                    onClick={() => setGalleryIndex(prev => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1))}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full glass border border-white/20 flex items-center justify-center hover:bg-white hover:text-red-600 transition-all group pointer-events-auto backdrop-blur-xl bg-white/10 text-white"
                  >
                    <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 group-hover:-translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => setGalleryIndex(prev => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1))}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full glass border border-white/20 flex items-center justify-center hover:bg-white hover:text-red-600 transition-all group pointer-events-auto backdrop-blur-xl bg-white/10 text-white"
                  >
                    <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:bottom-12 sm:right-12 pointer-events-none">
                  <div className="flex gap-2">
                    {GALLERY_IMAGES.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === galleryIndex ? 'w-8 bg-red-600' : 'w-2 bg-white/40'}`} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section Removed */}

      {/* Real Results - Reworked as a Masonry/Bento Grid */}
      <section id="reviews" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="micro-label mb-6 block">Client Testimonials • Mobile Detailing in Elverson, PA</span>
              <h2 className="text-4xl sm:text-7xl lg:text-9xl font-display font-black uppercase leading-[0.85] tracking-tight text-slate-950">
                REAL RESULTS <br />
                <span className="text-red-600 serif-italic">MADE HAPPEN</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-6 sm:p-10 lg:p-12 rounded-[2rem] sm:rounded-[3rem] border border-slate-100 flex flex-col justify-between group transition-all duration-500 ${
                  index === 1 ? 'bg-slate-950 text-white lg:scale-105 shadow-2xl z-10' : 'bg-[#fcfcfc] hover:bg-white hover:shadow-xl'
                }`}
              >
                <div>
                  <div className="flex gap-1 mb-8">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-4 h-4 fill-current ${index === 1 ? 'text-red-500' : 'text-red-600'}`} />
                    ))}
                  </div>
                  <p className={`text-2xl italic leading-relaxed mb-12 font-serif ${index === 1 ? 'text-slate-200' : 'text-slate-600'}`}>
                    "{review.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl transition-transform group-hover:rotate-6 ${
                    index === 1 ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-950'
                  }`}>
                    {review.name[0]}
                  </div>
                  <div>
                    <p className={`font-display font-black uppercase tracking-tight ${index === 1 ? 'text-white' : 'text-slate-950'}`}>
                      {review.name}
                    </p>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${index === 1 ? 'text-slate-400' : 'text-slate-400'}`}>
                      {review.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Essentials - Reworked as a Technical Grid */}
      <section id="faq" className="py-32 bg-[#fcfcfc] border-t border-slate-100">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-24">
            <div className="lg:col-span-4">
              <span className="micro-label mb-6 block">Common Questions • Mobile Detailing in Elverson, PA</span>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black uppercase tracking-tight text-slate-950 mb-8 font-black uppercase mb-4 tracking-tight text-slate-950">
                THE <br />
                <span className="text-red-600 serif-italic">Essentials</span>
              </h2>
              <p className="text-slate-500 font-quicksand leading-relaxed">
                Technical details and logistical information regarding our mobile detailing operations.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
                {[
                  { 
                    q: "How much does a detail cost?", 
                    a: "Our average comprehensive detail is about $300. Pricing varies based on vehicle size and condition. We provide transparent, upfront quotes for every job." 
                  },
                  { 
                    q: "Where do you provide services?", 
                    a: "We serve Elverson and all surrounding areas within a 30-minute radius. We can come to your home, office, or you can drop off your vehicle with us." 
                  },
                  { 
                    q: "What are your working hours?", 
                    a: "We operate Monday through Friday, 8:30 AM to 5:00 PM. All services are strictly by appointment to ensure every vehicle gets our undivided attention." 
                  }
                ].map((faq, i) => (
                  <div key={i} className="bg-white p-6 sm:p-10 lg:p-12 group hover:bg-slate-50 transition-colors">
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                      <span className="font-mono text-sm text-red-600 font-bold opacity-50">0{i + 1}</span>
                      <div className="space-y-6">
                        <h3 className="text-2xl font-display font-black uppercase tracking-tight text-slate-950 group-hover:text-red-600 transition-colors">
                          {faq.q}
                        </h3>
                        <p className="text-slate-600 font-quicksand leading-relaxed text-lg max-w-2xl">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px] opacity-20" />
        
        <div className="max-w-4xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <span className="micro-label mb-6 block">Ready to Shine? • Mobile Detailing in Elverson, PA</span>
            <h2 className="text-4xl sm:text-6xl lg:text-8xl font-display font-black uppercase tracking-tight text-slate-950 mb-6 sm:mb-8">
              BOOK <span className="text-red-600 serif-italic">Now</span>
            </h2>
            <p className="text-xl text-slate-600 font-quicksand font-medium max-w-2xl mx-auto">
              Fill out the form below and we'll get back to you within 24 hours to confirm your appointment.
            </p>
          </div>

          <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10 lg:p-16 shadow-2xl border border-slate-200">
            <form className="space-y-6 sm:space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-2">Your Name</label>
                  <input type="text" className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 sm:px-8 sm:py-5 focus:outline-none focus:border-red-500 focus:bg-white transition-all font-bold text-slate-950" placeholder="John Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-2">Phone Number</label>
                  <input type="tel" className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 sm:px-8 sm:py-5 focus:outline-none focus:border-red-500 focus:bg-white transition-all font-bold text-slate-950" placeholder="(484) 354-1758" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-2">Service Type</label>
                  <select className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 sm:px-8 sm:py-5 focus:outline-none focus:border-red-500 focus:bg-white transition-all font-bold appearance-none cursor-pointer text-slate-950">
                    <option>Signature Detail</option>
                    <option>Exclusive Detail</option>
                    <option>Interior Reset</option>
                    <option>Ceramic Coating Package</option>
                    <option>Add-on / Custom</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-2">Preferred Date</label>
                  <input type="date" className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 sm:px-8 sm:py-5 focus:outline-none focus:border-red-500 focus:bg-white transition-all font-bold text-slate-950" />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 ml-2">Message (Optional)</label>
                <textarea className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-4 sm:px-8 sm:py-5 focus:outline-none focus:border-red-500 focus:bg-white transition-all font-bold h-32 resize-none text-slate-950" placeholder="Tell us about your vehicle..."></textarea>
              </div>

              <button type="submit" className="w-full py-5 sm:py-6 bg-red-600 hover:bg-red-700 rounded-2xl text-base sm:text-xl font-black uppercase tracking-widest transition-all shadow-xl shadow-red-600/20 text-white flex items-center justify-center gap-4 group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-4">
                  Request Appointment <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                  animate={{ translateX: ["100%", "-100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </button>
            </form>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600">
                <Phone className="w-7 h-7" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Call or Text</p>
              <a href="tel:4843541758" className="text-xl font-display font-black text-slate-950 hover:text-red-600 transition-colors">(484) 354-1758</a>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600">
                <Mail className="w-7 h-7" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Email Us</p>
              <a href="mailto:cksudzmobiledetail@gmail.com" className="text-lg font-display font-black text-slate-950 hover:text-red-600 transition-colors break-all">cksudzmobiledetail@gmail.com</a>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600">
                <MapPin className="w-7 h-7" />
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-400">Service Area</p>
              <p className="text-xl font-display font-black text-slate-950 uppercase">Elverson & Beyond</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-slate-200 bg-white">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-8">
                <span className="text-3xl font-display font-black tracking-tighter uppercase text-slate-950">
                  CKSUDZ<span className="text-red-600">LLC</span>
                </span>
              </div>
              <p className="text-xl text-slate-600 font-quicksand font-medium max-w-md mb-8">
                Providing Elverson and surrounding areas with premium mobile detailing and ceramic coating services. Excellence in every detail.
              </p>
              <p className="text-red-600 font-black uppercase tracking-widest text-xs mb-8">Mobile Detailing in Elverson, PA</p>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-red-600 mb-8">Quick Links</h4>
              <ul className="space-y-4">
                {["Services", "About", "FAQ", "Contact"].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-lg font-bold text-slate-600 hover:text-red-600 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-red-600 mb-8">Service Area</h4>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm font-bold text-slate-500 uppercase tracking-widest">
                <li>Elverson</li>
                <li>Morgantown</li>
                <li>Honey Brook</li>
                <li>Glenmoore</li>
                <li>Pottstown</li>
                <li>Reading</li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-slate-200">
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} CKSUDZLLC. All rights reserved.
            </p>
            <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-slate-500">
              <a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-red-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}