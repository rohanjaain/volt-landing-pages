"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Trash2,
  ExternalLink,
  RefreshCw,
  Copy,
  Check,
  Zap,
  Globe,
  Layers,
  ArrowRight,
} from "lucide-react";

interface LandingPage {
  slug: string;
  url: string;
}

export default function AdminDashboard() {
  const [pages, setPages] = useState<LandingPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);
  const [newSlug, setNewSlug] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchPages = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/lp");
      const data = await res.json();
      setPages(data.pages || []);
      setDemoMode(data.demoMode || false);
    } catch (err) {
      console.error("Failed to fetch pages:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  const addPage = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setAdding(true);

    try {
      const res = await fetch("/api/lp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: newSlug, url: newUrl }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to add page");
        return;
      }

      setNewSlug("");
      setNewUrl("");
      setShowForm(false);
      fetchPages();
    } catch (err) {
      setError("Failed to add page");
      console.error(err);
    } finally {
      setAdding(false);
    }
  };

  const deletePage = async (slug: string) => {
    if (!confirm(`Delete mapping for "${slug}"?`)) return;

    try {
      await fetch("/api/lp", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      fetchPages();
    } catch (err) {
      console.error("Failed to delete page:", err);
    }
  };

  const copyToClipboard = (slug: string) => {
    const url = `${window.location.origin}/lp/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <div className="border-b border-gray-700/50 bg-gray-900/50 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
              v0 Landing Pages Router
            </span>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">
            Dynamic Landing Page Hub
          </h1>

          <p className="text-lg text-gray-400 max-w-2xl mb-8">
            Spin up v0 landing pages and instantly serve them under your domain.
            No redeployment required. Just register the URL and go.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex items-center gap-3 text-gray-300">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span>Instant routing via Edge Middleware</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Globe className="w-5 h-5 text-green-500" />
              <span>Serve v0 pages under your domain</span>
            </div>
            <div className="flex items-center gap-3 text-gray-300">
              <Layers className="w-5 h-5 text-purple-500" />
              <span>No code changes for new pages</span>
            </div>
          </div>

          {demoMode && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Demo Mode — Data is stored in memory. Configure Upstash Redis for persistence.
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">
            Registered Pages ({pages.length})
          </h2>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchPages}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white border border-gray-700 rounded-lg hover:border-gray-600 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Landing Page
            </button>
          </div>
        </div>

        {/* Add Form */}
        {showForm && (
          <div className="mb-6 p-6 bg-gray-800/50 border border-gray-700 rounded-xl">
            <h3 className="text-lg font-medium text-white mb-4">
              Register New Landing Page
            </h3>
            <form onSubmit={addPage} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    URL Slug
                  </label>
                  <div className="flex items-center">
                    <span className="px-3 py-2 bg-gray-900 border border-r-0 border-gray-700 rounded-l-lg text-gray-500 text-sm">
                      /lp/
                    </span>
                    <input
                      type="text"
                      value={newSlug}
                      onChange={(e) => setNewSlug(e.target.value.toLowerCase())}
                      placeholder="my-landing-page"
                      className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-r-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Lowercase letters, numbers, and hyphens only
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    v0 Deployment URL
                  </label>
                  <input
                    type="url"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="https://my-v0-project.vercel.app"
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    required
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    The .vercel.app URL from your v0 deployment
                  </p>
                </div>
              </div>

              {error && (
                <div className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={adding}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  {adding ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Register Page
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Pages List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-gray-500 animate-spin" />
          </div>
        ) : pages.length === 0 ? (
          <div className="text-center py-12 px-6 bg-gray-800/30 border border-gray-700/50 rounded-xl">
            <Layers className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">
              No landing pages registered
            </h3>
            <p className="text-gray-400 mb-4">
              Add your first v0 landing page to get started.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Landing Page
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            {pages.map((page) => (
              <div
                key={page.slug}
                className="group p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <code className="text-lg font-mono text-white">
                        /lp/{page.slug}
                      </code>
                      <button
                        onClick={() => copyToClipboard(page.slug)}
                        className="p-1 text-gray-500 hover:text-white transition-colors"
                        title="Copy URL"
                      >
                        {copiedSlug === page.slug ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <ArrowRight className="w-3 h-3" />
                      <span className="truncate">{page.url}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={`/lp/${page.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                      title="Open page"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => deletePage(page.slug)}
                      className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Delete mapping"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* How It Works */}
        <div className="mt-12 p-6 bg-gray-800/30 border border-gray-700/50 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">
            How It Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full text-xs font-bold text-white">
                  1
                </span>
                <span className="font-medium text-white">Create in v0</span>
              </div>
              <p className="text-sm text-gray-400 pl-8">
                Build your landing page in v0.dev and deploy it to Vercel.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full text-xs font-bold text-white">
                  2
                </span>
                <span className="font-medium text-white">Register URL</span>
              </div>
              <p className="text-sm text-gray-400 pl-8">
                Add the slug and .vercel.app URL here. One click, done.
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full text-xs font-bold text-white">
                  3
                </span>
                <span className="font-medium text-white">Go Live</span>
              </div>
              <p className="text-sm text-gray-400 pl-8">
                Your page is instantly available at yourdomain.com/lp/slug.
              </p>
            </div>
          </div>
        </div>

        {/* API Reference */}
        <div className="mt-6 p-6 bg-gray-800/30 border border-gray-700/50 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">
            API Reference
          </h3>
          <div className="space-y-4 font-mono text-sm">
            <div>
              <p className="text-gray-400 mb-1"># List all pages</p>
              <code className="text-green-400">
                GET /api/lp
              </code>
            </div>
            <div>
              <p className="text-gray-400 mb-1"># Register a page</p>
              <code className="text-green-400">
                POST /api/lp {`{ "slug": "my-page", "url": "https://..." }`}
              </code>
            </div>
            <div>
              <p className="text-gray-400 mb-1"># Delete a page</p>
              <code className="text-green-400">
                DELETE /api/lp {`{ "slug": "my-page" }`}
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-sm text-gray-500 text-center">
            Built with Next.js, Vercel Edge Middleware, and Upstash Redis.{" "}
            <a
              href="https://github.com"
              className="text-blue-400 hover:text-blue-300"
            >
              View on GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
