import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Privacy Policy - Sunover Marketplace",
  description: "Learn how Sunover Marketplace collects, uses, and protects your personal information."
}

export default function PrivacyPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Last Updated: 2025</p>
          
          <div className="prose prose-invert max-w-none text-foreground space-y-6">
            <p>This Privacy Policy describes how we collect, use, store, disclose, and protect your information when you use our website, mobile application, or services ("Platform"). By accessing or using the Platform, you agree to the terms of this Privacy Policy.</p>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-8">1. Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              
              <h3 className="text-xl font-semibold text-primary">a) Personal Information</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Name</li>
                <li>Mobile number</li>
                <li>Email address</li>
                <li>Address</li>
                <li>Identity details (if required for legal or verification purposes)</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary">b) Business Information (if applicable)</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Business name</li>
                <li>GST number</li>
                <li>Bank details for settlements</li>
                <li>Aadhar</li>
                <li>PAN</li>
                <li>Invoices and transaction records</li>
              </ul>

              <h3 className="text-xl font-semibold text-primary">c) Technical Information</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>IP address</li>
                <li>Device type</li>
                <li>Browser details</li>
                <li>App usage data</li>
                <li>Cookies and log files</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">2. Use of Information</h2>
              <p>We use the collected information to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Provide and manage services</li>
                <li>Process transactions and payments</li>
                <li>Verify identity and prevent fraud</li>
                <li>Improve platform performance</li>
                <li>Communicate updates, offers, or support messages</li>
                <li>Comply with legal and regulatory obligations</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">3. Sharing of Information</h2>
              <p>We do not sell your personal data. Information may be shared only with:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Payment gateway providers</li>
                <li>Logistics and delivery partners</li>
                <li>Financial institutions (for EMI or refunds)</li>
                <li>Government or legal authorities when required by law</li>
              </ul>
              <p className="text-muted-foreground mt-2">All third parties are required to protect your data.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">4. Data Security</h2>
              <p className="text-muted-foreground">We use reasonable security practices and procedures, including administrative, technical, and physical safeguards, to protect your information from unauthorized access, misuse, loss, or disclosure.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">5. Cookies Policy</h2>
              <p>We may use cookies and similar technologies to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Enhance user experience</li>
                <li>Analyze traffic and usage</li>
                <li>Remember preferences</li>
              </ul>
              <p className="text-muted-foreground mt-2">You may disable cookies through your app settings.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">6. Data Retention</h2>
              <p>We retain personal data only as long as necessary for:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Legal compliance</li>
                <li>Business operations</li>
                <li>Dispute resolution</li>
              </ul>
              <p className="text-muted-foreground mt-2">After this period, data is securely deleted or anonymized.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">7. User Rights</h2>
              <p>As a user, you have the right to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Access your personal data</li>
                <li>Request correction of incorrect data</li>
                <li>Withdraw consent (subject to legal obligations)</li>
                <li>Request deletion of your data</li>
              </ul>
              <p className="text-muted-foreground mt-2">Requests can be made through official support channels.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">8. Third-Party Links</h2>
              <p className="text-muted-foreground">Our platform may contain links to third-party websites or services. We are not responsible for their privacy practices. Users are advised to review their privacy policies separately.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">9. Children&apos;s Privacy</h2>
              <p className="text-muted-foreground">Our services are not intended for individuals under 18 years of age. We do not knowingly collect data from minors.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">10. Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground">We may update this Privacy Policy from time to time. Any changes will be effective immediately upon posting on the Platform.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">11. Grievance & Contact Information</h2>
              <p>In accordance with Indian laws, users may contact the Grievance Officer for any concerns related to data privacy.</p>
              <div className="bg-card border border-border rounded-lg p-6 mt-4">
                <p className="font-semibold text-foreground">Grievance Officer:</p>
                <p className="text-muted-foreground">Name: Jayendra Tanna</p>
                <p className="text-muted-foreground">Email: query@sunover.in</p>
                <p className="text-muted-foreground">Address: nava para lene, jail road, Junagadh, Gujarat</p>
              </div>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">12. Governing Law</h2>
              <p className="text-muted-foreground">This Privacy Policy shall be governed by and interpreted in accordance with the laws of India. Courts in India shall have exclusive jurisdiction.</p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-4">
              <Link href="/terms" className="text-primary hover:underline">
                Terms & Conditions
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
