import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Zap, Shield, TrendingUp, Users, Globe } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Comprehensive Analysis",
    description:
      "Deep dive into market positioning, financial metrics, and competitive advantages with AI-powered insights.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description:
      "Get detailed competitor comparisons in seconds, not hours. Our AI processes vast amounts of data instantly.",
  },
  {
    icon: Shield,
    title: "Reliable Data",
    description: "Access verified information from trusted sources with real-time updates and accuracy guarantees.",
  },
  {
    icon: TrendingUp,
    title: "Market Trends",
    description: "Understand industry trends and market dynamics that affect your competitive landscape.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share insights with your team and collaborate on strategic decisions with built-in sharing tools.",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Compare companies across different markets and regions with comprehensive global data coverage.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Powerful Features for Smart Decisions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to understand your competitive landscape and make informed strategic decisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
