import type { Metadata } from "next";
import { PdfToolPage } from "@/features/tools/pdf-tool-page";

export const metadata: Metadata = {
  title: "PDF Tools — Merge, Split, Compress & Convert | Doconomic",
  description:
    "Free online PDF tools. Merge, split, compress, convert, and edit PDFs directly in your browser. No signup required.",
};

export default function Page() {
  return <PdfToolPage />;
}
