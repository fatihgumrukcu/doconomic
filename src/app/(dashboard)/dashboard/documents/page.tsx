import type { Metadata } from "next";
import { DocumentsPage } from "@/features/documents/documents-page";

export const metadata: Metadata = {
  title: "Documents — Doconomic",
};

export default function Page() {
  return <DocumentsPage />;
}
