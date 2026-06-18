import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sambhav Vanigota — Full Stack & AI Developer",
  description: "Full-stack developer building scalable applications, intelligent APIs, and AI-powered products.",
  openGraph: { title:"Sambhav Vanigota — Developer Portfolio", description:"Full-stack, AI, and automation engineering.", type:"website" }
};

export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className="dark"><body>{children}</body></html>}
