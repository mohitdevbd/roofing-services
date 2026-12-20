'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Menu, 
  X, 
  CheckCircle2, 
  Star, 
  ShieldCheck, 
  Clock, 
  Award, 
  Hammer, 
  Wrench, 
  Home, 
  ChevronRight,
  MapPin,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'accent'; 
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles = "px-6 py-3 rounded-md font-bold transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base uppercase tracking-wider";
  const variants = {
    primary: "bg-[#1E3A8A] text-white hover:bg-[#1e40af] shadow-lg",
    secondary: "bg-white text-[#1E3A8A] hover:bg-gray-100 shadow-md",
    outline: "border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white",
    accent: "bg-[#DC2626] text-white hover:bg-[#b91c1c] shadow-lg hover:scale-105 active:scale-95",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ 
  title, 
  subtitle, 
  light = false 
}: { 
  title: string; 
  subtitle?: string; 
  light?: boolean 
}) => (
  <div className="text-center mb-12 md:mb-16">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-4xl lg:text-5xl font-extrabold font-montserrat mb-4 ${light ? 'text-white' : 'text-[#1E3A8A]'}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`max-w-2xl mx-auto text-lg ${light ? 'text-gray-300' : 'text-gray-600'}`}
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      className={`h-1.5 w-24 mx-auto mt-6 rounded-full ${light ? 'bg-white' : 'bg-[#DC2626]'}`}
    />
  </div>
);

// --- Sections ---

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "Roof Installation",
      description: "Expert installation of high-quality roofing systems designed to last for decades.",
      icon: <Home className="w-10 h-10" />,
      details: "Our roof installation process is meticulous and thorough. We use only the highest quality materials from trusted manufacturers. Our certified installers ensure every component, from the underlayment to the ridge vents, is installed to perfection.",
      features: ["Certified Installers", "Premium Materials", "Lifetime Warranty", "Full Cleanup Included"],
      image: "https://picsum.photos/seed/roof-install/800/600"
    },
    {
      title: "Roof Repair",
      description: "Quick and reliable repairs for leaks, damaged shingles, and structural issues.",
      icon: <Wrench className="w-10 h-10" />,
      details: "Don't let a small leak turn into a major disaster. Our repair experts can identify and fix issues quickly, extending the life of your roof and protecting your home's interior from water damage.",
      features: ["24-Hour Response", "Leak Detection", "Shingle Replacement", "Structural Reinforcement"],
      image: "https://picsum.photos/seed/roof-repair/800/600"
    },
    {
      title: "Roof Replacement",
      description: "Complete tear-offs and replacements using premium materials and expert craftsmanship.",
      icon: <Hammer className="w-10 h-10" />,
      details: "When repairs are no longer enough, a full roof replacement provides the ultimate protection. We handle the entire process from tear-off to final inspection, ensuring a stress-free experience.",
      features: ["Complete Tear-off", "Deck Inspection", "New Underlayment", "Architectural Shingles"],
      image: "https://picsum.photos/seed/roof-replace/800/600"
    },
    {
      title: "Siding Installation",
      description: "Beautiful and durable siding solutions to protect and enhance your home's exterior.",
      icon: <ShieldCheck className="w-10 h-10" />,
      details: "New siding can dramatically improve your home's curb appeal and energy efficiency. We offer a variety of materials and styles to match your aesthetic and budget.",
      features: ["Vinyl & Fiber Cement", "Energy Efficient", "Low Maintenance", "Expert Fitting"],
      image: "https://picsum.photos/seed/siding-install/800/600"
    },
    {
      title: "Storm Damage Repair",
      description: "Fast restoration services after severe weather, including insurance claim assistance.",
      icon: <CheckCircle2 className="w-10 h-10" />,
      details: "Storms can be devastating. We specialize in rapid restoration and work directly with your insurance company to ensure you get the coverage you deserve for your repairs.",
      features: ["Insurance Assistance", "Hail Damage Repair", "Wind Damage Repair", "Tarping Services"],
      image: "https://picsum.photos/seed/storm-damage/800/600"
    },
    {
      title: "Emergency Roofing",
      description: "24/7 emergency response for critical roofing issues that need immediate attention.",
      icon: <Clock className="w-10 h-10" />,
      details: "Roofing emergencies don't wait for business hours. Our team is available 24/7 to provide immediate tarping and stabilization to prevent further damage to your property.",
      features: ["24/7 Availability", "Rapid Response", "Temporary Tarping", "Damage Assessment"],
      image: "https://picsum.photos/seed/emergency-roof/800/600"
    },
  ];

  const testimonials = [
    {
      name: "John Smith",
      text: "Elite Roofing did an amazing job on our roof replacement. The crew was professional, fast, and the cleanup was spotless. Highly recommend!",
      stars: 5,
    },
    {
      name: "Sarah Johnson",
      text: "We had storm damage and they helped us through the entire insurance process. The new siding looks incredible. Thank you!",
      stars: 5,
    },
    {
      name: "Michael Davis",
      text: "Fast response for an emergency leak. They fixed it the same day and saved us from major water damage. Truly reliable service.",
      stars: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] selection:bg-[#DC2626] selection:text-white">
      
      {/* 1. Header (Sticky) */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#1E3A8A] p-2 rounded">
              <Home className="text-white w-6 h-6" />
            </div>
            <span className={`text-2xl font-black font-montserrat tracking-tighter ${isScrolled ? 'text-[#1E3A8A]' : 'text-white'}`}>
              ELITE<span className="text-[#DC2626]">ROOFING</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {['Home', 'Services', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`font-bold uppercase tracking-widest text-sm hover:text-[#DC2626] transition-colors ${
                  isScrolled ? 'text-gray-800' : 'text-white'
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="accent" className="hidden sm:flex">
              <Phone className="w-4 h-4" />
              Call Now
            </Button>
            <button 
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className={isScrolled ? 'text-gray-800' : 'text-white'} /> : <Menu className={isScrolled ? 'text-gray-800' : 'text-white'} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                {['Home', 'Services', 'About', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`} 
                    className="text-lg font-bold text-gray-800 hover:text-[#DC2626]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <Button variant="accent" className="w-full">
                  <Phone className="w-4 h-4" />
                  Call Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section (2 Column) */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 pb-32 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/roofing-hero/1920/1080" 
            alt="Roofing Hero" 
            fill 
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/90 via-[#1E3A8A]/70 to-transparent z-10" />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <div className="inline-block bg-[#DC2626] text-white px-4 py-1 rounded-sm font-bold text-sm uppercase tracking-[0.2em] mb-6">
                USA&apos;S #1 ROOFING CONTRACTOR
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black font-montserrat leading-[1.1] mb-6">
                Strong, Reliable <br />
                <span className="text-[#DC2626]">Roofing</span> You <br />
                Can Trust
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-xl leading-relaxed">
                Serving homeowners across the USA with expert roofing and siding solutions. Quality craftsmanship guaranteed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="accent" className="px-10 py-5 text-lg">
                  Get Free Estimate
                </Button>
                <Button variant="secondary" className="px-10 py-5 text-lg">
                  <Phone className="w-5 h-5" />
                  Call Now
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white/10 aspect-video">
                <Image 
                  src="https://picsum.photos/seed/roofing-work/800/600" 
                  alt="Roofing Work" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                    <div className="bg-[#DC2626] p-3 rounded-full">
                      <ShieldCheck className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white font-bold">Lifetime Warranty</p>
                      <p className="text-gray-300 text-sm">On all new installations</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Trust Bar */}
      <section className="bg-white py-12 border-b border-gray-100 relative z-30 -mt-10 lg:-mt-20 mx-4 lg:mx-auto max-w-6xl rounded-xl shadow-xl">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <ShieldCheck className="w-8 h-8 text-[#DC2626]" />, label: "Licensed & Insured" },
              { icon: <Clock className="w-8 h-8 text-[#DC2626]" />, label: "10+ Years Experience" },
              { icon: <Star className="w-8 h-8 text-[#DC2626]" />, label: "5-Star Rated" },
              { icon: <Award className="w-8 h-8 text-[#DC2626]" />, label: "Emergency Services" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                {item.icon}
                <span className="font-bold text-gray-800 uppercase text-xs md:text-sm tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section (Grid) */}
      <section id="services" className="py-24 bg-[#F5F7FA]">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Our Professional Services" 
            subtitle="We provide a comprehensive range of roofing and siding solutions tailored to your home's needs."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border-b-4 border-transparent hover:border-[#DC2626] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1E3A8A]/5 rounded-bl-full transition-all duration-500 group-hover:bg-[#DC2626]/10" />
                <div className="text-[#1E3A8A] mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:text-[#DC2626]">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1E3A8A] mb-4 font-montserrat uppercase tracking-tight">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <button 
                  onClick={() => setSelectedService(service)}
                  className="flex items-center gap-2 text-[#DC2626] font-bold uppercase text-sm tracking-widest group-hover:gap-4 transition-all cursor-pointer"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Before / After Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Proven Transformations" 
            subtitle="See the difference our expert roofing and siding services make for homeowners across the country."
          />

          <div className="grid lg:grid-cols-2 gap-12">
            {[1, 2].map((item) => (
              <div key={item} className="space-y-6">
                <div className="relative group rounded-2xl overflow-hidden shadow-2xl">
                  <div className="grid grid-cols-2">
                    <div className="relative aspect-[4/5] md:aspect-square">
                      <Image 
                        src={`https://picsum.photos/seed/before-${item}/600/600`} 
                        alt="Before" 
                        fill 
                        className="object-cover grayscale"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 text-xs font-bold uppercase tracking-widest rounded">Before</div>
                    </div>
                    <div className="relative aspect-[4/5] md:aspect-square">
                      <Image 
                        src={`https://picsum.photos/seed/after-${item}/600/600`} 
                        alt="After" 
                        fill 
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 bg-[#DC2626] text-white px-3 py-1 text-xs font-bold uppercase tracking-widest rounded">After</div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <div className="text-white">
                      <h4 className="text-xl font-bold mb-2">Full Roof Replacement</h4>
                      <p className="text-gray-300 text-sm">Completed in just 2 days with premium architectural shingles.</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button variant="outline" className="px-12 py-4">
              View More Projects
            </Button>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section id="about" className="py-24 bg-[#1E3A8A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#DC2626]/10 skew-x-12 translate-x-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black font-montserrat mb-8 leading-tight">
                Why Homeowners <br />
                <span className="text-[#DC2626]">Choose Elite</span>
              </h2>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                We&apos;ve built our reputation on trust, quality, and unwavering commitment to excellence. When you choose us, you&apos;re choosing peace of mind.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {[
                  "Affordable Pricing",
                  "Fast Response",
                  "Warranty Included",
                  "Skilled Professionals",
                  "Local Experts",
                  "Licensed & Insured"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-[#DC2626] p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-lg">{item}</span>
                  </div>
                ))}
              </div>
              
              <Button variant="accent" className="px-10 py-5">
                Get Your Free Quote
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square lg:aspect-[4/5]">
                <Image 
                  src="https://picsum.photos/seed/contractor-team/800/1000" 
                  alt="Our Team" 
                  fill 
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/80 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="bg-white p-8 rounded-2xl shadow-2xl">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex text-[#DC2626]">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
                      </div>
                      <span className="text-[#1E3A8A] font-black">5.0 RATING</span>
                    </div>
                    <p className="text-gray-600 italic font-medium">
                      &quot;The most professional roofing company I&apos;ve ever worked with. They treat your home like their own.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="py-24 bg-[#F5F7FA]">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="What Our Clients Say" 
            subtitle="Don't just take our word for it. Here's what homeowners across the country have to say about our services."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="flex text-[#DC2626] mb-6">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 leading-relaxed text-lg">
                  &quot;{t.text}&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#1E3A8A] rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1E3A8A]">{t.name}</h4>
                    <p className="text-gray-500 text-sm">Verified Homeowner</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Strong CTA Section */}
      <section className="py-20 bg-[#1E3A8A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-montserrat text-white mb-8">
              Need Roofing Help? <br />
              <span className="text-[#DC2626]">Get a Free Estimate Today!</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Don&apos;t wait until a small leak becomes a major disaster. Our experts are standing by to help you protect your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button variant="accent" className="px-12 py-6 text-xl">
                <Phone className="w-6 h-6" />
                Call Now
              </Button>
              <Button variant="secondary" className="px-12 py-6 text-xl">
                Get Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-black font-montserrat text-[#1E3A8A] mb-8 uppercase tracking-tighter">
                Get In <span className="text-[#DC2626]">Touch</span>
              </h2>
              <p className="text-gray-600 mb-10 text-lg">
                Fill out the form below and one of our roofing specialists will contact you within 24 hours to schedule your free inspection.
              </p>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-gray-700">Full Name</label>
                    <input type="text" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-widest text-gray-700">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] transition-all" placeholder="202-555-0142" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-700">Email Address</label>
                  <input type="email" className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] transition-all" placeholder="sample@example.invalid" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-700">Service Needed</label>
                  <select className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] transition-all">
                    <option>Roof Installation</option>
                    <option>Roof Repair</option>
                    <option>Roof Replacement</option>
                    <option>Siding Installation</option>
                    <option>Storm Damage Repair</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-700">Message (Optional)</label>
                  <textarea rows={4} className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] transition-all" placeholder="Tell us about your project..."></textarea>
                </div>
                <Button variant="accent" className="w-full py-5 text-lg">
                  Send Request
                </Button>
              </form>
            </div>

            <div className="space-y-12">
              <div className="bg-[#1E3A8A] text-white p-10 rounded-3xl shadow-2xl">
                <h3 className="text-2xl font-bold mb-8 uppercase tracking-widest">Contact Information</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#DC2626] p-3 rounded-xl">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm uppercase tracking-widest mb-1">Call Us 24/7</p>
                      <p className="text-2xl font-black">1-800-ELITE-ROOF</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#DC2626] p-3 rounded-xl">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-xl font-bold">sample@example.invalid</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#DC2626] p-3 rounded-xl">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-gray-300 text-sm uppercase tracking-widest mb-1">Our Location</p>
                      <p className="text-xl font-bold">123 Contractor Way, Suite 100<br />Dallas, TX 75201</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden h-[350px] shadow-xl relative grayscale hover:grayscale-0 transition-all duration-700">
                <div className="p-6">Sample location · Map disabled</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-[#1E3A8A] p-2 rounded">
                  <Home className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black font-montserrat tracking-tighter">
                  ELITE<span className="text-[#DC2626]">ROOFING</span>
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                The USA&apos;s most trusted roofing and siding contractor. We provide high-quality solutions for homeowners who value reliability and craftsmanship.
              </p>
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#DC2626] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#DC2626] transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-[#DC2626] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-8 uppercase tracking-widest border-l-4 border-[#DC2626] pl-4">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'Services', 'About', 'Contact', 'Privacy Policy', 'Terms of Service'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white flex items-center gap-2 group">
                      <ChevronRight className="w-4 h-4 text-[#DC2626] group-hover:translate-x-1 transition-transform" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-8 uppercase tracking-widest border-l-4 border-[#DC2626] pl-4">Our Services</h4>
              <ul className="space-y-4">
                {['Roof Installation', 'Roof Repair', 'Roof Replacement', 'Siding Installation', 'Storm Damage', 'Emergency Services'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 hover:text-white flex items-center gap-2 group">
                      <ChevronRight className="w-4 h-4 text-[#DC2626] group-hover:translate-x-1 transition-transform" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-8 uppercase tracking-widest border-l-4 border-[#DC2626] pl-4">Contact Info</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[#DC2626] shrink-0" />
                  <span className="text-gray-400">123 Contractor Way, Suite 100, Dallas, TX 75201</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-[#DC2626] shrink-0" />
                  <span className="text-gray-400">1-800-ELITE-ROOF</span>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-[#DC2626] shrink-0" />
                  <span className="text-gray-400">sample@example.invalid</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} Elite Roofing & Siding. All Rights Reserved. Licensed & Insured.</p>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <Image 
                    src={selectedService.image} 
                    alt={selectedService.title} 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/80 to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="bg-[#DC2626] p-3 rounded-xl inline-block mb-4">
                      {React.cloneElement(selectedService.icon as React.ReactElement<any>, { className: "w-8 h-8" })}
                    </div>
                    <h3 className="text-3xl font-black font-montserrat uppercase tracking-tighter">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <div className="p-8 lg:p-12 space-y-8">
                  <div>
                    <h4 className="text-[#1E3A8A] font-bold uppercase tracking-widest text-sm mb-4 border-l-4 border-[#DC2626] pl-4">Service Overview</h4>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {selectedService.details}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[#1E3A8A] font-bold uppercase tracking-widest text-sm mb-4 border-l-4 border-[#DC2626] pl-4">Key Features</h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {selectedService.features.map((feature: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#DC2626]" />
                          <span className="font-bold text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <Button variant="accent" className="w-full" onClick={() => setSelectedService(null)}>
                      <Phone className="w-4 h-4" />
                      Get Free Quote
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => setSelectedService(null)}>
                      Close Details
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
