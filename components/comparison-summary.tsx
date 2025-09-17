import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb } from "lucide-react"

interface ComparisonSummaryProps {
  content: string
}

export function ComparisonSummary({ content }: ComparisonSummaryProps) {
  // Parse the content to extract key insights
  const formatContent = (text: string) => {
    // Split by paragraphs and filter out empty ones
    const paragraphs = text.split("\n\n").filter((p) => p.trim())

    return paragraphs.map((paragraph, index) => {
      // Check if it's a bullet point or numbered list
      if (paragraph.includes("•") || paragraph.includes("-") || /^\d+\./.test(paragraph.trim())) {
        const items = paragraph.split(/[•-]|\d+\./).filter((item) => item.trim())
        return (
          <ul key={index} className="list-disc list-inside space-y-2 text-muted-foreground">
            {items.map((item, itemIndex) => (
              <li key={itemIndex} className="text-sm leading-relaxed">
                {item.trim()}
              </li>
            ))}
          </ul>
        )
      }

      // Regular paragraph
      return (
        <p key={index} className="text-muted-foreground leading-relaxed">
          {paragraph.trim()}
        </p>
      )
    })
  }

  return (
    <Card className="animate-in fade-in-50 delay-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-accent" />
          Key Insights & Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">{formatContent(content)}</CardContent>
    </Card>
  )
}
