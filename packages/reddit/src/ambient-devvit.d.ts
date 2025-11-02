// Minimal ambient declarations to allow local typechecking when private
// packages aren't available. These intentionally use `any` to be permissive
// — replace with proper types when the real packages are available.

declare module '@devvit/protos' {
  export const Listing: any;
  export type Listing = any;
  export const ListingProto: any;
  export type ListingProto = any;
  export type Metadata = any;
  export type RedditObject = any;
  export type SubmitResponse = any;
  export const SubmitRequest: any;
  export type SubmitRequest = any;
  export type GalleryMediaStatus = any;
  export const GalleryMediaStatusProto: any;
  export const GalleryMediaStatus: any;
  export type GalleryMediaStatusProto = any;
  export const Block: any;
  export type Block = any;
  export type DevvitPostData = any;
  export const UIResponse: any;
  export const FlairCsvResult: any;
  export const JsonStatus: any;
  export const SetCustomPostPreviewRequest_BodyType: any;
  const _default: any;
  export default _default;
}

declare module '@devvit/protos/*' {
  export const anyExport: any;
  const _default: any;
  export default _default;
}

declare module '@devvit/protos/json/*' {
  export const SetCustomPostPreviewRequest_BodyType: any;
  export type SplashPostData = any;
  export type DevvitPostData = any;
  export const Scope: any;
  const _default: any;
  export default _default;
}

declare module '@devvit/public-api/*' {
  export const BlocksHandler: any;
  const _default: any;
  export default _default;
}

declare module '@devvit/server' {
  export const context: any;
  const _default: any;
  export default _default;
}

declare module '@devvit/shared-types/*' {
  export const Header: any;
  export const assertNonNull: any;
  export type PostData = any;
  export const RichTextBuilder: any;
  export type RichTextBuilder = any;
  export type AppConfig = any;
  export type AppPostEntrypointConfig = any;
  export const defaultPostEntry: any;
  export type DevvitWorkerGlobal = any;
  export function isT3(v: any): boolean;
  export function T2(v: any): any;
  export function T3(v: any): any;
  export function T5(v: any): any;
  export type T2 = string;
  export type T3 = string;
  export type T5 = string;
  const _default: any;
  export default _default;
}

declare module '@devvit/splash/*' {
  export const Loading: any;
  export const backgroundUrl: any;
  const _default: any;
  export default _default;
}

// Generic wildcard for other @devvit imports
declare module '@devvit/*' {
  const whatever: any;
  export default whatever;
}

// Provide a minimal JSX namespace so files using JSX compile in this environment.
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  // minimal Element type
  type Element = any;
}

// Allow imports of .js files under @devvit/protos/json/...
// also expose generic json paths under protos
// (note: specific '@devvit/protos/json/*' declarations above cover exported names)

// Node globals used by the code
declare const devvit: any;
declare const Buffer: any;

