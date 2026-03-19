"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import AlbumDetail from "./AlbumDetail";
import { photographer } from "@/data/photographer";
import type { Album } from "@/types/photographer";

export default function AlbumGrid() {
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

  return (
    <>
      <section id="portfolio" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          {/* Title */}
          <ScrollReveal width="100%" className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight">
              Portfolio
            </h2>
            <div className="w-16 h-px bg-accent mx-auto mt-6" />
          </ScrollReveal>

          {/* Album grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {photographer.albums.map((album, i) => (
              <ScrollReveal key={album.slug} delay={i * 0.1} width="100%">
                <button
                  onClick={() => setSelectedAlbum(album)}
                  className="relative aspect-[4/5] w-full overflow-hidden group cursor-pointer text-left"
                >
                  <Image
                    src={album.cover.src}
                    alt={album.cover.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
                  {/* Info at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                    <h3 className="font-display text-2xl md:text-3xl font-light text-white">
                      {album.title}
                    </h3>
                    <p className="text-white/50 text-xs tracking-widest uppercase mt-2">
                      {album.photos.length} fotografií
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Album detail modal */}
      <AnimatePresence>
        {selectedAlbum && (
          <AlbumDetail
            album={selectedAlbum}
            onClose={() => setSelectedAlbum(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
