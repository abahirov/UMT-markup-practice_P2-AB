function extractErrorMessage(error, fallbackMessage) {
  const fallback = fallbackMessage || "Something went wrong with that request. Please try again.";
  const serverMessage = error && error.response && error.response.data && error.response.data.error;
  if (typeof serverMessage === "string") {
    return serverMessage;
  }
  if (error && error.message) {
    return error.message;
  }
  return fallback;
}
