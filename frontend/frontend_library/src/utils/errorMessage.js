/**
 * Normalizes an Axios error into a user-friendly message string.
 * Prefers the backend's own error message when available.
 * @param {unknown} error
 * @returns {string}
 */
export function getErrorMessage(error) {
  if (!error.response) {
    return 'Unable to reach the server. Please check your connection.';
  }
  if (error.response.status === 404) {
    return 'The requested resource was not found.';
  }
  // Use the backend's message if it sent one, otherwise fall back to generic text
  const backendMessage =
    error.response.data?.message ||
    error.response.data?.error ||
    (typeof error.response.data === 'string' ? error.response.data : null);

  if (error.response.status >= 500) {
    return backendMessage ?? 'A server error occurred. Please try again later.';
  }
  return backendMessage ?? 'An unexpected error occurred.';
}
