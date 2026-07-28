"use client";

import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Search, ImageIcon, Upload, Loader2, X } from "lucide-react";

/* =========================================================================
   Both tabs call Hugging Face Spaces via the official @gradio/client
   package — the JS equivalent of the gradio_client Python library, same
   contract: Client.connect(<space>) then client.predict(<api_name>, {...}).

   IMAGE_SEARCH_SPACE is wired up and working (matches your Python test):
     client = Client("shahmirshabir/img_search")
     client.predict(query_image=handle_file(...), k=5, api_name="/predict")

   SEMANTIC_SEARCH_SPACE is still a placeholder — swap in your actual
   Space name once you have one, and the api_name/params it expects
   below (currently guessed as { query: <text>, k: 5 }, api_name "/predict").
   ========================================================================= */
const IMAGE_SEARCH_SPACE = "shahmirshabir/img_search";
const IMAGE_SEARCH_API_NAME = "/predict";
const IMAGE_SEARCH_K = 5;

const SEMANTIC_SEARCH_SPACE = "YOUR-USERNAME/YOUR-SEMANTIC-SEARCH-SPACE";
const SEMANTIC_SEARCH_API_NAME = "/predict";
const SEMANTIC_SEARCH_K = 5;

// Once a Space's output format is confirmed to be a list of image URLs,
// this pulls them out for the grid. Until then, results render as raw
// text (see the RESULTS section below) so nothing is silently dropped.
function extractImageUrls(resultData) {
  const payload = Array.isArray(resultData) ? resultData[0] : resultData;
  if (Array.isArray(payload)) {
    return payload
      .map((item) => (typeof item === "string" ? item : item?.url || item?.image || item?.path))
      .filter(Boolean);
  }
  if (Array.isArray(payload?.images)) return payload.images;
  if (Array.isArray(payload?.urls)) return payload.urls;
  return [];
}

function DetectionFrame({ children, label, conf, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      {(label || conf) && (
        <div className="absolute -top-6 left-0 flex items-center gap-2 font-mono text-[11px] tracking-wide text-amber-400/80">
          {label && <span>{label}</span>}
          {conf && <span className="text-sky-400/70">{conf}</span>}
        </div>
      )}
      <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-amber-400/70" />
      <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-amber-400/70" />
      <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-amber-400/70" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-amber-400/70" />
      {children}
    </div>
  );
}


export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialMode = searchParams.get("mode") === "image" ? "image" : "semantic";
  const [mode, setMode] = useState(initialMode); // "semantic" | "image"
  const [query, setQuery] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [rawResult, setRawResult] = useState(null);
  const fileInputRef = useRef(null);

  function switchMode(next) {
    setMode(next);
    setError("");
    setResults([]);
    setRawResult(null);
  }

  function handleFileSelect(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResults([]);
    setRawResult(null);
    setError("");
  }

  function clearFile() {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function runSemanticSearch() {
    if (!query.trim()) {
      setError("Type something to search for first.");
      return;
    }
    setLoading(true);
    setError("");
    setResults([]);
    setRawResult(null);
    try {
      // Lazy import — @gradio/client touches browser APIs, so it's loaded
      // only when a search actually runs, not at page load.
      const { Client } = await import("@gradio/client");
      const client = await Client.connect(SEMANTIC_SEARCH_SPACE);
      const result = await client.predict(SEMANTIC_SEARCH_API_NAME, {
        query: query,
        k: SEMANTIC_SEARCH_K,
      });
      const urls = extractImageUrls(result.data);
      if (urls.length > 0) {
        setResults(urls);
      } else {
        // Format not confirmed yet — show exactly what came back so
        // nothing is hidden while the Space's output shape gets nailed down.
        setRawResult(result.data);
      }
    } catch (err) {
      setError(err.message || "Something went wrong calling the Space.");
    } finally {
      setLoading(false);
    }
  }

  async function runImageSearch() {
    if (!file) {
      setError("Upload an image first.");
      return;
    }
    setLoading(true);
    setError("");
    setResults([]);
    setRawResult(null);
    try {
      const { Client } = await import("@gradio/client");
      const client = await Client.connect(IMAGE_SEARCH_SPACE);
      // The browser File object from the <input type="file"> is passed
      // directly — @gradio/client handles the upload itself, same as
      // handle_file() does on the Python side.
      const result = await client.predict(IMAGE_SEARCH_API_NAME, {
        query_image: file,
        k: IMAGE_SEARCH_K,
      });
      const urls = extractImageUrls(result.data);
      if (urls.length > 0) {
        setResults(urls);
      } else {
        setRawResult(result.data);
      }
    } catch (err) {
      setError(err.message || "Something went wrong calling the Space.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (mode === "semantic") runSemanticSearch();
    else runImageSearch();
  }

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 font-sans selection:bg-amber-400 selection:text-stone-900">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <p className="font-mono text-xs tracking-widest text-amber-400 mb-3">DEMO</p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-stone-100 mb-3">
          Search &amp; Retrieval Demo
        </h1>
        <p className="text-stone-400 max-w-xl mb-10">
          A live demo of the embedding-based search systems from the
          portfolio — search by text description or by uploading a
          reference image. Both run against a model hosted on Hugging Face
          Spaces.
        </p>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-stone-800">
          <button
            onClick={() => switchMode("semantic")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-mono border-b-2 -mb-px transition-colors ${
              mode === "semantic"
                ? "border-amber-400 text-amber-400"
                : "border-transparent text-stone-500 hover:text-stone-300"
            }`}
          >
            <Search size={15} /> Semantic Search
          </button>
          <button
            onClick={() => switchMode("image")}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-mono border-b-2 -mb-px transition-colors ${
              mode === "image"
                ? "border-amber-400 text-amber-400"
                : "border-transparent text-stone-500 hover:text-stone-300"
            }`}
          >
            <ImageIcon size={15} /> Image Search
          </button>
        </div>

        {/* Input area */}
        <DetectionFrame label={`[${mode}_search]`} conf={loading ? "status: running" : "status: idle"}>
          <form
            onSubmit={handleSubmit}
            className="border border-stone-800 bg-stone-800/40 p-6 sm:p-8"
          >
            {mode === "semantic" ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Describe what you're looking for — e.g. 'a red car parked on a street'"
                  className="flex-1 bg-stone-950 border border-stone-700 rounded-md px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-stone-900 font-mono text-sm font-semibold px-6 py-3 rounded-md transition-colors"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                  Search
                </button>
              </div>
            ) : (
              <div>
                {!preview ? (
                  <label className="flex flex-col items-center justify-center gap-3 border border-dashed border-stone-700 rounded-md py-12 cursor-pointer hover:border-amber-400/60 transition-colors">
                    <Upload size={22} className="text-stone-500" />
                    <span className="text-sm text-stone-400">Click to upload an image</span>
                    <span className="text-xs text-stone-600">JPG, PNG — used only for this search</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    <div className="relative shrink-0">
                      <img
                        src={preview}
                        alt="Upload preview"
                        className="w-40 h-40 object-cover border border-stone-700 rounded-md"
                      />
                      <button
                        type="button"
                        onClick={clearFile}
                        className="absolute -top-2 -right-2 bg-stone-900 border border-stone-700 rounded-full p-1 text-stone-400 hover:text-red-400 hover:border-red-400/50"
                        aria-label="Remove image"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="flex-1 flex flex-col justify-between h-40">
                      <p className="text-sm text-stone-400">
                        Ready to search using this image as the reference.
                      </p>
                      <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-stone-900 font-mono text-sm font-semibold px-6 py-3 rounded-md transition-colors w-fit"
                      >
                        {loading ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />}
                        Search
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {error && (
              <p className="mt-4 text-xs font-mono text-red-400 border border-red-400/30 bg-red-400/5 px-3 py-2 rounded">
                {error}
              </p>
            )}
          </form>
        </DetectionFrame>

        {/* Results */}
        <div className="mt-16">
          <p className="font-mono text-xs tracking-widest text-sky-400 mb-6">
            RESULTS {results.length > 0 && `(${results.length})`}
          </p>

          {loading && (
            <div className="flex items-center gap-3 text-stone-500 text-sm font-mono">
              <Loader2 size={16} className="animate-spin" /> Querying the model...
            </div>
          )}

          {!loading && results.length === 0 && !rawResult && !error && (
            <p className="text-stone-600 text-sm">No results yet — run a search above.</p>
          )}

          {!loading && results.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {results.map((url, i) => (
                <div
                  key={i}
                  className="border border-stone-800 hover:border-amber-400/40 rounded-md overflow-hidden aspect-square transition-colors"
                >
                  <img src={url} alt={`Result ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          {!loading && rawResult && (
            <div className="border border-stone-800 bg-stone-800/30 rounded-md p-5">
              <p className="text-xs text-stone-500 mb-3">
                Raw response from the Space — showing as text until the output format is
                confirmed as image URLs, at which point this switches to the image grid
                automatically.
              </p>
              <pre className="text-xs font-mono text-sky-300 whitespace-pre-wrap break-words">
                {JSON.stringify(rawResult, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}