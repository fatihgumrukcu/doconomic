import Link from "next/link";
import { FileText, Twitter, Github, Linkedin } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Product: [
    { label: "PDF Editing", href: ROUTES.tools.pdf },
    { label: "Merge PDFs", href: ROUTES.tools.pdf },
    { label: "Split PDFs", href: ROUTES.tools.pdf },
    { label: "Compress PDFs", href: ROUTES.tools.pdf },
    { label: "Convert Files", href: ROUTES.tools.pdf },
    { label: "Pricing", href: "#pricing" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Press Kit", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Status", href: "#" },
    { label: "Changelog", href: "#" },
    { label: "Help Center", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const socials = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top: logo + links */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-bold tracking-tight text-foreground">Doconomic</span>
            </Link>
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-muted-foreground">
              The modern PDF platform for teams who value speed and precision.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/30 hover:bg-secondary/50 hover:text-foreground"
                >
                  <Icon className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} Doconomic, Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/40">
            Built with precision. Designed for professionals.
          </p>
        </div>
      </div>
    </footer>
  );
}
