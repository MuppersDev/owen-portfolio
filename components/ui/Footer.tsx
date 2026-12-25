import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-2xl">Owen Battis</p>
          <p className="text-sm text-mut">Marketing, data and AI projects</p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-mut">
          <Link href="/work" className="transition hover:text-ink">Work</Link>
          <Link href="/resume" className="transition hover:text-ink">Resume</Link>
          <Link href="/contact" className="transition hover:text-ink">Contact</Link>
          <a href="https://www.linkedin.com/in/owen-battis/" target="_blank" rel="noopener noreferrer" className="transition hover:text-ink">
            LinkedIn
          </a>
        </div>
      </div>

      <p className="wrap mt-8 text-sm text-mut">© {new Date().getFullYear()} Owen Battis</p>
    </footer>
  );
}
