import Link from "next/link";
import { FileText, Check } from "lucide-react";

const highlights = [
  "Edit, merge, and split PDFs in seconds",
  "Enterprise-grade encryption by default",
  "AI-powered document intelligence",
];

export function AuthBrandPanel() {
  return (
    <aside className="relative flex h-full flex-col overflow-hidden border-r border-border bg-canvas px-10 py-12">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[500px] w-[400px] -translate-y-1/4 translate-x-1/4 rounded-full bg-primary/12 blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-sky/8 blur-[80px]" />
      </div>

      {/* Dot pattern */}
      <div className="pointer-events-none absolute inset-0 bg-dot opacity-20" />

      <div className="relative flex flex-1 flex-col">
        {/* Logo */}
        <Link href="/" className="flex w-fit items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand shadow-glow-sm transition-shadow group-hover:shadow-glow">
            <FileText className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="text-base font-bold tracking-tight text-foreground">
            Doconomic
          </span>
        </Link>

        {/* Main copy */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground">
            Stop wrestling with PDFs.
            <br />
            <span className="text-gradient-brand">Start getting things done.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            The modern document platform built for teams who value speed, precision, and privacy.
          </p>
        </div>

        {/* Features */}
        <ul className="mt-10 space-y-3.5">
          {highlights.map((text) => (
            <li key={text} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                <Check className="h-3 w-3 text-primary" strokeWidth={3} />
              </span>
              <span className="text-sm text-muted-foreground">{text}</span>
            </li>
          ))}
        </ul>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Testimonial */}
        <blockquote className="rounded-xl border border-border/60 bg-canvas-elevated/60 p-5 backdrop-blur-sm">
          <p className="text-sm italic leading-relaxed text-muted-foreground">
            &ldquo;Doconomic replaced three PDF tools we were paying for. The compression alone saves our team hours every week.&rdquo;
          </p>
          <footer className="mt-3 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
              SC
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">Sarah Chen</p>
              <p className="text-[11px] text-muted-foreground">CTO at Acme Corp</p>
            </div>
          </footer>
        </blockquote>
      </div>
    </aside>
  );
}
