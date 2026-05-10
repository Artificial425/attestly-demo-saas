import * as Sentry from "@sentry/nextjs";

export function reportError(err: unknown, context?: Record<string, unknown>) {
  Sentry.captureException(err, { extra: context });
}
