// Every message the user can see, in one place.

const formatWait = (seconds) =>
  `${Math.floor(seconds / 60)} minutes and ${seconds % 60} seconds`;

export const messages = {
  usage: "Usage: github-activity <username>",

  // HTTP errors (GitHub answered with an error status)
  userNotFound: (username) => `User "${username}" not found.`,
  accessForbidden: (username) => `Access forbidden for user "${username}".`,
  tooManyRequests: (username) => `Too many requests for user "${username}".`,
  rateLimited: (secondsUntilReset) =>
    `Rate limit exceeded. Please try again in ${formatWait(secondsUntilReset)} or authenticate.`,
  httpError: (username, status) =>
    `Failed to fetch events for user "${username}". Status: ${status}.`,

  // Network errors (no answer from GitHub)
  timeout: (username, seconds) =>
    `Request timed out (waited ${seconds} seconds) while fetching events for user "${username}".`,
  network: "Network error while fetching. Please check your connection.",

  // Unexpected response body
  invalidJson: (username) =>
    `GitHub sent a response for user "${username}" that is not valid JSON.`,
  notAnArray: (username) =>
    `Invalid events data for user "${username}". Expected an array.`,

  emptyEvents: (username) => `No events found for user "${username}".`,
};
