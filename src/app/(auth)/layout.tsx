import Link from "next/link";
import { FileText } from "lucide-react";
import { AuthBrandPanel } from "@/features/auth/brand-panel";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Left: brand panel — desktop only */}
      <div className="hidden lg:block lg:w-[420px] xl:w-[480px] shrink-0">
        <div className="sticky top-0 h-screen">
          <AuthBrandPanel />
        </div>
      </div>

      {/* Right: form area */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <Link
          href="/"
          className="mb-10 flex items-center gap-2.5 lg:hidden"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand shadow-glow-sm">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-bold tracking-tight text-foreground">Doconomic</span>
        </Link>

        {children}
      </div>
    </div>
  );
}
