import Image from "next/image"
import { ArrowRight, Store, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <span className="text-primary text-sm font-medium">Multi-Vendor B2B + B2C Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              The Complete Marketplace for{" "}
              <span className="text-primary">Modern Trade</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed text-pretty">
              Sunover Marketplace streamlines trade across manufacturers, wholesalers, resellers, and consumers through a structured and scalable digital ecosystem.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 mb-12">
              <Button size="lg" asChild className="gap-2">
                <a href="https://play.google.com/store/apps/details?id=com.myapp.nyscorp" target="_blank" rel="noopener noreferrer">
                  Download on Play Store
                  <ArrowRight size={18} />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#features">Explore Feature</a>
              </Button>
            </div>
          </div>

          {/* Right - App Mockup */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl"></div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Apr%2014%2C%202026%2C%2008_36_10%20PM-1VIATNdSNZ8nCIXCHtY0mkmLyiGOvO.png"
                alt="Sunover Marketplace App Interface"
                width={400}
                height={800}
                className="relative rounded-2xl drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="flex flex-col items-center p-6 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Store className="text-primary" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-1">B2B + B2C</h3>
            <p className="text-muted-foreground text-sm">Complete trade coverage</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Users className="text-primary" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-1">Multi-Vendor</h3>
            <p className="text-muted-foreground text-sm">All supply chain levels</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-xl bg-card border border-border">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <TrendingUp className="text-primary" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-1">Scalable</h3>
            <p className="text-muted-foreground text-sm">Grow without limits</p>
          </div>
        </div>
      </div>
    </section>
  )
}
