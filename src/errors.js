// An error meant for the user: the CLI prints only its message, without a stack trace.
export class UserError extends Error {
  name = "UserError";
}
