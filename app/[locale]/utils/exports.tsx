const reportData = [
  { id: 1, name: "John Doe", sales: 1000, date: "2024-01-01" },
  { id: 2, name: "Jane Smith", sales: 1500, date: "2024-01-02" },
  { id: 3, name: "Bob Wilson", sales: 800, date: "2024-01-03" },
]; // array of objects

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

export const exportToCSV = (dataToExport: any) => {
  console.log("dataToExport", dataToExport);

  try {
    // Create CSV content with proper escaping
    const headers = Object.keys(dataToExport[0]);
    const csvContent = [
      headers.join(","),
      ...dataToExport.map((row: any) =>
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

    downloadFile(csvContent, "adfiData.csv", "text/csv");
  } catch (error) {
    console.error("Error exporting to CSV:", dataToExport);
    alert("Failed to export CSV. Please try again.");
  }
};

export const exportToXML = (dataToExport: any) => {
  console.log("dataToExport", dataToExport);
  try {
    // Create well-formed XML with proper escaping
    const xmlContent = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<adfiData>",
      ...dataToExport.map((row: any) => {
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
      "</adfiData>",
    ].join("\n");

    downloadFile(xmlContent, "adfiData.xml", "application/xml");
  } catch (error) {
    console.error("Error exporting to XML:", error);
    alert("Failed to export XML. Please try again.");
  }
};

export const exportToExcel = (dataToExport: any) => {
  console.log("dataToExport", dataToExport);
  try {
    const headers = Object.keys(dataToExport[0]);
    const excelContent = [
      headers.join("\t"),
      ...dataToExport.map((row: any) =>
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
      "adfiData.xlsx",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
  } catch (error) {
    console.error("Error exporting to Excel:", error);
    alert("Failed to export Excel file. Please try again.");
  }
};

export const exportToPNG = async (dataToExport: any) => {
  try {
    // Create canvas
    const canvas = document.createElement("canvas");
    const scale = 2; // For better resolution
    const padding = 20;

    // Calculate dimensions based on content
    const cellWidth = 150;
    const cellHeight = 40;
    const cols = Object.keys(dataToExport[0]).length;
    const rows = dataToExport.length + 1; // +1 for header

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
    const headers = Object.keys(dataToExport[0]);
    headers.forEach((header, index) => {
      // Header background
      ctx.fillStyle = "#f3f4f6";
      ctx.fillRect(padding + index * cellWidth, padding, cellWidth, cellHeight);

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
    dataToExport.forEach((row: any, rowIndex: number) => {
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
        link.download = "adfiData.png";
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
