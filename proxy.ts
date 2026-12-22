import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/",
  "/upcoming",
  "/previous",
  "/recordings",
  "/personal-room",
  "/meeting(.*)",
]);

const stream = [
  "https://*.stream-io-api.com",
  "wss://*.stream-io-api.com",
  "https://*.stream-io-video.com",
  "wss://*.stream-io-video.com",
  "https://*.getstream.io",
  "wss://*.getstream.io",
];

export default clerkMiddleware(
  async (auth, req) => {
    if (isProtectedRoute(req)) await auth.protect();
  },
  {
    // Clerk adds its own sources; these are Stream's video servers.
    contentSecurityPolicy: {
      directives: {
        "connect-src": stream,
        "img-src": ["https://*.stream-io-cdn.com", "https://*.getstream.io", "blob:", "data:"],
        "media-src": ["'self'", "blob:", "mediastream:", "https://*.stream-io-cdn.com", "https://*.getstream.io"],
        "worker-src": ["'self'", "blob:"],
        "frame-ancestors": ["'none'"],
        "object-src": ["'none'"],
        "base-uri": ["'self'"],
        "form-action": ["'self'"],
      },
    },
  },
);

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
