import { Mail, Phone, Instagram, Facebook } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { photographer } from "@/data/photographer";

export default function Contact() {
  const { contact } = photographer;

  return (
    <section id="kontakt" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Title */}
        <ScrollReveal width="100%">
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight mb-4">
            Pojďme spolupracovat
          </h2>
          <p className="text-text-secondary text-lg mb-16">
            Těším se na vaši zprávu
          </p>
        </ScrollReveal>

        {/* Contact info */}
        <ScrollReveal delay={0.2} width="100%">
          <div className="flex flex-col items-center gap-6">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-3 text-text-secondary hover:text-accent transition-colors text-lg"
            >
              <Mail className="w-5 h-5" />
              {contact.email}
            </a>

            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-3 text-text-secondary hover:text-accent transition-colors text-lg"
              >
                <Phone className="w-5 h-5" />
                {contact.phone}
              </a>
            )}
          </div>
        </ScrollReveal>

        {/* Social links */}
        <ScrollReveal delay={0.3} width="100%">
          <div className="flex items-center justify-center gap-8 mt-12">
            {contact.instagram && (
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span className="text-sm tracking-wider uppercase">Instagram</span>
              </a>
            )}
            {contact.facebook && (
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span className="text-sm tracking-wider uppercase">Facebook</span>
              </a>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
