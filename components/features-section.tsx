import { Shield, CreditCard, Package, BarChart3, Receipt, Lock } from "lucide-react"

const features = [
  {
    icon: Lock,
    title: "Role-based Login",
    description: "Secure access for Manufacturers, Wholesalers, Resellers, and Customers with tailored dashboards."
  },
  {
    icon: Package,
    title: "Multi-level Distribution",
    description: "Seamless product flow through the entire supply chain from manufacturer to end consumer."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Integrated payment gateways with escrow/nodal account-based transaction handling."
  },
  {
    icon: BarChart3,
    title: "Real-time Tracking",
    description: "Monitor orders and inventory in real-time with comprehensive dashboards and analytics."
  },
  {
    icon: Receipt,
    title: "GST-compliant Invoicing",
    description: "Automated invoice generation that complies with GST regulations for seamless taxation."
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description: "Enterprise-grade security ensuring safe transactions and data protection at every level."
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-card/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Powerful Features for Modern Trade
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to manage your business across the entire supply chain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
