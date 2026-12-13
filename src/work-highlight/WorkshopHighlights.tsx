"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  Star,
  MapPin,
  Calendar,
  Users,
  Building2,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "The AI workshop opened our students' eyes to the possibilities of technology. The live demonstrations were engaging and easy to understand. It was a wonderful learning experience for everyone.",
    author: "Ms. Priya Sharma",
    role: "Principal",
    institution: "Delhi Public School",
    location: "New Delhi",
    date: "October 2023",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    quote: "Our college students benefited immensely from the hands-on web development session. The practical approach made complex concepts much clearer and students are now excited to build their own projects.",
    author: "Dr. Rajesh Verma",
    role: "HOD, Computer Science",
    institution: "ABC Institute of Technology",
    location: "Bangalore",
    date: "November 2023",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    quote: "A highly professional and well-structured cybersecurity awareness session. The students learned practical safety measures they can use daily. The team was very knowledgeable and engaging.",
    author: "Mrs. Anjali Desai",
    role: "Training Coordinator",
    institution: "SkillTech Training Institute",
    location: "Mumbai",
    date: "January 2024",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
];

export default function WorkshopHighlights() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#101B2D] py-12 text-white sm:py-16"
    >
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-sky-500/[0.05] blur-[120px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-amber-400/[0.03] blur-[120px]" />

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-10">
        
        {/* ─── HEADER ─── */}
        <div className="mb-10 w-full md:mb-12">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            What They Say About Us
          </h2>

          <p className="w-full max-w-[580px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Take a look at what educators and institutions have to say about our technology workshops.
          </p>
        </div>  

        {/* ─── PREMIUM TESTIMONIAL SLIDER ─── */}
        <div className="relative">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-0 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#121E30] shadow-2xl">
            
            {/* LEFT: Author Image */}
            <div className="relative h-[300px] lg:h-auto overflow-hidden bg-[#0F1A29]">
              <img 
                src={current.image} 
                alt={current.author}
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
              />
              {/* Gradient Overlay for blending */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#121E30] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#121E30]" />
            </div>

            {/* RIGHT: Quote & Details */}
            <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[12px] sm:text-[13.5px] font-light leading-relaxed text-slate-200 mb-10">
                "{current.quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-8">
                <div>
                  <p className="font-semibold text-white text-[16px] sm:text-[18px]">{current.author}</p>
                  <p className="text-[12px] md:text-[13px] text-sky-400 mt-1">{current.role}</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <Building2 size={15} className="text-sky-400/70" />
                    {current.institution}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-sky-400/70" />
                    {current.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={15} className="text-sky-400/70" />
                    {current.date}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 flex items-center justify-between">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "w-10 bg-sky-400" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button 
                onClick={prev}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-slate-400 transition-all hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-400"
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={next}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-slate-400 transition-all hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-400"
                aria-label="Next testimonial"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* ─── BOTTOM CTA ─── */}
        <div className="relative mt-12 md:mt-14 overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-r from-[#121E30] to-[#152438] p-8 sm:p-12 text-center sm:text-left shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-400/[0.08] blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl">

              <h3 className="text-[14px] sm:text-[18px] font-semibold text-white">
                Interested in Organising a Technology Workshop?
              </h3>
            </div>

            <Link
              href="/request-a-workshop"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 text-[12px] text-[#101B2D] hover:bg-amber-300 sm:px-8 sm:text-[13.5px]"
            >
              Request a Workshop
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}