import type { Metadata } from "next";
export const metadata: Metadata = { title: "Journal", description: "Style guides, care tips and stories from the Vestra studio." };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
