import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { companyA, companyB } = await request.json()

    if (!companyA || !companyB) {
      return NextResponse.json({ error: "Both company names are required" }, { status: 400 })
    }

    // Call the Langflow API
    const response = await fetch(
      "https://api.langflow.astra.datastax.com/lf/49e9a603-a3b1-4c6d-8d8c-cd45722cb7f6/api/v1/run/0dc783a6-2f7c-4967-bec2-aac7986b180b?stream=false",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer AstraCS:AAtyIzkBLDWieEFkmjAIhYhv:51c692acda2f2aba0856facd0f224cabc7888930b25cb93cfccf0db06ab220c5",
        },
        body: JSON.stringify({
          output_type: "chat",
          input_type: "text",
          tweaks: {
            "TextInput-eE9f7": {
              input_value: companyA,
            },
            "TextInput-7J7uL": {
              input_value: companyB,
            },
          },
        }),
      },
    )

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`)
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ error: "Failed to fetch comparison data. Please try again." }, { status: 500 })
  }
}
