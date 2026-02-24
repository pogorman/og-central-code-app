/**
 * PowerProvider bootstraps the Power Apps Code App SDK.
 * In local dev (pac code run), the SDK proxy is available automatically.
 * In production, the managed shell provides the SDK context.
 *
 * DO NOT restructure this file without understanding the SDK contract.
 */

let isInitialized = false;

export const PowerProvider = {
  async initialize(): Promise<void> {
    if (isInitialized) return;
    // The PAC code runtime injects the connector/auth bridge.
    // For now, we just mark initialization as complete.
    // When running via `pac code run`, API calls are proxied automatically.
    isInitialized = true;
  },

  isReady(): boolean {
    return isInitialized;
  },
};
