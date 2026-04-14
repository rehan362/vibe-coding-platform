"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/grok-image-76813d86-2a40-4fe3-9da1-eeab46f12145%20%281%29.png-1qTAlWF5RR3zT6tdW8wQ6F5UynIxKN.jpeg"
              alt="Sun Over Marketplace Logo"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-foreground">Sunover</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#business" className="text-muted-foreground hover:text-foreground transition-colors">
              Business Model
            </Link>
            <Link href="#download" className="text-muted-foreground hover:text-foreground transition-colors">
              Download
            </Link>
            <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button asChild>
              <a href="https://play.google.com/store/apps/details?id=com.myapp.nyscorp" target="_blank" rel="noopener noreferrer">
                Get the App
              </a>
            </Button>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <Link
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Features
              </Link>
              <Link
                href="#business"
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Business Model
              </Link>
              <Link
                href="#download"
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Download
              </Link>
              <Link
                href="/terms"
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Terms
              </Link>
              <Button asChild className="w-full">
                <a href="https://play.google.com/store/apps/details?id=com.myapp.nyscorp" target="_blank" rel="noopener noreferrer">
                  Get the App
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
