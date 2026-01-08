import { useState, useRef, useEffect } from "react";
import { Copy, Play, RotateCcw, Code, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface CodeEditorProps {
  initialHtml: string;
  initialCss: string;
  title?: string;
}

const CodeEditor = ({ initialHtml, initialCss, title }: CodeEditorProps) => {
  const [html, setHtml] = useState(initialHtml);
  const [css, setCss] = useState(initialCss);
  const [activeTab, setActiveTab] = useState<"html" | "css">("html");
  const [view, setView] = useState<"split" | "code" | "preview">("split");
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const updatePreview = () => {
    if (iframeRef.current) {
      const content = `
        <!DOCTYPE html>
        <html>
          <head>
            <style>${css}</style>
          </head>
          <body>${html}</body>
        </html>
      `;
      iframeRef.current.srcdoc = content;
    }
  };

  useEffect(() => {
    updatePreview();
  }, [html, css]);

  const handleCopy = async () => {
    const fullCode = `<!DOCTYPE html>
<html>
<head>
  <style>
${css}
  </style>
</head>
<body>
${html}
</body>
</html>`;
    await navigator.clipboard.writeText(fullCode);
    toast.success("Code copied to clipboard!");
  };

  const handleReset = () => {
    setHtml(initialHtml);
    setCss(initialCss);
    toast.success("Code reset to original!");
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/50">
        <h3 className="font-semibold text-sm">{title || "Live Editor"}</h3>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("code")}
              className={`rounded-none px-3 ${view === "code" ? "bg-primary/20 text-primary" : ""}`}
            >
              <Code className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("split")}
              className={`rounded-none px-3 border-x border-border ${view === "split" ? "bg-primary/20 text-primary" : ""}`}
            >
              Split
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("preview")}
              className={`rounded-none px-3 ${view === "preview" ? "bg-primary/20 text-primary" : ""}`}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className={`grid ${view === "split" ? "md:grid-cols-2" : ""}`}>
        {/* Code Panel */}
        {view !== "preview" && (
          <div className="border-r border-border">
            {/* Tabs */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setActiveTab("html")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === "html"
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                HTML
              </button>
              <button
                onClick={() => setActiveTab("css")}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === "css"
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                CSS
              </button>
            </div>

            {/* Editor */}
            <div className="relative">
              <textarea
                value={activeTab === "html" ? html : css}
                onChange={(e) =>
                  activeTab === "html"
                    ? setHtml(e.target.value)
                    : setCss(e.target.value)
                }
                className="w-full h-64 p-4 bg-charcoal-dark text-foreground font-mono text-sm resize-none focus:outline-none"
                spellCheck={false}
              />
            </div>
          </div>
        )}

        {/* Preview Panel */}
        {view !== "code" && (
          <div className={view === "preview" ? "col-span-full" : ""}>
            <div className="px-4 py-2 border-b border-border bg-secondary/30">
              <span className="text-sm font-medium text-muted-foreground">Preview</span>
            </div>
            <div className="bg-white min-h-64">
              <iframe
                ref={iframeRef}
                title="Preview"
                className="w-full h-64 border-0"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeEditor;
