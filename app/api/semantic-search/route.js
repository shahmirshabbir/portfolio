export const runtime = "nodejs";

// Placeholder — swap in your actual semantic search Space name and its
// real api_name/param names once you have one (same pattern as image-search).
const SEMANTIC_SEARCH_SPACE = "YOUR-USERNAME/YOUR-SEMANTIC-SEARCH-SPACE";
const SEMANTIC_SEARCH_API_NAME = "/predict";

export async function POST(req) {
  try {
    const { query, k = 5 } = await req.json();

    if (!query || !query.trim()) {
      return Response.json({ error: "No query provided" }, { status: 400 });
    }

    const { Client } = await import("@gradio/client");
    const client = await Client.connect(SEMANTIC_SEARCH_SPACE);
    const result = await client.predict(SEMANTIC_SEARCH_API_NAME, {
      query,
      k,
    });

    return Response.json({ data: result.data });
  } catch (err) {
    console.error("Semantic search error:", err);
    return Response.json(
      { error: err?.message || "Semantic search failed" },
      { status: 500 }
    );
  }
}
