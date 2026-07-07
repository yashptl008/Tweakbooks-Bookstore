"use client";

import React from "react";

export default function WhatsAppButton() {
  const phoneNumber = "919328291864"; // India country code 91 + phone number
  const message = encodeURIComponent(
    "Hello Magan Lal, I am visiting the Tweakbooks website and have a query regarding buying/renting books!"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-30 right-4 sm:right-6 bottom-20 sm:bottom-6 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      {/* Icon */}
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.588 1.453 5.407 1.454 5.378 0 9.754-4.374 9.757-9.742.002-2.6-1.009-5.044-2.847-6.884-1.838-1.84-4.287-2.853-6.893-2.854-5.38 0-9.757 4.376-9.76 9.743-.001 1.838.485 3.633 1.408 5.2l-.926 3.379 3.461-.908zm11.365-7.399c-.3-.15-1.772-.875-2.046-.975-.276-.1-.476-.15-.676.15-.2.3-.772.975-.947 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.793-1.49-1.772-1.665-2.072-.175-.3-.019-.463.13-.612.135-.135.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.625-.925-2.225-.244-.589-.491-.51-.676-.52-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.22 5.11 4.52.714.31 1.27.496 1.703.634.717.228 1.368.196 1.884.119.575-.085 1.772-.725 2.022-1.425.25-.7 0-1.3-.075-1.425-.075-.125-.275-.2-.575-.35z" />
      </svg>

      {/* Hover tooltip label (Desktop only) */}
      <span className="absolute right-16 bg-stone-900 text-stone-100 text-xs font-semibold px-3 py-1.5 rounded-md shadow-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap border border-stone-800">
        Chat with Magan Lal
      </span>
    </a>
  );
}
