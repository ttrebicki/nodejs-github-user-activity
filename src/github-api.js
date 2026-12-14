// Talks to the GitHub API and turns every failure into a UserError with a clear message.
import { UserError } from "./errors.js";
import { messages } from "./messages.js";

const REQUEST_TIMEOUT_MS = 15_000;

const HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "github-activity-script",
};

export async function fetchUserEvents(username) {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/events`;
  const res = await send(url, username);

  if (!res.ok) {
    throw httpError(res, username);
  }

  const data = await readJson(res, username);
  if (!Array.isArray(data)) {
    throw new UserError(messages.notAnArray(username));
  }

  return { data, status: res.status };
}

// Only fetch sits in try: anything caught here is a network problem, not a bug.
async function send(url, username) {
  try {
    return await fetch(url, {
      headers: HEADERS,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (error) {
    throw networkError(error, username);
  }
}

// The timeout also covers reading the body, and the connection can drop mid-body.
async function readJson(res, username) {
  try {
    return await res.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new UserError(messages.invalidJson(username), { cause: error });
    }
    if (error.name === "TimeoutError" || error.cause) {
      throw networkError(error, username);
    }
    throw error;
  }
}

function networkError(error, username) {
  const message =
    error.name === "TimeoutError"
      ? messages.timeout(username, REQUEST_TIMEOUT_MS / 1000)
      : messages.network;
  return new UserError(message, { cause: error });
}

function httpError(res, username) {
  const { status } = res;

  if (status === 404) {
    return new UserError(messages.userNotFound(username));
  }

  if (status === 403 || status === 429) {
    if (res.headers.get("X-RateLimit-Remaining") === "0") {
      return new UserError(messages.rateLimited(secondsUntilReset(res)));
    }
    return new UserError(
      status === 403
        ? messages.accessForbidden(username)
        : messages.tooManyRequests(username),
    );
  }

  return new UserError(messages.httpError(username, status));
}

// X-RateLimit-Reset is a Unix time in seconds; a missing or broken header counts as 0.
function secondsUntilReset(res) {
  const resetAt = Number(res.headers.get("X-RateLimit-Reset")) || 0;
  const now = Math.floor(Date.now() / 1000);
  return Math.max(0, resetAt - now);
}
