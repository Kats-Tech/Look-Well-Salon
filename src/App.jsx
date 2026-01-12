import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, MapPin, Instagram, Facebook, Star, 
  Scissors, Sparkles, User, Palette, Calendar, Clock,
  ArrowRight, CheckCircle, Mail, Gem, Heart, Crown, 
  ChevronRight, ChevronLeft, Check, Loader
} from 'lucide-react';

/* --- ASSETS & DATA --- */

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2574&auto=format&fit=crop", 
  bridal_feature: "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&q=80&w=800",
  groom_feature: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
  hair: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
  makeup: "https://images.unsplash.com/photo-1487412947132-26c25fc496a7?auto=format&fit=crop&q=80&w=800",
  facial: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
  barber: "https://images.unsplash.com/photo-1503951914875-befbb7135952?auto=format&fit=crop&q=80&w=800",
  nails: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
  interior: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=80&w=800"
};

const CONTACT_INFO = {
  phone: "+91 99969 89090",
  address: "Near Sham Churi Bhandar, Lakkar Market, Bhatia Nagar, Tohana",
  email: "contact@lookwellsalon.com",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2172.5091822038607!2d75.89736158889276!3d29.7143714232922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3911977dbfd4a557%3A0xadc7d380f93e6104!2sLook%20well%20Unisex%20Salon-HD%2FSilicon%20Bridal%20Makeup%2FSmoothening%2FKeratin%2FNail%20Art%2FHair%20Spa%20in%20Tohana!5e1!3m2!1sen!2sin!4v1768225243956!5m2!1sen!2sin"
};

const SERVICES_DATA = {
  "Bridal & Makeup": {
    icon: <Crown className="w-5 h-5" />,
    items: [
      "HD & Silicon Bridal Makeup",
      "Airbrush Makeup",
      "Engagement & Reception Looks",
      "Pre-Bridal Packages",
      "Saree & Lehenga Draping",
      "Party Makeup (Basic/Advanced)"
    ],
    image: IMAGES.makeup
  },
  "Hair Couture": {
    icon: <Scissors className="w-5 h-5" />,
    items: [
      "Creative Haircuts & Styling",
      "Keratin & Smoothening",
      "Rebonding & Botox Treatment",
      "Global Color & Balayage",
      "Nano-Plastia Treatment",
      "Hair Spa & Detox"
    ],
    image: IMAGES.hair
  },
  "Advanced Skin": {
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      "Hydra Facial (7-Step)",
      "O3+ & Whitening Facials",
      "Chemical Peels & Polishing",
      "Anti-Aging Treatments",
      "Detan & Pigmentation Cure",
      "Under-eye Therapy"
    ],
    image: IMAGES.facial
  },
  "Nail Studio": {
    icon: <Gem className="w-5 h-5" />,
    items: [
      "Gel & Acrylic Extensions",
      "3D Nail Art",
      "Ombre & French Tips",
      "Gel Manicure & Pedicure",
      "Nail Strengthening"
    ],
    image: IMAGES.nails
  },
  "Men's Grooming": {
    icon: <User className="w-5 h-5" />,
    items: [
      "Luxury Shave & Beard Spa",
      "Trending Haircuts & Fades",
      "Hair Color & Highlights",
      "Groom Makeup Packages",
      "Detan & Cleanup"
    ],
    image: IMAGES.barber
  }
};

/* --- CUSTOM COMPONENTS --- */

// Custom Logo Component
const BrandLogo = ({ className = "h-12" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative w-12 h-12 flex items-center justify-center">
      {/* Decorative box */}
      <div className="absolute inset-0 border-2 border-yellow-500 transform rotate-45 rounded-sm opacity-80"></div>
      <div className="absolute inset-0 border border-white/20 transform rotate-45 rounded-sm scale-90"></div>
      {/* Monogram */}
      <span className="relative z-10 font-serif text-xl font-bold text-white tracking-tighter">
        L<span className="text-yellow-500">W</span>
      </span>
    </div>
    <div className="flex flex-col">
      <span className="font-serif text-xl md:text-2xl font-bold text-white tracking-widest leading-none">
        LOOK <span className="text-yellow-500">WELL</span>
      </span>
      <span className="text-[9px] md:text-[10px] uppercase tracking-[0.35em] text-zinc-400 mt-1">
        Luxury Salon
      </span>
    </div>
  </div>
);

const SectionTitle = ({ title, subtitle, centered = true, light = false }) => (
  <div className={`mb-16 ${centered ? 'text-center' : 'text-left'} relative z-10`}>
    <div className={`inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border ${light ? 'border-zinc-800 bg-white/5' : 'border-yellow-500/30 bg-yellow-500/10'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${light ? 'bg-zinc-500' : 'bg-yellow-500'}`}></span>
      <span className={`text-xs font-medium tracking-widest uppercase ${light ? 'text-zinc-500' : 'text-yellow-500'}`}>{subtitle}</span>
    </div>
    <h2 className={`text-4xl md:text-6xl font-serif font-bold ${light ? 'text-zinc-900' : 'text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500'} leading-tight`}>
      {title}
    </h2>
    {centered && <div className="h-1 w-24 bg-gradient-to-r from-transparent via-yellow-600 to-transparent mt-6 mx-auto opacity-70"></div>}
  </div>
);

const Button = ({ children, variant = 'primary', className = "", onClick, ...props }) => {
  const baseStyle = "px-8 py-4 rounded-sm transition-all duration-500 font-medium tracking-widest text-xs uppercase relative overflow-hidden group";
  
  const variants = {
    primary: "bg-gradient-to-r from-yellow-600 to-yellow-500 text-black hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]",
    outline: "border border-white/20 text-white hover:bg-white hover:text-black backdrop-blur-sm",
    white: "bg-white text-black hover:bg-zinc-200"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      {variant === 'primary' && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>}
    </button>
  );
};

/* --- BOOKING MODAL COMPONENT --- */

const BookingModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    service: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset when closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setFormData({ category: '', service: '', date: '', time: '', name: '', phone: '' });
      }, 300);
    }
  }, [isOpen]);

  const timeSlots = [
    "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", 
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM"
  ];

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4); // Success step
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-zinc-900 border border-yellow-500/20 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-zinc-950">
          <div>
            <h3 className="text-xl font-serif font-bold text-white">Book Appointment</h3>
            <p className="text-xs text-zinc-400 uppercase tracking-widest mt-1">Step {step} of 3</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
          
          {/* STEP 1: Select Service */}
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-sm font-medium text-yellow-500 uppercase tracking-wider">Select Category</label>
                <div className="grid md:grid-cols-2 gap-3">
                  {Object.keys(SERVICES_DATA).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFormData({...formData, category: cat, service: ''})}
                      className={`p-4 rounded-xl border text-left transition-all flex items-center gap-3 ${
                        formData.category === cat 
                          ? 'bg-yellow-600 border-yellow-600 text-white' 
                          : 'bg-zinc-800/50 border-white/5 text-zinc-400 hover:border-yellow-500/50 hover:text-zinc-200'
                      }`}
                    >
                      <span className={formData.category === cat ? 'text-white' : 'text-yellow-600'}>
                        {SERVICES_DATA[cat].icon}
                      </span>
                      <span className="font-medium">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              {formData.category && (
                <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2">
                  <label className="text-sm font-medium text-yellow-500 uppercase tracking-wider">Select Specific Service</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full bg-zinc-950 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                  >
                    <option value="">-- Choose a service --</option>
                    {SERVICES_DATA[formData.category].items.map((item, i) => (
                      <option key={i} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Date & Time */}
          {step === 2 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="space-y-2">
                <label className="text-sm font-medium text-yellow-500 uppercase tracking-wider flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Pick a Date
                </label>
                <input 
                  type="date" 
                  className="w-full bg-zinc-950 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-yellow-500 transition-colors [color-scheme:dark]"
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  value={formData.date}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-yellow-500 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Pick a Time Slot
                </label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setFormData({...formData, time: slot})}
                      className={`py-2 px-1 rounded-lg text-sm transition-all border ${
                        formData.time === slot 
                          ? 'bg-yellow-600 border-yellow-600 text-white' 
                          : 'bg-zinc-800/50 border-white/5 text-zinc-400 hover:border-yellow-500/50 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Details & Confirm */}
          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
               <div className="p-4 bg-white/5 rounded-lg border border-white/5 mb-6">
                 <h4 className="text-white font-serif mb-2 border-b border-white/10 pb-2">Booking Summary</h4>
                 <div className="text-sm text-zinc-400 space-y-1">
                   <p><span className="text-yellow-500">Service:</span> {formData.service} ({formData.category})</p>
                   <p><span className="text-yellow-500">When:</span> {formData.date} at {formData.time}</p>
                 </div>
               </div>

               <div className="space-y-4">
                 <div>
                   <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Your Name</label>
                   <input 
                     type="text" 
                     placeholder="Enter your full name"
                     className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                     value={formData.name}
                     onChange={(e) => setFormData({...formData, name: e.target.value})}
                   />
                 </div>
                 <div>
                   <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Phone Number</label>
                   <input 
                     type="tel" 
                     placeholder="+91 XXXXX XXXXX"
                     className="w-full bg-zinc-950 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-yellow-500 transition-colors"
                     value={formData.phone}
                     onChange={(e) => setFormData({...formData, phone: e.target.value})}
                   />
                 </div>
               </div>
            </div>
          )}

          {/* STEP 4: Success */}
          {step === 4 && (
            <div className="flex flex-col items-center justify-center py-10 animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-6">
                <Check className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Booking Confirmed!</h3>
              <p className="text-zinc-400 text-center max-w-sm mb-8">
                Thank you, <span className="text-white font-medium">{formData.name}</span>. Your appointment for <span className="text-yellow-500">{formData.service}</span> is set for <span className="text-white">{formData.date}</span> at <span className="text-white">{formData.time}</span>.
              </p>
              <Button onClick={onClose} variant="primary">Done</Button>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        {step < 4 && (
          <div className="p-6 bg-zinc-950 border-t border-white/5 flex justify-between">
            {step > 1 ? (
              <button 
                onClick={handleBack} 
                className="px-6 py-3 text-zinc-400 hover:text-white transition-colors text-sm font-medium flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : <div></div>}

            <button
              onClick={step === 3 ? handleSubmit : handleNext}
              disabled={
                (step === 1 && !formData.service) ||
                (step === 2 && (!formData.date || !formData.time)) ||
                (step === 3 && (!formData.name || !formData.phone)) ||
                isSubmitting
              }
              className={`px-8 py-3 rounded-lg font-medium tracking-wide flex items-center gap-2 transition-all ${
                (step === 1 && !formData.service) || (step === 2 && (!formData.date || !formData.time)) || (step === 3 && (!formData.name || !formData.phone))
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  : 'bg-yellow-600 hover:bg-yellow-500 text-white shadow-lg shadow-yellow-600/20'
              }`}
            >
              {isSubmitting ? <Loader className="w-4 h-4 animate-spin" /> : null}
              {step === 3 ? (isSubmitting ? 'Confirming...' : 'Confirm Booking') : 'Continue'}
              {!isSubmitting && step !== 3 && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Bridal & Makeup");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black font-sans text-zinc-100 selection:bg-yellow-500/30 selection:text-black">
      
      {/* --- BOOKING MODAL --- */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />

      {/* --- NAVIGATION --- */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-500 border-b ${
          isScrolled 
            ? 'bg-black/90 backdrop-blur-xl border-white/10 py-3' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <BrandLogo className="transform scale-90 md:scale-100" />

          <div className="hidden lg:flex items-center space-x-10">
            {['Home', 'Bridal', 'Services', 'Gallery', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-yellow-500 transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-2 text-white/80 hover:text-yellow-500 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium tracking-wider">{CONTACT_INFO.phone}</span>
            </a>
            <Button onClick={() => setIsBookingOpen(true)} className="px-6 py-2">Book Now</Button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-white p-2">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-zinc-800 p-8 lg:hidden flex flex-col space-y-6 animate-in slide-in-from-top-5 min-h-[50vh]">
            {['Home', 'Bridal', 'Services', 'Gallery', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-yellow-500"
              >
                {item}
              </a>
            ))}
            <div className="pt-6 border-t border-zinc-800">
               <Button onClick={() => { setIsMenuOpen(false); setIsBookingOpen(true); }} className="w-full">Book Appointment</Button>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image with Parallax-like feel */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Royal Bride" 
            className="w-full h-full object-cover object-top opacity-80 scale-105 animate-pulse-slow" 
            style={{ animationDuration: '20s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-6 pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 border border-yellow-500/30 rounded-full bg-black/40 backdrop-blur-md animate-fade-in-up">
              <Crown className="w-4 h-4 text-yellow-500" />
              <span className="text-xs font-bold tracking-[0.2em] text-yellow-100 uppercase">
                Tohana's #1 Luxury Salon
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold text-white mb-8 leading-[0.9] animate-fade-in-up delay-100">
              The Art of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-700">
                Bridal Luxury
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-300 mb-12 max-w-xl leading-relaxed animate-fade-in-up delay-200 border-l-2 border-yellow-500 pl-6">
              Specializing in HD & Silicon Bridal Makeup. Where we transform your wedding dreams into breathtaking reality.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 animate-fade-in-up delay-300">
              <Button onClick={() => setIsBookingOpen(true)}>
                Book Appointment
              </Button>
              <Button variant="outline" onClick={() => window.location.href='#gallery'}>
                View Gallery
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-[10px] uppercase tracking-widest text-zinc-400">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-yellow-500 to-transparent"></div>
        </div>
      </section>

      {/* --- BRIDAL SHOWCASE (New Dedicated Section) --- */}
      <section id="bridal" className="py-24 bg-black relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-900/20 pointer-events-none" />
        
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Content */}
            <div className="order-2 lg:order-1">
              <SectionTitle 
                title="The Royal Bride" 
                subtitle="Signature Service" 
                centered={false} 
              />
              <p className="text-zinc-400 leading-relaxed mb-8 text-lg">
                Your wedding day is a once-in-a-lifetime moment. At Look Well, we don't just apply makeup; we craft an emotion. using premium international brands like 
                <span className="text-white font-serif italic mx-1">NARS, Huda Beauty, MAC, and Chanel</span>.
              </p>
              
              <div className="space-y-6 mb-10">
                {[
                  { title: "HD & Silicon Makeup", desc: "Flawless, camera-ready finish that lasts 16+ hours." },
                  { title: "Pre-Bridal Dermatology", desc: "Advanced skin prep weeks before your big day." },
                  { title: "Luxury Draping & Styling", desc: "Complete attire management for the perfect look." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-yellow-500/30 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-yellow-900/20 flex items-center justify-center flex-shrink-0 text-yellow-500">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-serif text-lg mb-1">{item.title}</h4>
                      <p className="text-zinc-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="white" onClick={() => setIsBookingOpen(true)}>Book Consultation</Button>
            </div>

            {/* Visuals */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative z-10 rounded-t-full rounded-b-[200px] overflow-hidden border-[8px] border-white/5 h-[600px] group">
                <img 
                  src={IMAGES.bridal_feature} 
                  alt="Bride" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-10">
                  <div>
                    <div className="text-yellow-400 text-lg font-serif italic mb-2">Real Bride</div>
                    <div className="text-white text-2xl font-bold">Priya & Ankit</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Decoration */}
              <div className="absolute -bottom-10 -left-10 w-48 h-48 border border-yellow-500/20 rounded-full flex items-center justify-center bg-black animate-spin-slow">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">1000+</div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-500">Brides Styled</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- SERVICES MENU --- */}
      <section id="services" className="py-24 relative overflow-hidden bg-zinc-950">
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle 
            title="Curated Services" 
            subtitle="Excellence in every detail" 
          />

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Sidebar Menu */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {Object.keys(SERVICES_DATA).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`group flex items-center justify-between p-6 rounded-xl transition-all duration-300 text-left border ${
                    activeTab === tab 
                      ? 'bg-zinc-900 border-yellow-600/50 shadow-xl' 
                      : 'bg-transparent border-white/5 hover:bg-zinc-900/50 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`p-2 rounded-lg ${activeTab === tab ? 'bg-yellow-600 text-white' : 'bg-zinc-800 text-zinc-400 group-hover:text-white'}`}>
                      {SERVICES_DATA[tab].icon}
                    </span>
                    <span className={`text-lg font-serif ${activeTab === tab ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>
                      {tab}
                    </span>
                  </div>
                  <ArrowRight className={`w-4 h-4 transition-transform ${activeTab === tab ? 'text-yellow-500 translate-x-0' : 'text-zinc-600 -translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                </button>
              ))}
            </div>

            {/* Active Content */}
            <div className="lg:col-span-8">
              <div className="relative rounded-2xl overflow-hidden h-full min-h-[500px] group">
                <img 
                  src={SERVICES_DATA[activeTab].image} 
                  alt={activeTab} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
                
                <div className="relative z-10 p-10 h-full flex flex-col justify-center">
                  <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">{activeTab}</h3>
                  <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
                    {SERVICES_DATA[activeTab].items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 group/item">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 group-hover/item:scale-150 transition-transform" />
                        <span className="text-zinc-300 text-lg group-hover/item:text-white transition-colors">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-10">
                    <Button variant="primary" className="px-10" onClick={() => {
                       setIsBookingOpen(true);
                       // Optional: Pre-fill category in booking
                       // This would require lifting state up or using context, but for now just opening is fine.
                    }}>Book This Service</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- GALLERY MASONRY --- */}
      <section id="gallery" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="Visual Diary" 
            subtitle="@lookwellsalon.tohana" 
          />
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[IMAGES.makeup, IMAGES.bridal_feature, IMAGES.hair, IMAGES.nails, IMAGES.groom_feature, IMAGES.facial].map((src, i) => (
              <div key={i} className="relative group overflow-hidden rounded-lg break-inside-avoid">
                <img 
                  src={src} 
                  alt="Gallery" 
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white drop-shadow-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT & FOOTER --- */}
      <footer id="contact" className="bg-zinc-950 pt-24 pb-12 border-t border-white/5 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            
            {/* Left Column: Info */}
            <div className="space-y-10">
              <BrandLogo className="mb-8" />
              
              <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                Experience the pinnacle of luxury and style. 
                Whether it's your wedding day or a monthly self-care ritual, 
                Look Well is your sanctuary of beauty in Tohana.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Call Us</h5>
                    <p className="text-zinc-400 text-lg group-hover:text-white transition-colors">{CONTACT_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Visit Us</h5>
                    <p className="text-zinc-400 max-w-xs group-hover:text-white transition-colors">{CONTACT_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Email</h5>
                    <p className="text-zinc-400 group-hover:text-white transition-colors">{CONTACT_INFO.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Map */}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-[500px] shadow-2xl relative">
              <iframe 
                src={CONTACT_INFO.mapUrl}
                width="100%" 
                height="100%" 
                style={{border:0, filter: 'grayscale(100%) invert(92%) contrast(83%)'}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="hover:filter-none transition-all duration-500"
              ></iframe>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg pointer-events-none">
                Get Directions
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest text-zinc-600 uppercase">
            <p>&copy; 2026 Look Well Unisex Salon. All Rights Reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-yellow-500 transition-colors">Instagram</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">Facebook</a>
              <a href="#" className="hover:text-yellow-500 transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-zinc-900 border-t border-zinc-800 p-4 md:hidden z-50 flex gap-4">
        <a href={`tel:${CONTACT_INFO.phone}`} className="flex-1 bg-yellow-600 text-white flex items-center justify-center gap-2 py-3 rounded text-sm font-medium uppercase tracking-wider">
          <Phone className="w-4 h-4" /> Call Now
        </a>
        <button 
          onClick={() => setIsBookingOpen(true)}
          className="flex-1 bg-white text-black flex items-center justify-center gap-2 py-3 rounded text-sm font-medium uppercase tracking-wider"
        >
          Book Appointment
        </button>
      </div>

    </div>
  );
}