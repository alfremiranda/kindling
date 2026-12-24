/**
 * Whether the browser engine is WebKit: Safari, and every browser on iOS. Only for a workaround that no feature test can decide, such as
 * "the state is exposed but VoiceOver does not speak it". Asked when it is needed, not at import, so it is safe without a `navigator`.
 */
export function isWebKit(): boolean {
  const ua = typeof navigator === 'undefined' ? '' : (navigator.userAgent ?? '');
  return /AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua);
}
