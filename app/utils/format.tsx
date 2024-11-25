export function formatNumber(value: string | number): string {
  // Convert the value to a number type
  const number: number = typeof value === "string" ? parseFloat(value) : value;
  // Check if the conversion resulted in a valid number
  if (isNaN(number)) {
    return "Invalid number";
  }
  // Format the number with commas as thousands separators and round to two decimal places
  return number.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function toPascalCase(str: string): string {
  return str
    .replace(/(?:^\w|\b\w)/g, (word: string) => {
      return word.toUpperCase();
    })
    .replace(/\s+/g, " ")
    .trim(); // Add space between words and trim any leading/trailing spaces
}

export function toCamelCase(str: string): string {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word: string, index: number) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    })
    .replace(/\s+/g, "");
}

// export const capitalizeFirstLetter = (value: string) => {
//   return value.charAt(0).toUpperCase() + value.slice(1);
// };

export function capitalizeFirstLetter(str: string): string {
  if (str.length === 0) {
    return ""; // Handle empty string case
  }

  return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

interface JsonApiResponse {
  data: Array<{
    attributes: {
      title: string;
      type: string;
    };
  }>;
}

export const cleanAndUniqueTitles = (
  data: JsonApiResponse,
  type: "country" | "indicator"
): SearchResult[] => {
  if (type === "indicator") {
    return Array.from(
      new Set(
        data.data.map((item) =>
          item.attributes.title
            .replace(/[-–].*$/, "")
            .replace(/\d+/g, "")
            .replace(/[^\w\s]/g, "")
            .trim()
        )
      )
    ).map((title) => ({
      type,
      title,
    }));
  } else if (type === "country") {
    return Array.from(
      new Set(data.data.map((item) => item.attributes.title.trim()))
    ).map((title) => ({
      type,
      title,
    }));
  }

  return data.data.map((item) => ({
    type,
    title: item.attributes.title,
  }));
};

export const cleanString = (str: string): string => {
  return str
    .replace(/[-–].*$/, "")
    .replace(/\d+/g, "")
    .replace(/[^\w\s]/g, "")
    .trim();
};

export const cleanUrlPath = (url: string): string => {
  return url
    .replace(/%20/g, "-")
    .replace(/\s+/g, "-")
    .replace(/%[0-9A-F]{2}/gi, "_")
    .replace(/-+/g, "_")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
};
