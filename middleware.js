// Sends anyone on the old haydonhulme.vercel.app address to hulmeheights.com.
// (The host redirect in vercel.json doesn't fire on *.vercel.app, so it's done here.)
// Only runs on page paths (no file extension), so images, scripts and /api calls are untouched.
export const config = { matcher: ['/', '/((?!api/)[^.]*)'] };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === 'haydonhulme.vercel.app') {
    return Response.redirect('https://hulmeheights.com' + url.pathname + url.search, 301);
  }
}
