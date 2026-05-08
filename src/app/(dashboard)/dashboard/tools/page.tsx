import type { Metadata } from "next";
import { ToolsPage } from "@/features/tools/tools-page";

export const metadata: Metadata = {
  title: "PDF Tools — Doconomic",
};

export default function Page() {
  return <ToolsPage />;
}
