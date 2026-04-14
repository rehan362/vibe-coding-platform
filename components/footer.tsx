import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/grok-image-76813d86-2a40-4fe3-9da1-eeab46f12145%20%281%29.png-1qTAlWF5RR3zT6tdW8wQ6F5UynIxKN.jpeg"
                alt="Sun Over Marketplace Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl font-bold text-foreground">Sunover</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              A multi-vendor B2B + B2C e-commerce platform designed to streamline trade across the entire supply chain.
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#business" className="text-muted-foreground hover:text-foreground transition-colors">
                Business Model
              </Link>
              <Link href="#download" className="text-muted-foreground hover:text-foreground transition-colors">
                Download App
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Legal</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/refund" className="text-muted-foreground hover:text-foreground transition-colors">
                Refund Policy
              </Link>
            </nav>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Sunover Marketplace. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Privacy
            </Link>
            <Link href="/refund" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
              Refund
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
