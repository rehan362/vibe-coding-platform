import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Terms & Conditions - Sunover Marketplace",
  description: "Read the terms and conditions for using Sunover Marketplace platform."
}

export default function TermsPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-8">Last Updated: 2025</p>
          
          <div className="prose prose-invert max-w-none text-foreground space-y-6">
            <p>These Terms and Conditions ("Terms") govern access to and use of the website, mobile application, and services ("Platform"). By accessing or using the Platform, you agree to be bound by these Terms.</p>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mt-8">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground">By using the Platform, you confirm that you have read, understood, and agree to comply with these Terms. If you do not agree, you must not use the Platform.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">2. Nature of the Platform</h2>
              <p className="text-muted-foreground">The Platform acts solely as a technology intermediary facilitating connections between buyers, sellers, resellers, manufacturers, and service providers.</p>
              <p className="text-muted-foreground">The Platform:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Does not manufacture or own products (unless expressly stated)</li>
                <li>Does not guarantee product quality, pricing, delivery, or warranties</li>
                <li>Is not a party to transactions between users</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">3. Eligibility</h2>
              <p className="text-muted-foreground">To use the Platform, you must:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Be at least 18 years of age</li>
                <li>Provide accurate, complete, and lawful information</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">4. User Responsibilities</h2>
              <p className="text-muted-foreground">Users agree to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Use the Platform only for lawful purposes</li>
                <li>Provide true and accurate information</li>
                <li>Not engage in fraud, misrepresentation, or illegal activities</li>
                <li>Not violate intellectual property or third-party rights</li>
                <li>Maintain confidentiality of login credentials</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">5. Account Suspension or Termination</h2>
              <p className="text-muted-foreground">The Platform reserves the right to suspend or terminate any account, without prior notice, if:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>These Terms or any policy is violated</li>
                <li>Fraudulent, abusive, or unlawful activity is detected</li>
                <li>Required by law or regulatory authority</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">6. Payments and Transactions</h2>
              <p className="text-muted-foreground">All payments are processed through authorized third-party payment gateways. The Platform does not store users&apos; card or banking details and is not responsible for payment failures caused by banks or gateways.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">7. EMI Services</h2>
              <p className="text-muted-foreground">EMI facilities, where available, are provided by third-party financial institutions. Approval, interest rates, fees, and repayment terms are governed by the lender&apos;s policies.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">8. Intellectual Property Rights</h2>
              <p className="text-muted-foreground">All content on the Platform, including text, logos, graphics, software, and design, is the intellectual property of the Platform or its licensors. Unauthorized use or reproduction is strictly prohibited.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">9. Third-Party Services and Links</h2>
              <p className="text-muted-foreground">The Platform may include third-party services such as logistics, payment providers, or external links. The Platform is not responsible for the actions, performance, or policies of third parties.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">10. Limitation of Liability</h2>
              <p className="text-muted-foreground">To the maximum extent permitted by law, the Platform shall not be liable for:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Any indirect, incidental, or consequential damages</li>
                <li>Losses arising from buyer-seller disputes</li>
                <li>Delays or failures caused by third-party services</li>
              </ul>
              <p className="text-muted-foreground mt-2">Use of the Platform is at the user&apos;s own risk.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">11. Indemnification</h2>
              <p className="text-muted-foreground">Users agree to indemnify and hold harmless the Platform, its owners, employees, and partners from any claims, damages, or liabilities arising from:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                <li>Violation of these Terms</li>
                <li>Breach of applicable laws</li>
                <li>Misuse of the Platform</li>
              </ul>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">12. Amendments</h2>
              <p className="text-muted-foreground">The Platform may modify these Terms at any time. Continued use of the Platform constitutes acceptance of the updated Terms.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">13. Governing Law and Jurisdiction</h2>
              <p className="text-muted-foreground">These Terms shall be governed by and interpreted in accordance with the laws of India. All disputes shall be subject to the exclusive jurisdiction of courts located in India.</p>
            </div>

            <div className="space-y-4 mt-8">
              <h2 className="text-2xl font-bold text-foreground">14. Contact & Grievance Redressal</h2>
              <p className="text-muted-foreground">For any questions, concerns, or grievances related to these Terms, users may contact:</p>
              <div className="bg-card border border-border rounded-lg p-6 mt-4">
                <p className="font-semibold text-foreground">Grievance / Legal Officer:</p>
                <p className="text-muted-foreground">Name: Jayendra Tanna</p>
                <p className="text-muted-foreground">Email: query@sunover.in</p>
                <p className="text-muted-foreground">Address: nava para lene, jail road, Junagadh, Gujarat</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-4">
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
