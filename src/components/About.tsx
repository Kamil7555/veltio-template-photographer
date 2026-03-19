import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { photographer } from "@/data/photographer";

export default function About() {
  const { about } = photographer;
  const paragraphs = about.bio.split("\n\n");

  return (
    <section id="o-mne" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Photo */}
          <ScrollReveal width="100%">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />
            </div>
          </ScrollReveal>

          {/* Text */}
          <ScrollReveal delay={0.2} width="100%">
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight mb-8">
              O mně
            </h2>

            <div className="space-y-4">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-text-secondary leading-relaxed text-base md:text-lg">
                  {p}
                </p>
              ))}
            </div>

            {/* Stats */}
            {(about.experience || about.eventsCount) && (
              <div className="flex gap-8 mt-8 pt-8 border-t border-border">
                {about.experience && (
                  <div>
                    <span className="block font-display text-3xl text-accent font-light">
                      {about.experience.split(" ")[0]}
                    </span>
                    <span className="text-text-muted text-xs uppercase tracking-widest">
                      {about.experience.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                )}
                {about.eventsCount && (
                  <div>
                    <span className="block font-display text-3xl text-accent font-light">
                      {about.eventsCount.split(" ")[0]}
                    </span>
                    <span className="text-text-muted text-xs uppercase tracking-widest">
                      {about.eventsCount.split(" ").slice(1).join(" ")}
                    </span>
                  </div>
                )}
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
