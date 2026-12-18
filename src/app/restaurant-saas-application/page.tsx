"use client";
import React, { useState } from "react";
import Image from "next/image";
import CaseStudyTemplate from "@/components/CaseStudyTemplate";
import { CaseStudyData } from "@/types/case-study";
import pageData from "@/data/restaurant-saas-application.json";

const MOBILE_PREVIEWS = new Set([
  "/case-studies/restaurant-saas/preview-3.png",
  "/case-studies/restaurant-saas/preview-4.png",
  "/case-studies/restaurant-saas/preview-5.png",
  "/case-studies/restaurant-saas/preview-6.png",
  "/case-studies/restaurant-saas/preview-7.png",
  "/case-studies/restaurant-saas/preview-8.png",
  "/case-studies/restaurant-saas/preview-9.png",
  "/case-studies/restaurant-saas/preview-10.png",
  "/case-studies/restaurant-saas/preview-11.png",
  "/case-studies/restaurant-saas/preview-18.png",
]);

export default function RestaurantSaaSApplicationPage() {
  const sliderImages = pageData.sliderImages ?? [];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % sliderImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const customPreviews = (
    <div id="previews" className="w-full bg-white pt-10 pb-16 border-t border-gray-100 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-8 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">Platform Previews</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explore the custom SuperAdmin, restaurant admin, and customer-facing ordering interfaces.
        </p>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pb-10">
        <div className="relative w-full overflow-hidden border border-gray-200/50 rounded-2xl bg-zinc-50/50 py-8 px-4 shadow-inner flex flex-col items-center">
          <div className="relative w-full h-[480px] md:h-[640px] flex justify-center items-center perspective-[1000px]">
            {sliderImages.map((src, idx) => {
              let offset = idx - currentImageIndex;
              if (offset < -Math.floor(sliderImages.length / 2)) offset += sliderImages.length;
              if (offset > Math.floor(sliderImages.length / 2)) offset -= sliderImages.length;

              const isVisible = Math.abs(offset) <= 2;
              const isMobile = MOBILE_PREVIEWS.has(src);

              return (
                <div
                  key={idx}
                  className="absolute transition-all duration-500 ease-in-out cursor-pointer"
                  style={{
                    transform: `translateX(${offset * 75}%) scale(${1 - Math.abs(offset) * 0.22})`,
                    zIndex: 30 - Math.abs(offset),
                    opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.38,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  onClick={() => setCurrentImageIndex(idx)}
                >
                  {isMobile ? (
                    /* Mobile Phone Frame */
                    <div className="w-[220px] md:w-[265px] rounded-[2.2rem] p-2.5 bg-zinc-900 shadow-2xl border-2 border-zinc-800 flex flex-col">
                      <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-zinc-700 shrink-0" />
                      <div className="relative w-full aspect-[9/19.5] rounded-[1.5rem] overflow-hidden bg-zinc-900">
                        <Image
                          src={src}
                          alt={`Restaurant SaaS Mobile Preview ${idx + 1}`}
                          fill
                          className="object-cover object-top scale-[1.01]"
                          unoptimized={true}
                        />
                      </div>
                    </div>
                  ) : (
                    /* Desktop Window Frame */
                    <div className="w-[300px] sm:w-[480px] md:w-[700px] rounded-2xl p-2 bg-zinc-900 shadow-2xl border-2 border-zinc-800 flex flex-col">
                      <div className="h-7 px-2 flex items-center gap-2 shrink-0">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <div className="mx-auto w-40 sm:w-56 h-4 rounded bg-zinc-800 border border-zinc-700 text-[10px] text-zinc-400 flex items-center justify-center truncate px-2">
                          app.restaurant-saas.com
                        </div>
                      </div>
                      <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-zinc-900">
                        <Image
                          src={src}
                          alt={`Restaurant SaaS Desktop Preview ${idx + 1}`}
                          fill
                          className="object-cover object-top scale-[1.015]"
                          unoptimized={true}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Left Arrow */}
          <button
            onClick={prevImage}
            aria-label="Previous preview"
            className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 bg-white hover:bg-zinc-100 text-blue-600 p-3 md:p-4 rounded-full shadow-lg transition-all z-40 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextImage}
            aria-label="Next preview"
            className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 bg-white hover:bg-zinc-100 text-blue-600 p-3 md:p-4 rounded-full shadow-lg transition-all z-40 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Indicators */}
          <div className="mt-8 flex justify-center gap-2 z-10 flex-wrap px-4">
            {sliderImages.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Go to preview ${idx + 1}`}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${currentImageIndex === idx ? "bg-blue-600 w-8" : "bg-gray-300 hover:bg-gray-400 w-2.5"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return <CaseStudyTemplate data={pageData as CaseStudyData} customPreviews={customPreviews} />;
}
