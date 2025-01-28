// EmbedCodeGenerator.tsx
import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface EmbedCodeGeneratorProps {
  componentUrl: string; // URL where your widget is hosted
  width?: string;
  height?: string;
  title?: string;
}

const EmbedCodeGenerator: React.FC<EmbedCodeGeneratorProps> = ({
  componentUrl,
  width = "100%",
  height = "500px",
  title = "Widget",
}) => {
  const [copied, setCopied] = useState(false);

  // Generate the iframe code
  const generateEmbedCode = () => {
    return `<iframe 
  src="${componentUrl}"
  width="${width}"
  height="${height}"
  title="${title}"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
  style="border: 0; width: ${width}; height: ${height};"
></iframe>`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateEmbedCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Embed Code</h3>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy Code
            </>
          )}
        </button>
      </div>
      <pre className="p-4 bg-gray-100 rounded-md overflow-x-auto">
        <code style={{ width: "90%" }}>{generateEmbedCode()}</code>
      </pre>
    </div>
  );
};

export default EmbedCodeGenerator;
