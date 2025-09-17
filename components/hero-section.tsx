import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-sm font-medium mb-8 border border-purple-200">
            <TrendingUp className="w-4 h-4 mr-2" />
            AI-Powered Competitor Analysis
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Make Informed Decisions with <span className="text-accent">Comprehensive</span> Competitor Insights
          </h1>

          <p className="text-xl text-gray-600 mb-8 text-pretty max-w-2xl mx-auto">
            Compare any two companies instantly with our AI-powered analysis tool. Get detailed insights, market
            positioning, and strategic recommendations in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Start Comparing
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
