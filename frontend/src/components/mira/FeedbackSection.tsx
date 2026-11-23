"use client";

import React from "react";

const FEEDBACK_GALLERY = [
  { id: 1, image: "/images/mira/gallery-10.png", alt: "Customer feedback Thúy Shop 1" },
  { id: 2, image: "/images/mira/gallery-11.png", alt: "Customer feedback Thúy Shop 2" },
  { id: 3, image: "/images/mira/gallery-12.png", alt: "Customer feedback Thúy Shop 3" },
  { id: 4, image: "/images/mira/gallery-9.png", alt: "Customer feedback Thúy Shop 4" },
  { id: 5, image: "/images/mira/gallery-18.png", alt: "Customer feedback Thúy Shop 5" },
  { id: 6, image: "/images/mira/gallery-20.png", alt: "Customer feedback Thúy Shop 6" },
];

export default function FeedbackSection() {
  return (
    <section className="py-14 md:py-20 bg-[#FAF9F6] border-b border-[#EAE6E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title: Left-aligned clean title like Image 5 */}
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#3D2B1F] tracking-tight">
            Our feedbacks
          </h2>
        </div>

        {/* Feedback Cards Row matching Image 5 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto pb-4">
          {FEEDBACK_GALLERY.map((item) => (
            <div
              key={item.id}
              className="bg-[#F5EFEB] border border-[#E5DFD6] flex flex-col items-center justify-between p-2.5 sm:p-3 relative group hover:shadow-md transition-all duration-300"
            >
              {/* Card Header: Elegant cursive script "Feedback" like Image 5 */}
              <div className="w-full text-center py-1 sm:py-2">
                <span className="font-serif italic text-base sm:text-lg text-[#7A5B47] tracking-wider block drop-shadow-2xs select-none">
                  Feedback
                </span>
              </div>

              {/* Photo: Exact feedback image - NO rounded corners */}
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-white border border-[#EAE4DC] flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                  }}
                />
              </div>

              {/* Card Footer: Cute outline ribbon bow icon centered at bottom like Image 5 */}
              <div className="pt-2 sm:pt-3 pb-1 flex items-center justify-center">
                <svg
                  className="w-6 h-5 text-[#8C6B56] transition-transform duration-300 group-hover:scale-110"
                  viewBox="0 0 28 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  {/* Left bow loop */}
                  <path d="M14 10C11 5 4 4 4 9C4 13 11 11 14 10Z" fill="#FBF8F5" stroke="currentColor" />
                  {/* Right bow loop */}
                  <path d="M14 10C17 5 24 4 24 9C24 13 17 11 14 10Z" fill="#FBF8F5" stroke="currentColor" />
                  {/* Center knot */}
                  <circle cx="14" cy="10" r="2.2" fill="#8C6B56" stroke="currentColor" />
                  {/* Left ribbon tail */}
                  <path d="M12.5 12L9 18" stroke="currentColor" strokeLinecap="round" />
                  {/* Right ribbon tail */}
                  <path d="M15.5 12L19 18" stroke="currentColor" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
