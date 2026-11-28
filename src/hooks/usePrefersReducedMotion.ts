import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// How React understands "subscribe" the settings, so we hear and note about the changes live.
function subscribe(onChange: () => void) {
    const media = window.matchMedia(QUERY);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

// usesSyncExternalStore reads a value that lives OUTSIDE React (here: a browser setting).
// The 3rd argument is what the SERVER assumes (false), so server and browser HTML
// MAtch on the first render, and react corrects itself right after if the setting is on.
export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(QUERY).matches,
        () => false,
    );
}