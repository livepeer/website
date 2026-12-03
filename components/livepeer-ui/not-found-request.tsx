"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const subscribeToNothing = () => () => undefined;

/**
 * The address that was asked for, in mono over the 404's headline: "404 ·
 * /pricng". Read on the client, since the not-found page is rendered once for
 * every missing address. Only the address gives way when the line is short
 * of room, so the status is always read.
 *
 * The address appears only after hydration. The root 404 is prerendered and
 * served for every unknown URL, so the pathname it was built with is not the
 * one in the browser, and rendering it on the first pass would make the
 * server's HTML and the client's tree disagree on a hard load.
 */
export function NotFoundRequest() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false
  );
  const pathname = usePathname() ?? "/";
  let path = pathname;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    // A malformed escape: show it as it came.
  }

  return (
    <p className="flex max-w-full items-baseline gap-x-[1ch] font-mono text-xs whitespace-nowrap text-muted-foreground">
      <span className="shrink-0 text-foreground">404</span>
      {hydrated && (
        <>
          <span className="shrink-0" aria-hidden="true">
            ·
          </span>
          <span className="min-w-0 truncate">{path}</span>
        </>
      )}
    </p>
  );
}
