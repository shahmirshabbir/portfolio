// Runs on the server, not in the browser — this is what avoids the CORS
// error you hit calling @gradio/client directly from the client component.
// The browser talks to this same-origin route; this route talks to
// Hugging Face server-to-server, where CORS doesn't apply.

export const runtime = "nodejs";

const IMAGE_SEARCH_SPACE = "shahmirshabir/img_search";
const IMAGE_SEARCH_API_NAME = "/predict";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("image");
    const k = Number(formData.get("k") || 5);

    if (!file || typeof file === "string" || !file.size) {
      return Response.json({ error: "No image provided" }, { status: 400 });
    }

    if (!Number.isInteger(k) || k < 1 || k > 30 || !file.type.startsWith("image/") || file.size > 4000000) {
      return Response.json({error:"Choose an image up to 4 MB and 1–30 results."}, {status:400});
    }
    const { Client } = await import("@gradio/client");
    const client = await Client.connect(IMAGE_SEARCH_SPACE);
    const result = await client.predict(IMAGE_SEARCH_API_NAME, {
      query_image: file,
      k,
    });

    return Response.json({ data: result.data });
  } catch (err) {
    console.error("Image search error:", err);
    return Response.json(
      { error: "Image search is unavailable. Please try again later." },
      { status: 500 }
    );
  }
}
