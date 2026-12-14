#!/usr/bin/env node
// GitHub User Activity - see README.md for the spec.
// Build this step by step (ask for "next step").
import { UserError } from "./errors.js";
import { fetchUserEvents } from "./github-api.js";
import { messages } from "./messages.js";
import { formatters, formatUnknownEvent } from "./formatters.js";

async function main() {
  const username = process.argv[2]?.trim();
  if (!username) {
    throw new UserError(messages.usage);
  }

  const { data } = await fetchUserEvents(username);

  if (data.length === 0) {
    console.log(messages.emptyEvents(username));
    return;
  }

  for (const event of data) {
    const format = formatters[`format${event.type}`] ?? formatUnknownEvent;
    console.log(`- ${format(event)}`);
  }
}

try {
  await main();
} catch (error) {
  console.error(error instanceof UserError ? error.message : error);
  process.exitCode = 1;
}
