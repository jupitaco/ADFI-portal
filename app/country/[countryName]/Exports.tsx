import React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const ExportableReport = () => {
  // Sample data - replace with your actual report data
  const reportData = [
    { id: 1, name: "John Doe", sales: 1000, date: "2024-01-01" },
    { id: 2, name: "Jane Smith", sales: 1500, date: "2024-01-02" },
    { id: 3, name: "Bob Wilson", sales: 800, date: "2024-01-03" },
  ];

  const downloadFile = (content: any, filename: any, mimeType: any) => {
    // Create blob with specific encoding for text-based files
    const blob = new Blob([new Uint8Array([0xef, 0xbb, 0xbf]), content], {
      type: `${mimeType};charset=utf-8`,
    });

    // Create download URL
    const url = URL.createObjectURL(blob);

    // Create temporary link and trigger download
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportToCSV = () => {
    try {
      // Create CSV content with proper escaping
      const headers = Object.keys(reportData[0]);
      const csvContent = [
        headers.join(","),
        ...reportData.map((row) =>
          headers
            .map((header) => {
              const value = row[header as keyof typeof row];
              // Escape special characters and wrap in quotes if needed
              return typeof value === "string" && value.includes(",")
                ? `"${value.replace(/"/g, '""')}"`
                : value;
            })
            .join(",")
        ),
      ].join("\n");

      downloadFile(csvContent, "report.csv", "text/csv");
    } catch (error) {
      console.error("Error exporting to CSV:", error);
      alert("Failed to export CSV. Please try again.");
    }
  };

  const exportToXML = () => {
    try {
      // Create well-formed XML with proper escaping
      const xmlContent = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        "<report>",
        ...reportData.map((row) => {
          const entries = Object.entries(row)
            .map(([key, value]) => {
              // Escape special characters in XML
              const escapedValue = String(value)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&apos;");
              return `    <${key}>${escapedValue}</${key}>`;
            })
            .join("\n");
          return `  <record>\n${entries}\n  </record>`;
        }),
        "</report>",
      ].join("\n");

      downloadFile(xmlContent, "report.xml", "application/xml");
    } catch (error) {
      console.error("Error exporting to XML:", error);
      alert("Failed to export XML. Please try again.");
    }
  };

  const exportToExcel = () => {
    try {
      const headers = Object.keys(reportData[0]);
      const excelContent = [
        headers.join("\t"),
        ...reportData.map((row) =>
          headers
            .map((header) => {
              const value = row[header as keyof typeof row];
              // Format values for Excel
              return typeof value === "string" && value.includes("\t")
                ? `"${value.replace(/"/g, '""')}"`
                : value;
            })
            .join("\t")
        ),
      ].join("\n");

      downloadFile(
        excelContent,
        "report.xlsx",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
    } catch (error) {
      console.error("Error exporting to Excel:", error);
      alert("Failed to export Excsel file. Please try again.");
    }
  };

  //   const exportToPNG = async () => {
  //     const element = document.getElementById("report-content");
  //     if (!element) {
  //       alert("Could not find report content to export.");
  //       return;
  //     }

  //     try {
  //       // Set up canvas with proper dimensions and scaling
  //       const canvas = document.createElement("canvas");
  //       const scale = 2; // For better resolution
  //       canvas.width = element.offsetWidth * scale;
  //       canvas.height = element.offsetHeight * scale;
  //       const context = canvas.getContext("2d");

  //       if (!context) {
  //         throw new Error("Could not get canvas context");
  //       }

  //       // Scale everything for better quality
  //       context.scale(scale, scale);

  //       // Draw white background
  //       context.fillStyle = "white";
  //       context.fillRect(0, 0, canvas.width, canvas.height);

  //       // Convert DOM to image using html2canvas-like approach
  //       const elementHtml = element.outerHTML;
  //       const img = new Image();
  //       const svgBlob = new Blob(
  //         [
  //           `
  //         <svg xmlns="http://www.w3.org/2000/svg" width="${element.offsetWidth}" height="${element.offsetHeight}">
  //           <foreignObject width="100%" height="100%">
  //             <div xmlns="http://www.w3.org/1999/xhtml">
  //               ${elementHtml}
  //             </div>
  //           </foreignObject>
  //         </svg>
  //       `,
  //         ],
  //         { type: "image/svg+xml;charset=utf-8" }
  //       );

  //       const url = URL.createObjectURL(svgBlob);

  //       img.onload = () => {
  //         context.drawImage(img, 0, 0);
  //         URL.revokeObjectURL(url);

  //         // Create download link
  //         canvas.toBlob((blob) => {
  //           if (blob) {
  //             const url = URL.createObjectURL(blob);
  //             const link = document.createElement("a");
  //             link.download = "report.png";
  //             link.href = url;
  //             document.body.appendChild(link);
  //             link.click();
  //             document.body.removeChild(link);
  //             URL.revokeObjectURL(url);
  //           }
  //         }, "image/png");
  //       };

  //       img.src = url;
  //     } catch (error) {
  //       console.error("Error exporting to PNG:", error);
  //       alert("Failed to export PNG. Please try again.");
  //     }
  //   };
  const exportToPNG = async () => {
    try {
      // Create canvas
      const canvas = document.createElement("canvas");
      const scale = 2; // For better resolution
      const padding = 20;

      // Calculate dimensions based on content
      const cellWidth = 150;
      const cellHeight = 40;
      const cols = Object.keys(reportData[0]).length;
      const rows = reportData.length + 1; // +1 for header

      canvas.width = (cellWidth * cols + padding * 2) * scale;
      canvas.height = (cellHeight * rows + padding * 2) * scale;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Could not get canvas context");
      }

      // Scale everything for better quality
      ctx.scale(scale, scale);

      // Fill background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Set up text styling
      ctx.font = "14px Arial";
      ctx.textBaseline = "middle";

      // Draw headers
      const headers = Object.keys(reportData[0]);
      headers.forEach((header, index) => {
        // Header background
        ctx.fillStyle = "#f3f4f6";
        ctx.fillRect(
          padding + index * cellWidth,
          padding,
          cellWidth,
          cellHeight
        );

        // Header border
        ctx.strokeStyle = "#e5e7eb";
        ctx.strokeRect(
          padding + index * cellWidth,
          padding,
          cellWidth,
          cellHeight
        );

        // Header text
        ctx.fillStyle = "#000000";
        ctx.fillText(
          header,
          padding + index * cellWidth + 10,
          padding + cellHeight / 2
        );
      });

      // Draw data cells
      reportData.forEach((row, rowIndex) => {
        Object.values(row).forEach((value, colIndex) => {
          const y = padding + (rowIndex + 1) * cellHeight;
          const x = padding + colIndex * cellWidth;

          // Cell border
          ctx.strokeStyle = "#e5e7eb";
          ctx.strokeRect(x, y, cellWidth, cellHeight);

          // Cell text
          ctx.fillStyle = "#000000";
          ctx.fillText(String(value), x + 10, y + cellHeight / 2);
        });
      });

      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.download = "report.png";
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }
      }, "image/png");
    } catch (error) {
      console.error("Error exporting to PNG:", error);
      alert("Failed to export PNG. Please try again.");
    }
  };

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle>Sales Report</CardTitle>
      </CardHeader>
      <CardContent>
        <div id="report-content" className="mb-6">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {Object.keys(reportData[0]).map((header) => (
                  <th key={header} className="p-2 border bg-gray-100 text-left">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reportData.map((row, index) => (
                <tr key={index}>
                  {Object.values(row).map((value, i) => (
                    <td key={i} className="p-2 border">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex gap-4">
          <Button onClick={exportToCSV} className="flex items-center gap-2">
            <Download size={16} />
            CSV
          </Button>
          <Button onClick={exportToXML} className="flex items-center gap-2">
            <Download size={16} />
            XML
          </Button>
          <Button onClick={exportToExcel} className="flex items-center gap-2">
            <Download size={16} />
            Excel
          </Button>
          <Button onClick={exportToPNG} className="flex items-center gap-2">
            <Download size={16} />
            PNG
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExportableReport;
