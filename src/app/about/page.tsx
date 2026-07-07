import React from "react";
import Link from "next/link";
import { Award, Compass, Heart, Globe, Sparkles, Quote, Calendar } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    {
      year: "1996",
      title: "Founding by Magan Lal",
      desc: "Yash Patel opened Tweakbooks as a small book stall on Station Road, Bardoli, with a focus on local language novels and biographies.",
    },
    {
      year: "2005",
      title: "Educational Reference Expansion",
      desc: "Recognising the needs of college and high school students in South Gujarat, Tweakbooks expanded to offer educational guides and textbooks.",
    },
    {
      year: "2012",
      title: "Manga & Anime Corner Launches",
      desc: "To cater to a younger generation, Magan Lal added a curated section for Japanese Manga, which quickly became the store&apos;s top footfall driver.",
    },
    {
      year: "2018",
      title: "Refurbished Books Program",
      desc: "Tweakbooks pioneered the local buyback and repair program, binding pre-loved books to offer high-quality reading at half the retail cost.",
    },
    {
      year: "2026",
      title: "The Digital Era",
      desc: "Tweakbooks launches its online shop, rental cost estimators, and Book Wikipedia, bridging the physical library with digital convenience.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      {/* 1. Header Banner */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-50 text-maroon-700 text-xs font-semibold uppercase tracking-wider">
          <Compass size={14} />
          <span>Our Story & Mission</span>
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          About Tweakbooks Bookstore
        </h1>
        <p className="text-sm sm:text-base text-stone-550 leading-relaxed">
          Serving the readers, students, and anime enthusiasts of Bardoli, Gujarat, for over three decades with trust, quality, and passion.
        </p>
      </section>

      {/* 2. Brand Value Quote */}
      <section className="bg-gradient-to-r from-maroon-700 to-maroon-900 text-white rounded-3xl p-8 sm:p-12 shadow-md relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none" />
        <Quote className="mx-auto text-gold-400 mb-6 opacity-80" size={40} />
        <p className="font-serif text-lg sm:text-2xl max-w-3xl mx-auto leading-relaxed italic">
          &ldquo;A book is not meant to sit on a shelf gathering dust. It is meant to be held, read, rented, repaired, and passed on. A rebound spine holds just as much magic as a fresh one.&rdquo;
        </p>
        <span className="block mt-4 text-xs sm:text-sm font-bold text-gold-400 uppercase tracking-widest font-sans">
          — Magan Lal, Founder of Tweakbooks
        </span>
      </section>

      {/* 3. Magan Lal Profile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Collage/Photo Mockup */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 sm:w-72 h-80 bg-stone-900 rounded-3xl shadow-xl overflow-hidden border border-cream-300 flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-stone-850 to-stone-950">
            <div className="border border-gold-500/20 w-full h-full rounded-2xl flex flex-col justify-between p-6 text-white text-center">
              <span className="font-serif text-lg tracking-wider text-gold-400 font-bold block">MAGAN LAL</span>
              <div className="space-y-1">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest">Founder & Owner</p>
                <p className="text-xs italic text-stone-300">Serving Bardoli since 1996</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
            Meet Magan Lal
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            In 1996, Magan Lal noticed that student research guides and manga novels were difficult for local students to acquire in Bardoli. Starting with a modest collection of biographies and regional classics, he built a local hub for literature.
          </p>
          <p className="text-sm text-stone-600 leading-relaxed">
            Today, Magan Lal operates the physical store personally every day (except Sundays!), greeting customers by name and maintaining the community-led Sell-Back and Refurbishment programs. His goal remains the same: ensuring that everyone in South Gujarat has affordable access to reading material.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="bg-maroon-500 hover:bg-maroon-600 text-white font-bold px-6 py-3 rounded-xl text-xs transition-colors shadow-sm"
            >
              Get in Touch with Magan Lal
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Core Values Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">Our Core Principles</h2>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
            These values have guided our bookstore&apos;s daily operation for over three decades.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-cream-300/40 shadow-sm space-y-3">
            <Heart className="text-maroon-500" size={24} />
            <h3 className="font-serif text-base font-bold text-stone-950">Community First</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We participate actively in local school book drives and community reading festivals across Bardoli.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-cream-300/40 shadow-sm space-y-3">
            <Sparkles className="text-maroon-500" size={24} />
            <h3 className="font-serif text-base font-bold text-stone-950">Sustainable Reading</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Our rebound refurbished books decrease paper waste and keep classic literature out of landfills.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-cream-300/40 shadow-sm space-y-3">
            <Award className="text-maroon-500" size={24} />
            <h3 className="font-serif text-base font-bold text-stone-950">Uncompromising Trust</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We check every book&apos;s condition details and page count manually to guarantee high reading standards.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-cream-300/40 shadow-sm space-y-3">
            <Globe className="text-maroon-500" size={24} />
            <h3 className="font-serif text-base font-bold text-stone-950">Inclusive Access</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Our low-cost daily rental pricing ensures students can access textbooks without high upfront purchases.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Timeline Milestones */}
      <section className="space-y-10 pt-8 border-t border-cream-300/60">
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900 text-center">
          Our Historic Journey
        </h2>

        <div className="relative max-w-3xl mx-auto space-y-8 pl-6 border-l-2 border-maroon-200">
          {milestones.map((milestone, idx) => (
            <div key={idx} className="relative space-y-2">
              {/* timeline point dot */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-maroon-500 border-4 border-white shadow" />
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-maroon-600 font-mono flex items-center gap-1">
                  <Calendar size={14} />
                  {milestone.year}
                </span>
                <span className="text-stone-300">•</span>
                <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900">{milestone.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-550 leading-relaxed">
                {milestone.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
