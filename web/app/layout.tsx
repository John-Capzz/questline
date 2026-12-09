import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Questline: build a real Gno.land app, one quest at a time",
  description:
    "Pick a project, explore a live realm, fix real code, deploy it, and let the chain verify your app. A guided builder for Gno.land.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-line bg-paper/90 backdrop-blur sticky top-0 z-20">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg">
              <Logo className="h-7 w-7" />
              Questline
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <span className="hidden sm:inline rounded-full bg-sun-soft px-3 py-1 text-xs font-medium">Testnet · Onyx</span>
              <Link href="/build" className="rounded-full bg-ink text-paper px-4 py-2 font-medium hover:bg-thread-ink">
                Start building
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line py-6 text-sm text-muted">
          <div className="mx-auto max-w-6xl px-4 flex flex-wrap gap-x-6 gap-y-2 justify-between">
            <span>Questline runs on the Gno.land Onyx testnet. Test coins only, no real money.</span>
            <a className="underline" href="https://github.com/John-Capzz/questline">Source on GitHub</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
