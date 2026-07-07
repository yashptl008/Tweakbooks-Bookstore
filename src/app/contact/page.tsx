import React from "react";
import ContactForm from "@/components/ContactForm";
import { Phone, MapPin, Clock, MessageSquare, Compass } from "lucide-react";

export default function ContactPage() {
  const phoneNumber = "919328291864";
  const whatsappMessage = encodeURIComponent(
    "Hello Magan Lal, I have a query about a book at Tweakbooks bookstore!"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* LocalBusiness Schema structured SEO data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BookStore",
            "name": "Tweakbooks",
            "image": "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400",
            "@id": "https://tweakbooks.com",
            "url": "https://tweakbooks.com",
            "telephone": "+919328291864",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Station Road, Near Sardar Patel Statue",
              "addressLocality": "Bardoli",
              "addressRegion": "Gujarat",
              "postalCode": "394601",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday"
              ],
              "opens": "09:00",
              "closes": "20:30"
            }
          })
        }}
      />

      {/* Header Banner */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-50 text-maroon-700 text-xs font-semibold uppercase tracking-wider">
          <Compass size={14} />
          <span>Locate & Contact Us</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          Get in Touch
        </h1>
        <p className="text-sm sm:text-base text-stone-555 leading-relaxed">
          Have a question about book buybacks, rental options, or inventory stock? Magan Lal is here to help. Reach out directly or visit our station road bookstore.
        </p>
      </section>

      {/* Split details and form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Side: Contact Information & Map */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900">Store Directory</h2>
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
              Tweakbooks has been operating from the same Station Road location in Bardoli, Gujarat since 1996.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Box 1: Address */}
            <div className="bg-cream-50/50 p-5 rounded-2xl border border-cream-300/40 space-y-2.5">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-cream-300/30 text-maroon-600 shadow-sm">
                <MapPin size={20} />
              </div>
              <h3 className="font-bold text-stone-900 text-sm sm:text-base">Physical Location</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Tweakbooks Bookstore, Station Road, Near Sardar Patel Statue, Bardoli, Gujarat - 394601, India
              </p>
            </div>

            {/* Box 2: Hours */}
            <div className="bg-cream-50/50 p-5 rounded-2xl border border-cream-300/40 space-y-2.5">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-cream-300/30 text-maroon-600 shadow-sm">
                <Clock size={20} />
              </div>
              <h3 className="font-bold text-stone-900 text-sm sm:text-base">Business Hours</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Mon - Sat: 9:00 AM - 8:30 PM
                <br />
                Sunday: Closed
              </p>
            </div>

            {/* Box 3: Call triggers */}
            <div className="bg-cream-50/50 p-5 rounded-2xl border border-cream-300/40 space-y-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-cream-300/30 text-maroon-600 shadow-sm">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">Direct Phone Call</h3>
                <p className="text-[10px] text-stone-400">Click below to dial Magan Lal</p>
              </div>
              <a
                href="tel:+919328291864"
                className="w-full text-center py-2.5 bg-maroon-500 hover:bg-maroon-600 text-white rounded-xl text-xs font-bold transition-colors inline-block shadow-sm"
              >
                Call: +91 9328291864
              </a>
            </div>

            {/* Box 4: WhatsApp chat */}
            <div className="bg-cream-50/50 p-5 rounded-2xl border border-cream-300/40 space-y-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-cream-300/30 text-maroon-600 shadow-sm">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">WhatsApp Messenger</h3>
                <p className="text-[10px] text-stone-400">Instantly query Magan Lal on chat</p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors inline-block shadow-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Map Section */}
          <div className="w-full h-80 rounded-2xl overflow-hidden border border-cream-300 shadow-inner">
            <iframe
              title="Tweakbooks Location Map page"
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

        {/* Right Side: Interactive Form */}
        <div className="lg:col-span-5">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
