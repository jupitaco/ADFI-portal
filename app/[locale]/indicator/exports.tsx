import { writeFile, utils } from "xlsx";
import { toPng } from "html-to-image";

export const exportAsCSV = (data: any) => {
  const csvHeader = "Region,Year,Value\n";
  const csvContent = data
    .map(({ region, data: regionData }: any) =>
      regionData
        .map((item: any) => `${region},${item.year},${item.value}`)
        .join("\n")
    )
    .join("\n");

  const csvData = csvHeader + csvContent;

  const blob = new Blob([csvData], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "data.csv";
  link.click();
  URL.revokeObjectURL(link.href);
};

export const exportAsXML = (data: any) => {
  const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n';
  const xmlContent = data
    .map(
      ({ region, data: regionData }: any) =>
        `<region name="${region}">\n${regionData
          .map(
            (item: any) =>
              `  <entry>\n    <year>${item.year}</year>\n    <value>${item.value}</value>\n  </entry>`
          )
          .join("\n")}\n</region>`
    )
    .join("\n");

  const xmlData = `${xmlHeader}<root>\n${xmlContent}\n</root>`;

  const blob = new Blob([xmlData], { type: "application/xml" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "data.xml";
  link.click();
  URL.revokeObjectURL(link.href);
};

export const exportAsExcel = (data: any) => {
  const allData = data.flatMap(({ region, data: regionData }: any) =>
    regionData.map((item: any) => ({
      Region: region,
      Year: item.year,
      Value: item.value,
    }))
  );

  const worksheet = utils.json_to_sheet(allData);
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Data");

  writeFile(workbook, "data.xlsx");
};

export const exportAsPNG = (
  data: Array<{ region: string; data: Array<{ year: number; value: number }> }>
) => {
  // Create a canvas element
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  // Check if the context is available
  if (!ctx) {
    console.error("Failed to get 2D context for canvas.");
    return;
  }

  // Determine canvas dimensions
  const regions = data.length;
  const pointsPerRegion = Math.max(...data.map((region) => region.data.length));
  canvas.width = 800;
  canvas.height = 50 + regions * 20 + pointsPerRegion * 20;

  // Set background
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Set font and text color
  ctx.fillStyle = "#000";
  ctx.font = "16px Arial";

  // Render data on canvas
  let y = 30;
  data.forEach(({ region, data: regionData }) => {
    ctx.fillText(`Region: ${region}`, 10, y);
    y += 20;
    regionData.forEach((item) => {
      ctx.fillText(`Year: ${item.year}, Value: ${item.value}`, 20, y);
      y += 20;
    });
    y += 10; // Add spacing between regions
  });

  // Convert canvas to a PNG blob and download
  canvas.toBlob((blob) => {
    if (!blob) {
      console.error("Failed to create blob from canvas.");
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "data.png";
    link.click();
    URL.revokeObjectURL(link.href);
  });
};

export const exportCompAsPNG = async (
  elementId: string,
  fileName: string
): Promise<void> => {
  try {
    const element = document.getElementById(elementId);

    if (!element) {
      throw new Error(`No element found with ID: ${elementId}`);
    }

    const dataUrl = await toPng(element);

    // Create a download link and trigger the download
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Error exporting component as PNG:", error);
  }
};
