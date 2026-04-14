import { ArrowRight, Factory, Building2, Store, User } from "lucide-react"

const steps = [
  {
    icon: Factory,
    title: "Manufacturer",
    description: "Producers who create and supply products",
    type: "B2B"
  },
  {
    icon: Building2,
    title: "Wholesaler",
    description: "Bulk buyers who distribute to resellers",
    type: "B2B"
  },
  {
    icon: Store,
    title: "Reseller",
    description: "Retailers who sell directly to customers",
    type: "B2B"
  },
  {
    icon: User,
    title: "Customer",
    description: "End consumers who purchase products",
    type: "B2C"
  }
]

export function BusinessModelSection() {
  return (
    <section id="business" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hierarchical Marketplace Model
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Sunover acts as a facilitator, enabling seamless transactions across all levels of the supply chain.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center p-6 rounded-xl bg-card border border-border min-w-[200px]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="text-primary" size={32} />
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium mb-3">
                  {step.type}
                </span>
                <h3 className="text-lg font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-sm text-center">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="hidden lg:block text-primary mx-2" size={24} />
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-xl bg-card border border-border text-center">
          <p className="text-lg text-muted-foreground">
            <span className="text-foreground font-semibold">Platform Role:</span> Sunover Marketplace operates as an{" "}
            <span className="text-primary font-semibold">intermediary facilitator</span> and does not own inventory.
          </p>
        </div>
      </div>
    </section>
  )
}
