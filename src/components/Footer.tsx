import { photographer } from "@/data/photographer";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-muted">
        <span className="font-display text-base tracking-wide text-text-secondary">
          {photographer.name}
        </span>
        <a
          href="https://veltio.cz"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          Tvorba webu: Veltio.cz
        </a>
        <span>&copy; {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
