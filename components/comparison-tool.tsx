"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, BarChart3 } from "lucide-react"
import { ComparisonTable } from "./comparison-table"
import { ComparisonSummary } from "./comparison-summary"

interface ComparisonData {
  table: string
  summary: string
}

export function ComparisonTool() {
  const [companyA, setCompanyA] = useState("")
  const [companyB, setCompanyB] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<ComparisonData | null>(null)

  const handleCompare = async () => {
    if (!companyA.trim() || !companyB.trim()) {
      setError("Please enter both company names")
      return
    }

    setLoading(true)
    setError(null)
    setData(null)

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          companyA: companyA.trim(),
          companyB: companyB.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      if (result.error) {
        throw new Error(result.error)
      }

      // Extract the markdown content from the nested response structure
      const markdownContent = result.outputs?.[0]?.outputs?.[0]?.results?.message?.text

      if (!markdownContent) {
        throw new Error("Invalid response format from API")
      }

      // Parse the markdown content to extract table and summary
      const sections = markdownContent.split("\n\n")
      let table = ""
      let summary = ""

      // Find table section (contains | characters)
      const tableSection = sections.find((section: string) => section.includes("|"))
      if (tableSection) {
        table = tableSection
      }

      // Find summary section (usually after the table)
      const summaryIndex = sections.findIndex(
        (section: string) =>
          section.toLowerCase().includes("summary") ||
          section.toLowerCase().includes("conclusion") ||
          section.toLowerCase().includes("key insights"),
      )

      if (summaryIndex !== -1) {
        summary = sections.slice(summaryIndex).join("\n\n")
      } else {
        // If no explicit summary section, use the last non-table section
        summary = sections.filter((section: string) => !section.includes("|")).pop() || ""
      }

      setData({ table, summary })
    } catch (err) {
      console.error("Comparison error:", err)
      setError(err instanceof Error ? err.message : "Failed to compare companies. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="compare" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Compare Companies Instantly</h2>
            <p className="text-lg text-muted-foreground">
              Enter two company names and get detailed AI-powered analysis
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-accent" />
                Competitor Analysis Tool
              </CardTitle>
              <CardDescription>
                Compare market position, strengths, and strategic insights between any two companies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="companyA" className="text-sm font-medium text-foreground">
                    Company A
                  </label>
                  <Input
                    id="companyA"
                    placeholder="e.g., Meta"
                    value={companyA}
                    onChange={(e) => setCompanyA(e.target.value)}
                    disabled={loading}
                    className="transition-all duration-200 focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="companyB" className="text-sm font-medium text-foreground">
                    Company B
                  </label>
                  <Input
                    id="companyB"
                    placeholder="e.g., Anthropic"
                    value={companyB}
                    onChange={(e) => setCompanyB(e.target.value)}
                    disabled={loading}
                    className="transition-all duration-200 focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="animate-in slide-in-from-top-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleCompare}
                disabled={loading || !companyA.trim() || !companyB.trim()}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground transition-all duration-200 transform hover:scale-[1.02]"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing Companies...
                  </>
                ) : (
                  "Compare Companies"
                )}
              </Button>
            </CardContent>
          </Card>

          {data && (
            <div className="space-y-8 animate-in slide-in-from-bottom-4">
              {data.table && <ComparisonTable markdown={data.table} />}
              {data.summary && <ComparisonSummary content={data.summary} />}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
