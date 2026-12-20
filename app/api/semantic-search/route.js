// Demonstration fallback only. Replace with the configured semantic model when available.
const catalog = [
  "Navy wool jacket", "Black denim jacket", "Blue cotton shirt",
  "White linen shirt", "Green linen trousers", "Black leather boots",
  "Red canvas sneakers", "Blue running shoes"
];

export async function POST(req) {
  const body = await req.json().catch(() => null);
  const query = typeof body?.query === "string" ? body.query.trim() : "";
  const k = Number(body?.k ?? 5);
  if (!query || query.length > 200 || !Number.isInteger(k) || k < 1 || k > 30) {
    return Response.json({error:"Enter a product description of up to 200 characters and choose 1–30 results."}, {status:400});
  }
  const words = new Set(query.toLowerCase().match(/[a-z]+/g));
  const items = catalog.map(name => ({
    name,
    score: name.toLowerCase().split(" ").filter(word => words.has(word)).length
  })).filter(item => item.score > 0).sort((a,b) => b.score-a.score).slice(0,k);
  return Response.json({sample:true, items:items.map(item=>item.name)});
}
