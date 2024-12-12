export const logTrace = (...args: any) => {
  if (process.env.NEXT_ENV === "production") {
    return; // Do not log in production
  }
  console.log(...args); // Log the arguments to the console
  console.trace("Trace log:"); // Show the stack trace to indicate the calling location
};
