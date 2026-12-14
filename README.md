# GitHub User Activity (Node.js)

**Project URL:** https://roadmap.sh/projects/github-user-activity

Solution for the [GitHub User Activity project](https://roadmap.sh/projects/github-user-activity) on [roadmap.sh](https://roadmap.sh/).

A command-line app that takes a GitHub username, fetches the user's recent public activity from the GitHub API and prints it in the terminal as a readable list.

## What it should do

1. Accept a GitHub username as a command-line argument.
2. Fetch the user's recent activity from the GitHub API endpoint `https://api.github.com/users/<username>/events`.
3. Display the activity in the terminal as short, human-readable lines.
4. Handle errors gracefully: a missing argument, an unknown username and API or network failures.

### Constraints

- Any language is allowed. This repo uses **Node.js** (no frameworks, **no external libraries**).
- Fetch the data with Node's built-in `fetch`, not with an HTTP library.

## Example commands

```bash
github-activity kamranahmedse
# Output:
# - Pushed 3 commits to kamranahmedse/developer-roadmap
# - Opened a new issue in kamranahmedse/developer-roadmap
# - Starred kamranahmedse/developer-roadmap
# - ...
```

> **Note:** GitHub's Events API no longer includes the list of commits (or their count) in `PushEvent`, so this app prints `Pushed to <branch> in <repo>` instead of `Pushed 3 commits to <repo>`.

## Requirements

- [Node.js](https://nodejs.org/) **18 or newer** (ES modules, built-in `fetch`).

```bash
node -v
```

## Setup

```bash
npm install
```

To use the `github-activity` command globally (optional):

```bash
npm link
```

To remove the global command later:

```bash
npm rm -g nodejs-github-user-activity
```

## Usage

```bash
node src/github-activity.js <username>
```

or:

```bash
npm start -- <username>
```

or (after `npm link`):

```bash
github-activity <username>
```
