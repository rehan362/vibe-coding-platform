import Image from "next/image"

export function DownloadSection() {
  return (
    <section id="download" className="py-20 px-4 bg-card/50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/grok-image-76813d86-2a40-4fe3-9da1-eeab46f12145%20%281%29.png-1qTAlWF5RR3zT6tdW8wQ6F5UynIxKN.jpeg"
            alt="Sun Over Marketplace Logo"
            width={80}
            height={80}
            className="rounded-xl mx-auto mb-6"
          />
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Download the Sunover App
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto">
            Get instant access to the marketplace on your mobile device. Trade anytime, anywhere.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Google Play Store - Active */}
            <a
              href="https://play.google.com/store/apps/details?id=com.myapp.nyscorp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-6 py-4 rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-colors min-w-[240px]"
            >
              <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
              </svg>
              <div className="text-left">
                <p className="text-xs opacity-80">GET IT ON</p>
                <p className="text-lg font-semibold">Google Play</p>
              </div>
            </a>

            {/* App Store - Coming Soon */}
            <div className="flex items-center gap-4 px-6 py-4 rounded-xl bg-muted border border-border min-w-[240px] opacity-60 cursor-not-allowed">
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-muted-foreground" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-xs text-muted-foreground">COMING SOON</p>
                <p className="text-lg font-semibold text-muted-foreground">App Store</p>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground text-sm mt-8">
            iOS version coming soon. Stay tuned for updates!
          </p>
        </div>
      </div>
    </section>
  )
}
