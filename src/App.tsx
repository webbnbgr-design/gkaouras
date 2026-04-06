/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Scale, 
  Briefcase, 
  Gavel, 
  Globe, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle,
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
  Languages
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Language = 'el' | 'en';

const translations = {
  el: {
    nav: {
      home: 'Αρχική',
      areas: 'Τομείς Δικαίου',
      international: 'Διεθνές Προφίλ',
      reviews: 'Κριτικές',
      contact: 'Επικοινωνία',
    },
    hero: {
      headline: 'Γεώργιος Καούρας: Νομική Στρατηγική & Υπεράσπιση.',
      subheadline: 'Εξειδίκευση στο Αστικό, Εμπορικό και Ποινικό Δίκαιο με έδρα την Αθήνα.',
      cta: 'Προγραμματίστε μια Συμβουλευτική Συνάντηση',
    },
    areas: {
      title: 'Τομείς Δικαίου',
      civil: {
        title: 'Αστικό Δίκαιο',
        desc: 'Οικογενειακό, Κληρονομικό, Εμπράγματο και Ενοχικό Δίκαιο.',
      },
      commercial: {
        title: 'Εμπορικό Δίκαιο',
        desc: 'Εταιρικό Δίκαιο, Business, IP και Εμπορικά Σήματα.',
      },
      criminal: {
        title: 'Ποινικό Δίκαιο',
        desc: 'Υπεράσπιση και Νομική Εκπροσώπηση σε ποινικές υποθέσεις.',
      },
    },
    international: {
      title: 'Διεθνές Προφίλ',
      subtitle: 'Εξειδικευμένη υποστήριξη για ξένους πελάτες και επενδυτές.',
      support: 'English Speaking Support',
      quote: '"Very professional and satisfying"',
    },
    trademarks: {
      title: 'Εξειδίκευση στα Εμπορικά Σήματα',
      desc: 'Προστατέψτε την ταυτότητα της επιχείρησής σας. Αναλαμβάνουμε την πλήρη διαδικασία κατοχύρωσης και προστασίας σημάτων σε εθνικό και διεθνές επίπεδο.',
      cta: 'Μάθετε περισσότερα',
    },
    reviews: {
      title: 'Κριτικές Εμπιστοσύνης',
      google: 'Κριτικές Google',
    },
    contact: {
      title: 'Επικοινωνία',
      address: 'Ηλία Ηλιού 9, Αθήνα',
      call: 'Κλήση',
      maps: 'Δείτε στον Χάρτη',
    },
  },
  en: {
    nav: {
      home: 'Home',
      areas: 'Practice Areas',
      international: 'International Profile',
      reviews: 'Reviews',
      contact: 'Contact',
    },
    hero: {
      headline: 'Georgios Kaouras: Legal Strategy & Defense.',
      subheadline: 'Specializing in Civil, Commercial, and Criminal Law based in Athens.',
      cta: 'Schedule a Consultation',
    },
    areas: {
      title: 'Practice Areas',
      civil: {
        title: 'Civil Law',
        desc: 'Family, Inheritance, Property, and Contract Law.',
      },
      commercial: {
        title: 'Commercial Law',
        desc: 'Corporate Law, Business, IP, and Trademarks.',
      },
      criminal: {
        title: 'Criminal Law',
        desc: 'Defense and Legal Representation in criminal cases.',
      },
    },
    international: {
      title: 'International Profile',
      subtitle: 'Specialized support for foreign clients and investors.',
      support: 'English Speaking Support',
      quote: '"Very professional and satisfying"',
    },
    trademarks: {
      title: 'Trademark Specialization',
      desc: 'Protect your business identity. We handle the full process of registration and protection of trademarks at national and international levels.',
      cta: 'Learn more',
    },
    reviews: {
      title: 'Trust Reviews',
      google: 'Google Reviews',
    },
    contact: {
      title: 'Contact',
      address: 'Ilia Iliou 9, Athens',
      call: 'Call',
      maps: 'View on Map',
    },
  },
};

const reviews = [
  {
    name: 'John Doe',
    rating: 5,
    comment: 'Very professional and satisfying service. Highly recommended for international clients.',
    lang: 'en'
  },
  {
    name: 'Μαρία Παπαδοπούλου',
    rating: 5,
    comment: 'Εξαιρετικός επαγγελματίας με βαθιά γνώση του αντικειμένου. Με βοήθησε πολύ σε μια δύσκολη υπόθεση.',
    lang: 'el'
  },
  {
    name: 'Alex Smith',
    rating: 5,
    comment: 'Clear communication and expert advice. The best legal support I found in Athens.',
    lang: 'en'
  }
];

export default function App() {
  const [lang, setLang] = useState<Language>('el');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(prev => prev === 'el' ? 'en' : 'el');

  return (
    <div className="min-h-screen bg-white selection:bg-oxford-blue selection:text-white">
      {/* Navbar */}
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Scale className={cn("w-8 h-8", scrolled ? "text-oxford-blue" : "text-white")} />
            <span className={cn(
              "font-serif text-xl font-bold tracking-tight",
              scrolled ? "text-oxford-blue" : "text-white"
            )}>
              G. KAOURAS
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {Object.entries(t.nav).map(([key, label]) => (
              <a 
                key={key} 
                href={`#${key}`}
                className={cn(
                  "text-sm font-medium hover:text-silver transition-colors",
                  scrolled ? "text-oxford-blue" : "text-white"
                )}
              >
                {label}
              </a>
            ))}
            <button 
              onClick={toggleLang}
              className={cn(
                "flex items-center gap-2 px-3 py-1 rounded-full border transition-all",
                scrolled 
                  ? "border-oxford-blue text-oxford-blue hover:bg-oxford-blue hover:text-white" 
                  : "border-white text-white hover:bg-white hover:text-oxford-blue"
              )}
            >
              <Languages size={16} />
              <span className="text-xs font-bold uppercase">{lang === 'el' ? 'EN' : 'EL'}</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className={scrolled ? "text-oxford-blue" : "text-white"} /> : <Menu className={scrolled ? "text-oxford-blue" : "text-white"} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-oxford-blue flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {Object.entries(t.nav).map(([key, label]) => (
              <a 
                key={key} 
                href={`#${key}`}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-silver"
              >
                {label}
              </a>
            ))}
            <button 
              onClick={() => { toggleLang(); setIsMenuOpen(false); }}
              className="flex items-center gap-2 px-6 py-2 rounded-full border border-white text-white"
            >
              <Languages size={20} />
              <span className="font-bold uppercase">{lang === 'el' ? 'English' : 'Ελληνικά'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 bg-oxford-blue overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-silver/10 blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-silver text-[10px] font-bold tracking-[0.4em] uppercase mb-10 backdrop-blur-sm">
                <span className="w-2 h-2 bg-silver rounded-full animate-pulse" />
                Athens • Legal Strategy
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold mb-8 leading-[1.05] tracking-tight">
                {t.hero.headline}
              </h1>
              <p className="text-xl md:text-2xl text-silver/70 mb-12 font-light max-w-xl leading-relaxed">
                {t.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <a 
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-oxford-blue px-10 py-5 rounded-full font-bold text-lg hover:bg-silver transition-all group shadow-2xl"
                >
                  {t.hero.cta}
                  <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#areas"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-transparent border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
                >
                  {t.nav.areas}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200" 
                  alt="Legal Detail"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-oxford-blue/80 via-transparent to-transparent" />
                
                {/* Floating Card */}
                <div className="absolute bottom-10 left-10 right-10 bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center">
                      <Scale className="text-oxford-blue w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">Excellence</p>
                      <p className="text-silver/60 text-xs uppercase tracking-widest">In Defense</p>
                    </div>
                  </div>
                  <p className="text-silver text-sm leading-relaxed">
                    Dedicated to providing high-level legal strategy for complex civil and commercial cases.
                  </p>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-silver/30 rounded-tr-[3rem]" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-silver/30 rounded-bl-[3rem]" />
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
          <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section id="areas" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl text-oxford-blue font-bold mb-4">{t.areas.title}</h2>
            <div className="w-20 h-1 bg-oxford-blue mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Scale, title: t.areas.civil.title, desc: t.areas.civil.desc },
              { icon: Briefcase, title: t.areas.commercial.title, desc: t.areas.commercial.desc },
              { icon: Gavel, title: t.areas.criminal.title, desc: t.areas.criminal.desc },
            ].map((area, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 card-hover group"
              >
                <div className="w-16 h-16 bg-oxford-blue/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-oxford-blue transition-colors">
                  <area.icon className="w-8 h-8 text-oxford-blue group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-oxford-blue mb-4">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed">{area.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* International Profile */}
      <section id="international" className="py-24 px-6 bg-oxford-blue text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 text-silver mb-6">
                <Globe className="w-6 h-6" />
                <span className="uppercase tracking-widest text-sm font-bold">{t.international.support}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                {t.international.title}
              </h2>
              <p className="text-xl text-silver/80 mb-8 font-light">
                {t.international.subtitle}
              </p>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 italic text-2xl font-serif">
                {t.international.quote}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Office"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-white text-oxford-blue p-8 rounded-2xl shadow-xl hidden md:block">
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="font-bold text-lg">Google Verified</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trademarks Specialization */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-50 rounded-[3rem] p-12 md:p-24 flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-oxford-blue text-white px-4 py-1 rounded-full text-xs font-bold uppercase mb-6">
                <ShieldCheck size={14} />
                Hot Service
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-oxford-blue mb-6">
                {t.trademarks.title}
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                {t.trademarks.desc}
              </p>
              <a 
                href="#contact"
                className="inline-flex items-center gap-2 text-oxford-blue font-bold text-lg border-b-2 border-oxford-blue pb-1 hover:text-slate-grey hover:border-slate-grey transition-all"
              >
                {t.trademarks.cta}
                <ChevronRight size={20} />
              </a>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-oxford-blue rounded-2xl" />
                <div className="h-32 bg-silver rounded-2xl" />
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-32 bg-slate-grey rounded-2xl" />
                <div className="h-48 bg-oxford-blue/10 rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl text-oxford-blue font-bold mb-4">{t.reviews.title}</h2>
            <div className="flex justify-center items-center gap-2 text-yellow-500 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
              <span className="text-oxford-blue font-bold ml-2">5.0 / 5.0</span>
            </div>
            <p className="text-gray-500 uppercase tracking-widest text-sm font-bold">{t.reviews.google}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-gray-700 mb-6 italic">"{review.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-oxford-blue rounded-full flex items-center justify-center text-white font-bold">
                    {review.name[0]}
                  </div>
                  <span className="font-bold text-oxford-blue">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold text-oxford-blue mb-8">{t.contact.title}</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-oxford-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="text-oxford-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-oxford-blue mb-1">Address</h4>
                    <p className="text-gray-600">{t.contact.address}</p>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Ilia+Iliou+9+Athens" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-oxford-blue font-bold text-sm hover:underline mt-2 inline-block"
                    >
                      {t.contact.maps}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-oxford-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="text-oxford-blue" />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href="tel:+302100000000" className="bg-oxford-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-grey transition-colors flex items-center gap-3 shadow-lg">
                      <Phone size={20} /> {t.contact.call}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-oxford-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="text-oxford-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-oxford-blue mb-1">Email</h4>
                    <p className="text-gray-600">info@kaouraslaw.gr</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[400px] md:h-auto min-h-[400px] rounded-3xl overflow-hidden shadow-inner bg-gray-100 relative">
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                alt="Map Placeholder"
                className="w-full h-full object-cover grayscale opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4">
                  <MapPin className="text-oxford-blue w-10 h-10" />
                  <p className="font-bold text-oxford-blue">{t.contact.address}</p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Ilia+Iliou+9+Athens" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-oxford-blue text-white px-6 py-2 rounded-full text-sm font-bold"
                  >
                    Open Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-oxford-blue text-white py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-silver" />
            <span className="font-serif text-lg font-bold tracking-tight">
              GEORGIOS KAOURAS
            </span>
          </div>
          
          <p className="text-silver/60 text-sm">
            © {new Date().getFullYear()} Georgios Kaouras Law Firm. All rights reserved.
          </p>

          <div className="flex gap-6">
            {Object.entries(t.nav).map(([key, label]) => (
              <a key={key} href={`#${key}`} className="text-xs text-silver/60 hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
