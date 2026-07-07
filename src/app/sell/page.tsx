import React from "react";
import SellBookForm from "@/components/SellBookForm";
import {
  FileText,
  UserCheck,
  CreditCard,
  BookOpen,
  ShieldAlert,
  Sparkles,
  HelpCircle,
} from "lucide-react";

export default function SellPage() {
  const steps = [
    {
      icon: <FileText size={22} className="text-maroon-600" />,
      title: "1. Submit Book Details",
      desc: "Fill out our quick online form. Upload a cover photo, specify the category, and provide brief notes about the book's current condition.",
    },
    {
      icon: <UserCheck size={22} className="text-maroon-600" />,
      title: "2. Magan Lal Reviews",
      desc: "Magan Lal will review your submission details, cross-referencing our current inventory and demand. We approve or follow up within 24-48 hours.",
    },
    {
      icon: <CreditCard size={22} className="text-maroon-600" />,
      title: "3. Agree on Price",
      desc: "We propose a fair cash buyout or store credit value. Refurbishment costs (like rebinding) are factored in to give you the highest possible payout.",
    },
    {
      icon: <BookOpen size={22} className="text-maroon-600" />,
      title: "4. Exchange & Get Paid",
      desc: "Drop off your books at our Bardoli Station Road store, or ship them to us. Once verified, we release your cash payment or credit immediately.",
    },
  ];

  const faqs = [
    {
      q: "What types of books do you accept?",
      a: "We currently buy back books matching our core categories: Fanfiction (physically bound copies), Manga volumes, Educational books (school/college textbooks, preparation guides), and Biographies. Other genres may be accepted in-person at the store.",
    },
    {
      q: "What condition criteria must books meet?",
      a: "We accept books in varying conditions. Cover tears, bent spines, and worn covers are acceptable since we run a professional refurbishment process. However, books must have all pages intact, minimal ink writing on interior pages, and be free from heavy water damage.",
    },
    {
      q: "How does the pricing evaluation work?",
      a: "We evaluate books based on current demand, category, condition, and estimated refurbishment costs. Generally, books in excellent condition receive 30-50% of their original cover price, while books requiring rebinding or repair will receive slightly lower offers.",
    },
    {
      q: "Can I receive store credit instead of cash?",
      a: "Yes! In fact, choosing Tweakbooks store credit earns you a 15% bonus on your book's evaluated buyback value, which you can use immediately toward purchasing new books or renting college textbooks.",
    },
    {
      q: "Do I have to live in Bardoli to sell?",
      a: "No! While local drop-off at our station road bookstore is the fastest way to get paid, you can submit your requests online and ship the books to our Bardoli address. We reimburse standard shipping costs for approved orders exceeding 5 books.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* Intro Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-50 text-maroon-700 text-xs font-semibold uppercase tracking-wider">
          <Sparkles size={14} />
          <span>Turn Pages into Cash</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          Sell Your Read Books Back to Us
        </h1>
        <p className="text-sm sm:text-base text-stone-550 leading-relaxed">
          Clean out your bookshelf and support sustainable reading in Bardoli. Magan Lal refurbishes bought-back copies, rebinding them for resale at discounted rates.
        </p>
      </section>

      {/* Main split form and process */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Side: Step-by-Step workflow */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-stone-900">How the Program Works</h2>
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
              We have designed a simple, transparent process to make book recycling rewarding and community-centric.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-cream-50/50 p-5 rounded-2xl border border-cream-300/40 space-y-3"
              >
                <div className="w-10 h-10 bg-white shadow-sm rounded-lg flex items-center justify-center border border-cream-300/30">
                  {step.icon}
                </div>
                <h3 className="font-bold text-stone-900 text-sm sm:text-base">{step.title}</h3>
                <p className="text-xs text-stone-550 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Condition Warning Card */}
          <div className="bg-amber-50/30 border border-amber-200/60 p-5 rounded-2xl flex gap-3 text-xs text-amber-850">
            <ShieldAlert size={20} className="text-amber-600 shrink-0" />
            <div className="space-y-1">
              <h4 className="font-bold text-amber-900">Important Note on Book Authenticity</h4>
              <p className="text-stone-600 leading-relaxed">
                Tweakbooks does not purchase pirated, photo-copied, or illegally printed books. All textbooks and manga volumes are rigorously checked for publisher integrity before final payouts are completed.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <div className="lg:col-span-5">
          <SellBookForm />
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className="max-w-4xl mx-auto space-y-6 pt-8 border-t border-cream-300/60">
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 text-center flex items-center justify-center gap-2">
          <HelpCircle className="text-maroon-500" size={24} />
          <span>Frequently Asked Questions</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group bg-white rounded-2xl border border-cream-300/50 hover:border-cream-300 transition-colors shadow-sm p-4 cursor-pointer focus:outline-none"
            >
              <summary className="font-serif font-bold text-stone-900 text-sm sm:text-base flex justify-between items-center list-none select-none">
                <span>{faq.q}</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform duration-200 pl-4">
                  ▼
                </span>
              </summary>
              <p className="text-xs sm:text-sm text-stone-550 leading-relaxed mt-3 pt-3 border-t border-stone-50 cursor-text">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
