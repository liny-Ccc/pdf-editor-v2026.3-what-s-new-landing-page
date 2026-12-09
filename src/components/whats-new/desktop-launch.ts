export function isDesktopPlatform(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return /Windows NT|Macintosh|Linux x86_64|Linux i686/.test(ua) && !/Android|iPhone|iPad|iPod|Mobile/.test(ua);
}

/**
 * Attempts to open the desktop app via its custom protocol.
 * If the app is not installed, the browser stays on the page; after a short
 * delay we redirect to the fallback URL.
 */
export function launchDesktopAppOrFallback(protocolUrl: string, fallbackUrl: string): void {
  if (typeof window === "undefined") return;

  if (!isDesktopPlatform()) {
    window.location.href = fallbackUrl;
    return;
  }

  // Track whether the app actually opened. When the OS hands off to the app,
  // the browser page usually loses focus or visibility.
  let appOpened = false;
  const markOpened = () => {
    appOpened = true;
  };
  window.addEventListener("blur", markOpened, { once: true });
  document.addEventListener("visibilitychange", markOpened, { once: true });

  // Try the custom protocol.
  window.location.href = protocolUrl;

  // If nothing happened after a short delay, assume the app is missing.
  window.setTimeout(() => {
    window.removeEventListener("blur", markOpened);
    document.removeEventListener("visibilitychange", markOpened);
    if (!appOpened) {
      window.location.href = fallbackUrl;
    }
  }, 1200);
}
