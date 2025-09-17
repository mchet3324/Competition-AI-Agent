"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

interface ComparisonTableProps {
  markdown: string
}

export function ComparisonTable({ markdown }: ComparisonTableProps) {
  // Parse markdown table into structured data
  const parseMarkdownTable = (markdown: string) => {
    const lines = markdown
      .trim()
      .split("\n")
      .filter((line) => line.trim())

    if (lines.length < 3) return { headers: [], rows: [] }

    // Extract headers (first line)
    const headers = lines[0]
      .split("|")
      .map((cell) => cell.trim())
      .filter((cell) => cell)

    // Skip separator line (second line with dashes)
    // Extract data rows (remaining lines)
    const rows = lines.slice(2).map((line) =>
      line
        .split("|")
        .map((cell) => cell.trim())
        .filter((cell) => cell),
    )

    return { headers, rows }
  }

  const { headers, rows } = parseMarkdownTable(markdown)

  if (headers.length === 0 || rows.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">No comparison data available</p>
        </CardContent>
      </Card>
    )
  }

  const getBadgeVariant = (value: string) => {
    const lower = value.toLowerCase()
    if (lower.includes("high") || lower.includes("strong") || lower.includes("excellent")) {
      return "default"
    }
    if (lower.includes("medium") || lower.includes("moderate")) {
      return "secondary"
    }
    if (lower.includes("low") || lower.includes("weak")) {
      return "outline"
    }
    return "outline"
  }

  return (
    <Card className="animate-in fade-in-50">
      <CardHeader>
        <CardTitle>Detailed Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {headers.map((header, index) => (
                  <TableHead key={index} className="font-semibold text-foreground">
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, rowIndex) => (
                <TableRow key={rowIndex} className="hover:bg-muted/50 transition-colors">
                  {row.map((cell, cellIndex) => (
                    <TableCell key={cellIndex} className="py-4">
                      {cellIndex === 0 ? (
                        <span className="font-medium text-foreground">{cell}</span>
                      ) : (
                        <div className="space-y-1">
                          <div className="text-sm">{cell}</div>
                          {(cell.toLowerCase().includes("high") ||
                            cell.toLowerCase().includes("medium") ||
                            cell.toLowerCase().includes("low") ||
                            cell.toLowerCase().includes("strong") ||
                            cell.toLowerCase().includes("weak")) && (
                            <Badge variant={getBadgeVariant(cell)} className="text-xs">
                              {cell.split(" ")[0]}
                            </Badge>
                          )}
                        </div>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
