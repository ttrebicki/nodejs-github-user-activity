// One line of text per GitHub event.
// Each key is "format" + event.type, e.g. formatPushEvent for "PushEvent".

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export const formatters = {
  formatPushEvent: ({ repo, payload }) =>
    `Pushed to ${payload.ref.replace("refs/heads/", "")} in ${repo.name}`,

  // ref_type: "branch" | "tag" | "repository" (ref is null for a repository)
  formatCreateEvent: ({ repo, payload }) =>
    payload.ref_type === "repository"
      ? `Created repository ${repo.name}`
      : `Created ${payload.ref_type} "${payload.ref}" in ${repo.name}`,

  // ref_type: "branch" | "tag"
  formatDeleteEvent: ({ repo, payload }) =>
    `Deleted ${payload.ref_type} "${payload.ref}" in ${repo.name}`,

  // action: "opened" | "closed" | "reopened" | "assigned" | "labeled" | ...
  formatIssuesEvent: ({ repo, payload }) =>
    `${capitalize(payload.action)} issue #${payload.issue.number} in ${repo.name}: "${payload.issue.title}"`,

  // A comment on a pull request also comes as IssueCommentEvent, with issue.pull_request set.
  formatIssueCommentEvent: ({ repo, payload }) => {
    const target = payload.issue.pull_request ? "pull request" : "issue";
    return `Commented on ${target} #${payload.issue.number} in ${repo.name}: "${payload.issue.title}"`;
  },

  // action: "opened" | "closed" | "merged" | "reopened" | "assigned" | ...
  // payload.pull_request has no title in real responses, only url, id, number, head and base.
  formatPullRequestEvent: ({ repo, payload }) =>
    `${capitalize(payload.action)} pull request #${payload.number} in ${repo.name}`,

  formatPullRequestReviewEvent: ({ repo, payload }) =>
    `Reviewed pull request #${payload.pull_request.number} in ${repo.name}`,

  formatPullRequestReviewCommentEvent: ({ repo, payload }) =>
    `Commented on pull request #${payload.pull_request.number} in ${repo.name}`,

  // release.name can be an empty string, tag_name is always set.
  formatReleaseEvent: ({ repo, payload }) =>
    `${capitalize(payload.action)} release ${payload.release.tag_name} in ${repo.name}`,

  formatForkEvent: ({ repo, payload }) =>
    `Forked ${repo.name} to ${payload.forkee.full_name}`,

  formatWatchEvent: ({ repo }) => `Starred ${repo.name}`,
};

// Fallback for event types without a formatter above.
export const formatUnknownEvent = ({ type, repo }) => `${type} in ${repo.name}`;
