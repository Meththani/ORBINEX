declare module '@forge/bridge' {
  export interface ForgeViewContext {
    extension?: Record<string, unknown>;
    cloudId?: string;
    localId?: string;
    moduleKey?: string;
    siteUrl?: string;
    workspaceId?: string;
    [key: string]: unknown;
  }
  export function invoke<T = unknown>(functionKey: string, payload?: Record<string, unknown>): Promise<T>;
  export const view: { getContext(): Promise<ForgeViewContext> };
  export const router: { open(url: string): Promise<void>; navigate(url: string): Promise<void> };
}

declare module '*.css' {
  const css: string;
  export default css;
}
