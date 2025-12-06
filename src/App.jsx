import React, { useState, useEffect } from 'react';
import { Coffee, MapPin, Clock, Phone, Instagram, ChevronRight, Star, Menu, X, Mail, Facebook } from 'lucide-react';

// --- MAIN APP COMPONENT ---
function App() {
  return (
    <div className="bg-cream min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Testimonials />
      <Footer />
    </div>
  );
}

// --- NAVIGATION COMPONENT ---
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-cream shadow-lg' : 'bg-cream/95'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Coffee className="text-coffee" size={32} />
            <span className="text-2xl md:text-3xl font-serif font-bold text-coffee">
              BEL POSTO
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-coffee hover:text-latte transition-colors duration-300 font-sans font-medium"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-coffee"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-2 text-coffee hover:text-latte transition-colors duration-300 font-sans"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

// --- HERO COMPONENT ---
function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=2000&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 animate-fade-in">
          The Heart of Jubilee Hills
        </h1>
        <p className="text-xl md:text-2xl text-cream mb-8 font-sans">
          Coffee, Conversations, and Continental Delights
        </p>
        <button
          onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-latte hover:bg-coffee text-white px-8 py-4 rounded-2xl font-sans font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-xl inline-flex items-center space-x-2"
        >
          <span>View Menu</span>
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronRight className="text-white rotate-90" size={32} />
      </div>
    </section>
  );
}

// --- ABOUT COMPONENT ---
function About() {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee">
              Where Good Vibes Meet Great Coffee
            </h2>
            <p className="text-lg text-coffee/80 font-sans leading-relaxed">
              Nestled in the vibrant heart of <span className="font-semibold">CBI Colony, Road No. 44</span>, 
              Bel Posto is more than just a cafe—it's a destination for those who appreciate the finer things in life.
            </p>
            <p className="text-lg text-coffee/80 font-sans leading-relaxed">
              Our aesthetic, warm, and youthful atmosphere makes us the perfect spot for working professionals 
              to catch up on projects, and for college students to unwind with friends over a perfectly brewed cup.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-2 bg-taupe px-4 py-2 rounded-xl">
                <Coffee className="text-coffee" size={20} />
                <span className="text-coffee font-sans font-medium">Premium Coffee</span>
              </div>
              <div className="flex items-center space-x-2 bg-taupe px-4 py-2 rounded-xl">
                <MapPin className="text-coffee" size={20} />
                <span className="text-coffee font-sans font-medium">Jubilee Hills</span>
              </div>
              <div className="flex items-center space-x-2 bg-taupe px-4 py-2 rounded-xl">
                <Star className="text-coffee" size={20} />
                <span className="text-coffee font-sans font-medium">5-Star Ambiance</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                alt="Cafe Interior"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-latte text-white p-6 rounded-2xl shadow-xl">
              <p className="text-4xl font-serif font-bold">5+</p>
              <p className="text-sm font-sans">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- MENU SECTION COMPONENT ---
function MenuSection() {
  const [activeTab, setActiveTab] = useState('Coffee');

  const menuData = {
    Coffee: [
      { name: 'Cappuccino', description: 'Classic Italian coffee with steamed milk foam', price: 180 },
      { name: 'Hazelnut Latte', description: 'Smooth espresso with hazelnut syrup and milk', price: 220 },
      { name: 'Americano', description: 'Bold espresso with hot water', price: 150 },
      { name: 'Caramel Macchiato', description: 'Espresso with vanilla and caramel drizzle', price: 240 },
      { name: 'Cold Brew', description: 'Smooth, cold-steeped coffee', price: 200 },
      { name: 'Affogato', description: 'Vanilla ice cream drowned in espresso', price: 250 },
    ],
    Beverages: [
      { name: 'KitKat Milkshake', description: 'Creamy chocolate shake with KitKat chunks', price: 280 },
      { name: 'Virgin Mojito', description: 'Refreshing mint and lime cooler', price: 180 },
      { name: 'Iced Tea (Peach/Lemon)', description: 'Chilled tea with fruit infusion', price: 150 },
      { name: 'Mango Smoothie', description: 'Fresh mango blended with yogurt', price: 220 },
      { name: 'Berry Blast', description: 'Mixed berries smoothie', price: 240 },
      { name: 'Fresh Lime Soda', description: 'Tangy and refreshing', price: 120 },
    ],
    'Fast Food': [
      { name: 'Grilled Chicken Sandwich', description: 'Juicy grilled chicken with fresh veggies', price: 320 },
      { name: 'Spicy Arrabbiata Pasta', description: 'Penne in spicy tomato sauce', price: 280 },
      { name: 'Loaded Cheese Fries', description: 'Crispy fries with cheese and herbs', price: 220 },
      { name: 'Paneer Tikka Wrap', description: 'Smoky paneer in soft tortilla', price: 280 },
      { name: 'Club Sandwich', description: 'Triple-decker with chicken and veggies', price: 350 },
      { name: 'Margherita Pizza', description: 'Fresh mozzarella and basil', price: 380 },
    ],
    Desserts: [
      { name: 'Chocolate Brownie', description: 'Warm brownie with vanilla ice cream', price: 220 },
      { name: 'Red Velvet Cake', description: 'Moist cake with cream cheese frosting', price: 250 },
      { name: 'Tiramisu', description: 'Classic Italian coffee-flavored dessert', price: 280 },
      { name: 'Cheesecake', description: 'New York style with berry compote', price: 300 },
      { name: 'Apple Pie', description: 'Warm pie with cinnamon', price: 200 },
      { name: 'Waffle Delight', description: 'Belgian waffle with toppings', price: 260 },
    ],
  };

  const categories = Object.keys(menuData);

  return (
    <section id="menu" className="py-20 bg-taupe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee mb-4">
            Our Menu
          </h2>
          <p className="text-lg text-coffee/80 font-sans">
            Carefully crafted with love and the finest ingredients
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 rounded-2xl font-sans font-semibold transition-all duration-300 ${
                activeTab === category
                  ? 'bg-coffee text-white shadow-lg scale-105'
                  : 'bg-cream text-coffee hover:bg-latte hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData[activeTab].map((item, index) => (
            <div
              key={index}
              className="bg-cream rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-serif font-bold text-coffee">
                  {item.name}
                </h3>
                <span className="text-latte font-sans font-bold text-lg">
                  ₹{item.price}
                </span>
              </div>
              <p className="text-coffee/70 font-sans text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- GALLERY COMPONENT ---
function Gallery() {
  const images = [
    { url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80', alt: 'Latte Art' },
    { url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80', alt: 'Good Vibes' },
    { url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80', alt: 'Cafe Interior' },
    { url: 'https://images.unsplash.com/photo-1559305616-3fca9c1f6d66?auto=format&fit=crop&w=800&q=80', alt: 'Coffee Time' },
    { url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80', alt: 'Cozy Corner' },
    { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80', alt: 'Fresh Brew' },
  ];

  return (
    <section id="gallery" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee mb-4">
            Gallery
          </h2>
          <p className="text-lg text-coffee/80 font-sans">
            Moments worth savoring at Bel Posto
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer h-72"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-serif text-xl p-6">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- TESTIMONIALS COMPONENT ---
function Testimonials() {
  const testimonials = [
    {
      name: 'Arjun Reddy',
      role: 'Working Professional',
      text: 'The perfect spot to work remotely! Great WiFi, amazing coffee, and the ambiance is just unbeatable. Best cafe in Jubilee Hills!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'College Student',
      text: 'My friends and I come here every weekend. The vibes are immaculate, and their hazelnut latte is to die for! Love this place.',
      rating: 5,
    },
    {
      name: 'Karthik Menon',
      role: 'Food Blogger',
      text: 'Bel Posto serves the best continental food in Hyderabad. The aesthetic interiors and warm service make every visit special.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-taupe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee mb-4">
            What Our Guests Say
          </h2>
          <p className="text-lg text-coffee/80 font-sans">
            Don't just take our word for it
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-cream rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-latte fill-latte" size={20} />
                ))}
              </div>
              <p className="text-coffee/80 font-sans mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <p className="text-coffee font-serif font-bold text-lg">
                  {testimonial.name}
                </p>
                <p className="text-coffee/60 font-sans text-sm">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- FOOTER COMPONENT ---
function Footer() {
  return (
    <footer id="contact" className="bg-coffee text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Location & Hours */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">Visit Us</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-latte mt-1 flex-shrink-0" size={20} />
                <p className="font-sans">
                  Road Number 44, CBI Colony,<br />
                  Jubilee Hills,<br />
                  Hyderabad, Telangana 500033
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="text-latte mt-1 flex-shrink-0" size={20} />
                <p className="font-sans">
                  Monday - Sunday<br />
                  10:00 AM - 11:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="text-latte flex-shrink-0" size={20} />
                <a href="tel:+919876543210" className="font-sans hover:text-latte transition-colors">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-latte flex-shrink-0" size={20} />
                <a href="mailto:hello@belpostocafe.com" className="font-sans hover:text-latte transition-colors">
                  hello@belpostocafe.com
                </a>
              </div>
              <div className="flex space-x-4 pt-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-latte hover:bg-cream hover:text-coffee text-white p-3 rounded-full transition-all duration-300"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-latte hover:bg-cream hover:text-coffee text-white p-3 rounded-full transition-all duration-300"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">Find Us</h3>
            <div className="rounded-2xl overflow-hidden shadow-lg h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5463267775386!2d78.41053731487614!3d17.43264958804733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90d93ec59b13%3A0x326d1c90786b9d9b!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bel Posto Cafe Location"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/20 mt-12 pt-8 text-center">
          <p className="font-sans text-cream/80">
            © 2025 Bel Posto The Cafe. Crafted with love and caffeine.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default App;
