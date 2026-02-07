// Shared helpers for handling API errors and mapping them to user-friendly messages.
// Example usage:
// try { ... } catch (error) { const msg = getErrorMessage(error); showToast(msg); }

export function getErrorMessage(error) {
  // Axios error with response message
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // Network error
  if (error?.message === "Network Error") {
    return "Network error. Please check your internet connection.";
  }

  // Fallback
  return "Something went wrong. Please try again.";
}

