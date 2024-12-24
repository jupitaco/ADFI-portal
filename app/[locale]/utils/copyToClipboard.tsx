export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    console.log("Text copied to clipboard:", text);

    return true;
  } catch (error) {
    console.error("Failed to copy text to clipboard:", error);

    return false;
  }
};
