export function formatNumber(value: string | number): string {
  if (value === null || value === undefined) {
    return "N/A"; // Handle null or undefined values
  }

  const strValue = value.toString();

  if (strValue.includes("%")) {
    return strValue;
  } else {
    // Convert the value to a number type
    const number: number =
      typeof value === "string" ? parseFloat(value) : value;
    // Check if the conversion resulted in a valid number
    if (isNaN(number)) {
      return "N/A"; //Invalid number
    }
    // Format the number with commas as thousands separators and round to two decimal places
    return number.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
}

export function removePercentage(value: string): string {
  // if (typeof value === "string" && value.includes("%")) {
  //   return parseFloat(value.replace("%", ""));
  // } else {
  //   return typeof value === "number" ? value : 0;
  // }
  if (typeof value === "string" && value.includes("%")) {
    return value.replace("%", "");
  } else {
    return value;
  }
}

export const formatLargeNumber = (num: number): string => {
  const toNum = Number(num);
  if (toNum >= 1e9) {
    return (toNum / 1e9)?.toFixed(2) + "B";
  } else if (toNum >= 1e6) {
    return (toNum / 1e6)?.toFixed(1) + "M";
  } else if (toNum >= 1e3) {
    return (toNum / 1e3)?.toFixed(1) + "K";
  }
  return toNum?.toFixed(2);
};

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

export function capitalizeWords(str: string) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }

  return str
    .split(" ") // Split the string into an array of words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize the first letter and make the rest lowercase
    .join(" "); // Join the words back into a single string
}

export function capitalizeFirstLetter(str: string): string {
  if (str.length === 0) {
    return ""; // Handle empty string case
  }

  return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

export function formatDateSlash(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB");
}

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

interface JsonApiResponse {
  data: Array<{
    attributes: {
      title: string;
      field_metric_input_short_definit?: string;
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
        data.data.map((item) => {
          const textToClean =
            item.attributes.field_metric_input_short_definit ||
            item.attributes.title;
          return (
            textToClean
              //.replace(/[-–].*$/, "")
              //.replace(/\d+/g, "")
              //.replace(/[^\w\s]/g, "")
              .trim()
          );
        })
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
    title:
      item.attributes.field_metric_input_short_definit || item.attributes.title,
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
    .replace(/%/g, "_")
    .replace(/\s+/g, "-")
    .replace(/%[0-9A-F]{2}/gi, "_")
    .replace(/-+/g, "_")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
};

export function convertFieldName(machineName: string): string {
  if (typeof machineName !== "string") {
    const readableInput =
      typeof machineName === "object" && machineName !== null
        ? JSON.stringify(machineName, null, 2) // Pretty-print the object
        : machineName;

    throw new TypeError(
      `Input must be a string. Received: ${machineName} ${readableInput} (${typeof machineName})`
    );
  }
  return (
    machineName
      // Handle special character sequences first
      .replace(/--/g, "(") // Replace 00 with opening bracket
      .replace(/111/g, ")") // Replace 111 with closing bracket
      .replace(/55/g, "$") // Replace 55 with dollar sign
      .replace(/18/g, "%") // Replace 18 with percentage sign
      .replace(/05/g, ",") // Replace 05 with comma
      .replace(/93/g, "/") // Replace 93 with slash
      // .replace(/05/g, ",") // Replace 05 with comma
      .replace(/399/g, "15") // Replace 399 with 15
      .replace(/799/g, "+") // Replace 799 with +
      .replace(/%2C/g, ",") // Replace %2c with ,
      .replace(/%20/g, " ") // Replace %20 with ,

      .replace(/_/g, " ")
  ); // Replace underscores with spaces
}
export function convertFieldNameRe(machineName: string): string {
  return (
    machineName
      // Handle special character sequences first
      .replace(/--/g, "(") // Replace 00 with opening bracket
      .replace(/111/g, ")") // Replace 111 with closing bracket
      .replace(/55/g, "$") // Replace 55 with dollar sign
      .replace(/18/g, "%") // Replace 18 with percentage sign
      .replace(/05/g, ",") // Replace 05 with comma
      .replace(/93/g, "/") // Replace 93 with slash
      // .replace(/05/g, ",") // Replace 05 with comma
      .replace(/399/g, "15") // Replace 399 with 15
      .replace(/799/g, "+") // Replace 799 with +
      .replace(/%2C/g, ",") // Replace %2c with ,

    //.replace(/_/g, " ")
  ); // Replace underscores with spaces
}

export function reverseConvertedFieldnames(convertedName: string): string {
  return (
    convertedName
      // Reverse replacements in reverse order of original function
      .replace(/ /g, "_") // Replace spaces with underscores
      .replace(/,/g, "%2C") // Replace commas with %2C
      .replace(/\+/g, "799") // Replace + with 799
      .replace(/15/g, "399") // Replace 15 with 399
      .replace(/\//g, "93") // Replace slash with 93
      .replace(/,/g, "05") // Replace comma with 05
      .replace(/%/g, "18") // Replace percentage sign with 18
      .replace(/\$/g, "55") // Replace dollar sign with 55
      .replace(/\)/g, "111") // Replace closing bracket with 111
      .replace(/\(/g, "--") // Replace opening bracket with --
  );
}

export function convertLinkUrl(machineName: string): string {
  return (
    machineName
      // Handle special character sequences first
      .replace(/--/g, "(") // Replace 00 with opening bracket
      .replace(/111/g, ")") // Replace 111 with closing bracket
      .replace(/55/g, "$") // Replace 55 with dollar sign
      .replace(/18/g, "%") // Replace 18 with percentage sign
      .replace(/05/g, ",") // Replace 05 with comma
      .replace(/93/g, "/") // Replace 93 with slash
      // .replace(/05/g, ",") // Replace 05 with comma
      .replace(/399/g, "15") // Replace 399 with 15
      .replace(/799/g, "+") // Replace 799 with +
      .replace(/%25/g, "%") // Replace %25 with %
      .replace(/%24/g, "$") // Replace %24 with $

      .replace(/_/g, " ")
  ); // Replace underscores with spaces
}

export function underscores(machineName: string): string {
  return machineName.replace(/\s/g, "_");
}
export function reverseUnderscores(machineName: string): string {
  return machineName.replace(/_/g, " ");
}

export const customEncode = (str: string) => {
  return str
    .replace(/,/g, "%2C")
    .replace(/\(/g, "%28")
    .replace(/\)/g, "%29")
    .replace(/%/g, "%25")
    .replace(/\s/g, "_");
};

export const encodeParam = (str: string) => {
  console.log("Before encoding:", str);
  let encoded = str
    .replace(/,/g, "%2C") // comma
    .replace(/\(/g, "%28") // opening parenthesis
    .replace(/%/g, "%25") // percent
    .replace(/\)/g, "%29") // closing parenthesis
    .replace(/\s/g, "_");
  console.log("After encoding:", encoded);

  return encoded;
};

export const repParenthesis = (str: string) => {
  return str
    .replace(/\(/g, "%28") // opening parenthesis
    .replace(/\)/g, "%29"); // closing parenthesis
};

/**
 * Maps special characters to URL-safe alternatives and vice versa
 */
const CHARACTER_MAP = {
  encode: {
    // test all characters on the right by searching for them
    " ": "_",
    "&": "andd5",
    "/": "fslash", // changed from "-" to "fsl" (forward slash)
    "\\": "bslash", // changed from "-" to "bsl" (back slash)
    "(": "lbrk8",
    ")": "rbrk8",
    "%": "pctge",
    "+": "plusss",
    ",": "cmma", // changed from "__" to "cm" (comma)
    ".": "do0t",
    "'": "sq8", // changed from "" to "sq" (single quote)
    '"': "dq8", // changed from "" to "dq" (double quote)
    "!": "exclam8", // ----------------------- to change
    "@": "at01", // ----------------------- to change
    "#": "hash8",
    $: "usd5",
    "*": "starr",
    "=": "eq0",
    "?": "qmrk",
    ":": "col8", // changed from "--" to "col" (colon)
    ";": "scol8", // changed from "sc" to "scol" (semicolon)
    "<": "lt8",
    ">": "gr8t",
    "|": "pipe1",
    "{": "lcbr4",
    "}": "rcbr4",
    "`": "bkq8", // changed from "" to "bq" (backtick)
    "~": "tilde5",
    "-": "hyp7", // Added explicit mapping for hyphen
  },
  decode: {} as { [key: string]: string },
};

// Build reverse mapping for decode
CHARACTER_MAP.decode = Object.entries(CHARACTER_MAP.encode).reduce(
  (acc, [key, value]) => {
    if (value) {
      acc[value] = key;
    }
    return acc;
  },
  {} as { [key: string]: string }
);

export function encodeToUrl(str: string): string {
  if (!str) return "";

  let result = str;

  // Sort replacements by length (longest first) to avoid partial matches
  const sortedReplacements = Object.entries(CHARACTER_MAP.encode).sort(
    (a, b) => b[1].length - a[1].length
  );

  // Replace special characters with their URL-safe alternatives
  for (const [char, replacement] of sortedReplacements) {
    const escapedChar = char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedChar, "g");
    result = result.replace(regex, replacement);
  }

  // Remove any remaining special characters
  result = result.replace(/[^a-zA-Z0-9_\-\[\]]/g, "");

  return result;
}

export function decodeFromUrl(urlStr: string): string {
  if (!urlStr) return "";

  let result = urlStr;

  // Sort replacements by length (longest first) to avoid partial matches
  const sortedReplacements = Object.entries(CHARACTER_MAP.decode).sort(
    (a, b) => b[0].length - a[0].length
  );

  for (const [urlSafe, original] of sortedReplacements) {
    const escapedUrlSafe = urlSafe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedUrlSafe, "g");
    result = result.replace(regex, original);
  }

  return result;
}

/**
 * Converts an array of strings to a URL-friendly format
 * @param strings Array of strings to convert
 * @returns URL-friendly string representing the array
 */
export function encodeArrayToUrl(strings: string[]): string {
  if (!strings || !strings.length) return "";

  // Encode each string and join with a delimiter
  // Using '~' as a delimiter since it's unlikely to appear in encoded strings
  const encodedStrings = strings.map((str) => encodeToUrl(str));

  // Remove any empty strings
  const filteredStrings = encodedStrings.filter((str) => str.length > 0);

  // Join with delimiter and encode the entire string for URL safety
  return encodeURIComponent(filteredStrings.join("~"));
}

/**
 * Converts a URL-friendly string back to an array of original strings
 * @param urlStr The URL-friendly string to convert
 * @returns Array of original strings
 */
export function decodeArrayFromUrl(urlStr: string): string[] {
  if (!urlStr) return [];

  try {
    // First decode the URL encoding
    const decodedStr = decodeURIComponent(urlStr);

    // Split by delimiter
    const encodedStrings = decodedStr.split("~");

    // Decode each individual string
    return encodedStrings
      .map((str) => decodeFromUrl(str))
      .filter((str) => str.length > 0); // Remove any empty strings
  } catch (error) {
    console.error("Error decoding array from URL:", error);
    return [];
  }
}
