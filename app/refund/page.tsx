import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Refund Policy - Sunover Marketplace",
  description: "Understand our refund and cancellation policies for transactions on Sunover Marketplace."
}

export default function RefundPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Refund Policy</h1>
          <p className="text-muted-foreground mb-8">Last Updated: 2025</p>
          
          <div className="prose prose-invert max-w-none text-foreground space-y-6">
            <p>This Refund Policy applies to all users, including Manufacturers, Wholesalers, Retailers, Resellers, and Consumers, using the Platform.</p>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-8">1. Refund Eligibility</h2>
              <p className="text-muted-foreground">Refunds are processed only after:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>A return request is approved by Platform Administration, and</li>
                <li>The returned product is received and verified successfully.</li>
              </ul>
              <p className="text-muted-foreground mt-2"><strong>⚠️ No refund shall be issued without ADMIN APPROVAL, including in special cases.</strong></p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">2. Refund Timeline</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Approved refunds will be processed within 7 (seven) working days</li>
                <li>The timeline begins after return verification and final admin approval</li>
                <li>Bank or payment gateway delays are outside Platform control</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">3. Special Case Refunds</h2>
              <p className="text-muted-foreground">In special or exceptional cases, refunds may be considered only at the sole discretion of Platform Administration.</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Approval is not guaranteed</li>
                <li>The Platform reserves the right to approve or reject any refund request</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">4. Refund Mode</h2>
              <p className="text-muted-foreground">Refunds will be issued through:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Original payment method, or</li>
                <li>Platform-approved alternate method</li>
              </ul>
              <p className="text-muted-foreground mt-2">The refund method will be decided by the Platform.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">5. Non-Refundable Cases</h2>
              <p className="text-muted-foreground">Refunds shall not be provided for:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Returns made without approval</li>
                <li>Requests raised after the allowed timeline</li>
                <li>Products failing verification</li>
                <li>Change of mind or business loss</li>
                <li>Unauthorized self-returns</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">6. Final Authority</h2>
              <p className="text-muted-foreground">All decisions regarding:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Refund eligibility</li>
                <li>Approval or rejection</li>
                <li>Special case consideration</li>
              </ul>
              <p className="text-muted-foreground mt-2">shall rest solely with Platform Administration, and such decisions shall be final and binding.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">7. Return Process (Prerequisite to Refund)</h2>
              <p className="text-muted-foreground">For refunds, products must first be returned through the approved Return Policy process. Refunds are only processed after successful return verification.</p>
              <div className="bg-card border border-border rounded-lg p-6 mt-4">
                <h3 className="text-lg font-semibold text-foreground mb-3">Mandatory Video Requirement</h3>
                <p className="text-muted-foreground mb-3">To raise or validate a return/refund claim, both parties must provide video evidence:</p>
                <div className="space-y-2 text-muted-foreground">
                  <p><strong>Buyer Video (Mandatory):</strong></p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Clear receiving/unboxing video showing package condition at delivery</li>
                    <li>Complete unboxing process</li>
                    <li>Visible damage (if any)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">8. Legal Compliance</h2>
              <p className="text-muted-foreground">This Refund Policy is governed by the Consumer Protection Act, 2019, and other applicable Indian laws.</p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-4">
              <Link href="/terms" className="text-primary hover:underline">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
