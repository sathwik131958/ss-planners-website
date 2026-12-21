"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/** A browser-only value that is empty in the static HTML and filled in after hydration. */
export function useClientValue(read: () => string): string {
  return useSyncExternalStore(noSubscribe, read, () => "");
}
