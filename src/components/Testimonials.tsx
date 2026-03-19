import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { photographer } from "@/data/photographer";

export default function Testimonials() {
  return (
    <section id="reference" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <ScrollReveal width="100%" className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight">
            Co říkají klienti
          </h2>
          <div className="w-16 h-px bg-accent mx-auto mt-6" />
        </ScrollReveal>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {photographer.testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.15} width="100%">
              <div className="bg-surface border border-border p-8 md:p-10 h-full flex flex-col">
                {/* Quote mark */}
                <span className="font-display text-6xl text-accent/30 leading-none -mb-2 select-none">
                  &ldquo;
                </span>

                {/* Quote text */}
                <p className="text-text-secondary leading-relaxed italic flex-1">
                  {t.quote}
                </p>

                {/* Divider */}
                <div className="w-8 h-px bg-accent/40 my-6" />

                {/* Author */}
                <div>
                  <p className="font-display text-lg text-text-primary">{t.name}</p>
                  {t.role && (
                    <p className="text-text-muted text-xs uppercase tracking-wider mt-1">
                      {t.role}
                    </p>
                  )}
                  {t.event && (
                    <p className="text-text-muted text-xs mt-1">{t.event}</p>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
