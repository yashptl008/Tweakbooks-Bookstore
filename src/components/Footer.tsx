import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-24 lg:pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand & Mission */}
          <div>
            <span className="font-serif text-2xl font-extrabold tracking-tight text-white block mb-4">
              Tweak<span className="text-gold-500">books</span>
            </span>
            <p className="text-sm text-stone-400 mb-6 leading-relaxed">
              Bardoli&apos;s beloved local bookstore since 1996. Dedicated to building community, promoting reading, and making books accessible through buybacks, rentals, and refurbishments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-stone-800 hover:bg-maroon-500 text-white rounded-full transition-colors duration-200" aria-label="Facebook">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-stone-800 hover:bg-maroon-500 text-white rounded-full transition-colors duration-200" aria-label="Instagram">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-stone-800 hover:bg-maroon-500 text-white rounded-full transition-colors duration-200" aria-label="Twitter">
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/shop" className="hover:text-gold-500 transition-colors duration-200">
                  Shop Catalog
                </Link>
              </li>
              <li>
                <Link href="/rent" className="hover:text-gold-500 transition-colors duration-200">
                  Book Rental Service
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-gold-500 transition-colors duration-200">
                  Sell Your Books
                </Link>
              </li>
              <li>
                <Link href="/wiki" className="hover:text-gold-500 transition-colors duration-200">
                  Book Wikipedia
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-500 transition-colors duration-200">
                  About Magan Lal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-500 transition-colors duration-200">
                  Get in Touch
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Store Info</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <span>
                  Tweakbooks Bookstore,
                  <br />
                  Station Road, Near Sardar Patel Statue,
                  <br />
                  Bardoli, Gujarat - 394601, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <a href="tel:+919328291864" className="hover:text-gold-500 transition-colors duration-200 font-medium">
                  +91 9328291864 (Magan Lal)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <a href="mailto:magan@tweakbooks.com" className="hover:text-gold-500 transition-colors duration-200">
                  magan@tweakbooks.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <span>
                  Mon - Sat: 9:00 AM - 8:30 PM
                  <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>

          {/* Location Map Embed */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4">Find Us</h3>
            <div className="w-full h-44 rounded-md overflow-hidden border border-stone-800">
              <iframe
                title="Tweakbooks Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14886.643329061614!2d73.10928929999999!3d21.12607865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d3721.285816043257!2d73.11664119999999!3d21.1211751!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-500 gap-4">
          <p>© {currentYear} Tweakbooks. All Rights Reserved. Established in Bardoli, Gujarat in 1996.</p>
          <div className="flex gap-4">
            <Link href="/about" className="hover:underline">
              Our Story
            </Link>
            <Link href="/contact" className="hover:underline">
              Business Hours
            </Link>
            <Link href="/admin" className="hover:underline">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
