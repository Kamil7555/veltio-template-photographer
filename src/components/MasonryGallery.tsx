"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useLightbox } from "@/hooks/useLightbox";
import Lightbox from "./Lightbox";
import { photographer } from "@/data/photographer";

export default function MasonryGallery() {
  const lightbox = useLightbox();
  const works = photographer.selectedWorks;

  return (
    <>
      <section id="vybrane-prace" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Title */}
          <ScrollReveal width="100%" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight">
              Vybrané práce
            </h2>
            <div className="w-16 h-px bg-accent mx-auto mt-6" />
          </ScrollReveal>

          {/* Masonry grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3">
            {works.map((photo, i) => (
              <ScrollReveal key={i} delay={(i % 4) * 0.08} width="100%">
                <button
                  onClick={() => lightbox.open(works, i)}
                  className="relative w-full mb-3 break-inside-avoid overflow-hidden group cursor-pointer block"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    unoptimized
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-end justify-start p-4">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-[10px] tracking-widest text-white/60 uppercase">
                      {String(i + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox.isOpen && (
        <Lightbox
          photos={lightbox.photos}
          currentIndex={lightbox.currentIndex}
          onClose={lightbox.close}
          onNext={lightbox.next}
          onPrev={lightbox.prev}
        />
      )}
    </>
  );
}
