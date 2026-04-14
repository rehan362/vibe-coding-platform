import Link from "next/link"
import { ArrowLeft, Phone, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Contact Us - Sunover Marketplace",
  description: "Get in touch with Sunover Marketplace. Contact us for support, queries, or business inquiries."
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/" className="gap-2">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Contact Us</h1>
          <p className="text-muted-foreground mb-12">We&apos;re here to help. Reach out to us for any queries or support.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Cards */}
            <div className="bg-card border border-border rounded-xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Phone</h3>
                <a href="tel:8733015151" className="text-primary hover:underline text-lg font-medium">
                  8733015151
                </a>
                <p className="text-muted-foreground text-sm mt-1">Call us for immediate support</p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Email</h3>
                <a href="mailto:query@sunover.in" className="text-primary hover:underline text-lg font-medium">
                  query@sunover.in
                </a>
                <p className="text-muted-foreground text-sm mt-1">Send us your queries anytime</p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Address</h3>
                <p className="text-muted-foreground">
                  Nava Para Lene, Jail Road,<br />
                  Junagadh, Gujarat, India
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Business Hours</h3>
                <p className="text-muted-foreground">
                  Monday - Saturday<br />
                  9:00 AM - 6:00 PM IST
                </p>
              </div>
            </div>
          </div>

          {/* Grievance Officer Section */}
          <div className="mt-12 bg-card border border-border rounded-xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Grievance Officer</h2>
            <p className="text-muted-foreground mb-4">
              In accordance with Indian laws, users may contact the Grievance Officer for any concerns related to data privacy, platform issues, or legal matters.
            </p>
            <div className="space-y-3">
              <p className="text-foreground">
                <span className="text-muted-foreground">Name:</span> <strong>Jayendra Tanna</strong>
              </p>
              <p className="text-foreground">
                <span className="text-muted-foreground">Email:</span>{" "}
                <a href="mailto:query@sunover.in" className="text-primary hover:underline">query@sunover.in</a>
              </p>
              <p className="text-foreground">
                <span className="text-muted-foreground">Phone:</span>{" "}
                <a href="tel:8733015151" className="text-primary hover:underline">8733015151</a>
              </p>
              <p className="text-foreground">
                <span className="text-muted-foreground">Address:</span> Nava Para Lene, Jail Road, Junagadh, Gujarat, India
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-12 pt-8 border-t border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Related Policies</h3>
            <div className="flex flex-wrap gap-4">
              <Link href="/terms" className="text-primary hover:underline">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              <Link href="/refund" className="text-primary hover:underline">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
