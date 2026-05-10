"use client";
import posthog from "posthog-js";

if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_POSTHOG_KEY) {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
    api_host: "https://us.i.posthog.com",
    person_profiles: "identified_only",
  });
}

export function track(event: string, properties?: Record<string, unknown>) {
  if (typeof window !== "undefined") posthog.capture(event, properties);
}
