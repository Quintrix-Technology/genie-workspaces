import { useState } from "react";
import {
  Menu as MenuIcon,
  X as XIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Calendar as CalendarIcon,
  ArrowRight as ArrowRightIcon,
  Mail as MailIcon,
} from "lucide-react";

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const menuItems = [
    {
      name: "Spaghetti Carbonara",
      description: "Classic Roman pasta with egg, pecorino, guanciale, and pepper.",
      price: "$12.99",
    },
    {
      name: "Penne Arrabbiata",
      description: "Spicy tomato sauce with garlic and red chili flakes.",
      price: "$10.99",
    },
    {
      name: "Fettuccine Alfredo",
      description: "Creamy Parmesan sauce tossed with fresh fettuccine.",
      price: "$13.49",
    },
    {
      name: "Ravioli Ricotta & Spinach",
      description: "Hand‑made ravioli filled with ricotta, spinach, and nutmeg.",
      price: "$14.99",
    },
    {
      name: "Linguine Pesto",
      description: "Basil pesto, pine nuts, and grated pecorino.",
      price: "$11.99",
    },
    {
      name: "Tagliatelle Bolognese",
      description: "Slow‑cooked meat ragù over flat ribbon pasta.",
      price: "$13.99",
    },
  ];

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop",
      alt: "Plate of Spaghetti Carbonara",
    },
    {
      src: "https://images.unsplash.com/photo-1604908177525-2b8c9c2e0b9c?w=800&auto=format&fit=crop",
      alt: "Freshly made Ravioli",
    },
    {
      src: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop",
      alt: "Pasta with creamy Alfredo sauce",
    },
    {
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&auto=format&fit=crop",
      alt: "Cozy interior of Pasta Shop",
    },
    {
      src: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&auto=format&fit=crop",
      alt: "Penne Arrabbiata with chili flakes",
    },
  ];

  const toggleNav = () => setNavOpen((prev) => !prev);
  const closeNav = () => setNavOpen(false);

  const prevImage = () =>
    setGalleryIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
  const nextImage = () => setGalleryIndex((i) => (i + 1) % galleryImages.length);

  return (
    <div className="font-sans bg-yellow-300 text-slate-950 scroll-smooth">
      {/* SEO & Structured Data */}
      <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "Pasta Shop",
          "image": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800",
          "telephone": "+1234567890",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Noodle Lane",
            "addressLocality": "Flavor Town",
            "postalCode": "12345",
            "addressCountry": "US"
          },
          "servesCuisine": "Italian",
          "url": "https://yourdomain.com"
        }
      `}</script>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-yellow-300 border-b-4 border-slate-950">
        <nav className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-2xl font-black text-rose-600 underline decoration-slate-950 decoration-wavy">
            Pasta Shop
          </h1>
          <button
            className="md:hidden"
            onClick={toggleNav}
            aria-label="Toggle menu"
          >
            {navOpen ? (
              <XIcon className="w-6 h-6 text-slate-950" />
            ) : (
              <MenuIcon className="w-6 h-6 text-slate-950" />
            )}
          </button>
          <ul className="hidden md:flex space-x-6">
            <li>
              <a
                href="#hero"
                className="font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#menu"
                className="font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Menu
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                className="font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Gallery
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        {/* Mobile menu */}
        {navOpen && (
          <ul className="md:hidden bg-yellow-300 border-t-4 border-slate-950">
            <li className="border-b border-slate-950">
              <a
                href="#hero"
                className="block px-4 py-2 font-bold hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Home
              </a>
            </li>
            <li className="border-b border-slate-950">
              <a
                href="#menu"
                className="block px-4 py-2 font-bold hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Menu
              </a>
            </li>
            <li className="border-b border-slate-950">
              <a
                href="#gallery"
                className="block px-4 py-2 font-bold hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Gallery
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="block px-4 py-2 font-bold hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-600"
                onClick={closeNav}
              >
                Contact
              </a>
            </li>
          </ul>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="hero"
        className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center py-12 px-4"
      >
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Authentic Italian Pasta
          </h2>
          <p className="mb-6 text-lg">
            Hand‑crafted recipes, fresh ingredients, and a warm atmosphere.
          </p>
          <a
            href="tel:+1234567890"
            className="inline-block bg-rose-500 text-white border-3 border-slate-950 font-black uppercase tracking-wider hover:bg-rose-600 text-xs px-5 py-2.5 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)] rounded-xl"
          >
            <PhoneIcon className="inline w-4 h-4 mr-2" />
            Call Now
          </a>
        </div>
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img
            src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop"
            alt="Delicious pasta plate"
            className="rounded-2xl border-4 border-slate-950 shadow-[6px_6px_0px_0px_rgba(244,63,94,1)]"
            loading="lazy"
          />
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="max-w-7xl mx-auto py-12 px-4">
        <h3 className="text-3xl font-bold mb-8 text-center">Our Menu</h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, idx) => (
            <div key={idx} className="bg-white border-4 border-slate-950 shadow-[6px_6px_0px_0px_rgba(244,63,94,1)] hover:shadow-[8px_8px_0px_0px_rgba(244,63,94,1)] p-6 transition-all rounded-2xl text-slate-950">
              <h4 className="font-bold text-xl mb-2">{item.name}</h4>
              <p className="text-sm mb-4">{item.description}</p>
              <span className="badge bg-rose-400 text-white border-2 border-slate-950 font-bold uppercase text-[10px] shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="max-w-7xl mx-auto py-12 px-4">
        <h3 className="text-3xl font-bold mb-8 text-center">Gallery</h3>
        <div className="relative max-w-3xl mx-auto">
          <img
            src={galleryImages[galleryIndex].src}
            alt={galleryImages[galleryIndex].alt}
            className="w-full h-auto rounded-2xl border-4 border-slate-950 shadow-[6px_6px_0px_0px_rgba(244,63,94,1)]"
            loading="lazy"
          />
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-rose-500 text-white p-2 rounded-full hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600"
            aria-label="Previous image"
          >
            <ArrowRightIcon className="w-5 h-5 transform rotate-180" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-rose-500 text-white p-2 rounded-full hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600"
            aria-label="Next image"
          >
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="flex justify-center mt-4 space-x-2">
          {galleryImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setGalleryIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === galleryIndex ? "bg-rose-600" : "bg-rose-300"
              }`}
              aria-label={`Select image ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto py-12 px-4">
        <h3 className="text-3xl font-bold mb-8 text-center">Visit Us</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className="border-4 border-slate-950 rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(244,63,94,1)]">
            <iframe
              title="Pasta Shop Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019918592437!2d-122.40135028468186!3d37.78583497975671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c5b5c5d5b%3A0x4a5b5c5d5e5f6a7b!2s123%20Noodle%20Lane%2C%20Flavor%20Town%2C%20CA%2094103!5e0!3m2!1sen!2sus!4v1690000000000"
              width="100%"
              height="300"
              allowFullScreen={false}
              loading="lazy"
              className="border-0"
            ></iframe>
          </div>
          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-4">
            <p className="flex items-center">
              <MapPinIcon className="w-5 h-5 mr-2" />
              123 Noodle Lane, Flavor Town, CA 94103
            </p>
            <p className="flex items-center">
              <PhoneIcon className="w-5 h-5 mr-2" />
              <a
                href="tel:+1234567890"
                className="underline hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600"
              >
                +1 (234) 567‑890
              </a>
            </p>
            <p className="flex items-center">
              <MailIcon className="w-5 h-5 mr-2" />
              <a
                href="mailto:info@pastashop.com"
                className="underline hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-600"
              >
                info@pastashop.com
              </a>
            </p>
            <p className="flex items-center">
              <CalendarIcon className="w-5 h-5 mr-2" />
              Mon‑Fri: 11:00 AM – 9:00 PM
            </p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=123+Noodle+Lane+Flavor+Town+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-cyan-300 text-slate-950 border-2 border-slate-950 font-extrabold text-xs rounded-xl px-4 py-2 mt-4 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-rose-600"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rose-400 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; {new Date().getFullYear()} Pasta Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}