// ═══════════════════════════════════════════════════════════════
//  MedCore PWA Service Worker
//  Handles: offline caching, background sync, install prompt
// ═══════════════════════════════════════════════════════════════

const CACHE_NAME    = "medcore-v1.0.0";
const DYNAMIC_CACHE = "medcore-dynamic-v1.0.0";

// Files to cache on install (app shell)
const STATIC_ASSETS = [
  "./index.html",
  "./hospital-admin-app.jsx",
  "./manifest.json",
  "https://unpkg.com/react@18/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18/umd/react-dom.production.min.js",
  "https://unpkg.com/@babel/standalone/babel.min.js",
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap",
];

// ── Install: cache all static assets ────────────────────────
self.addEventListener("install", event => {
  console.log("[MedCore SW] Installing…");
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("[MedCore SW] Caching app shell");
      // Cache what we can, ignore failures (fonts may need network)
      return Promise.allSettled(
        STATIC_ASSETS.map(url => cache.add(url).catch(() => console.warn("[MedCore SW] Could not cache:", url)))
      );
    }).then(() => self.skipWaiting())
  );
});

// ── Activate: clean up old caches ───────────────────────────
self.addEventListener("activate", event => {
  console.log("[MedCore SW] Activating…");
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== DYNAMIC_CACHE)
          .map(k => { console.log("[MedCore SW] Deleting old cache:", k); return caches.delete(k); })
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: serve from cache, fallback to network ────────────
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and browser extensions
  if (request.method !== "GET" || url.protocol === "chrome-extension:") return;

  // For Supabase API calls — network only, no caching
  if (url.hostname.includes("supabase.co")) {
    event.respondWith(
      fetch(request).catch(() => new Response(JSON.stringify({ error: "Offline" }), {
        headers: { "Content-Type": "application/json" }
      }))
    );
    return;
  }

  // For Google Fonts — cache first
  if (url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        const clone = response.clone();
        caches.open(DYNAMIC_CACHE).then(c => c.put(request, clone));
        return response;
      }).catch(() => new Response("", { status: 503 })))
    );
    return;
  }

  // For CDN scripts (React, Babel, etc.) — cache first
  if (url.hostname.includes("unpkg.com") || url.hostname.includes("cdnjs.cloudflare.com")) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          const clone = response.clone();
          caches.open(DYNAMIC_CACHE).then(c => c.put(request, clone));
          return response;
        });
      })
    );
    return;
  }

  // For app files — cache first, fallback to network, then offline page
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) {
        // Return cached, but also update in background
        fetch(request).then(response => {
          if (response.ok) {
            caches.open(CACHE_NAME).then(c => c.put(request, response));
          }
        }).catch(() => {});
        return cached;
      }
      // Not in cache — fetch from network
      return fetch(request).then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(DYNAMIC_CACHE).then(c => c.put(request, clone));
        }
        return response;
      }).catch(() => {
        // Completely offline — return index.html for navigation requests
        if (request.mode === "navigate") {
          return caches.match("./index.html");
        }
        return new Response("Offline", { status: 503 });
      });
    })
  );
});

// ── Background sync for pending saves ───────────────────────
self.addEventListener("sync", event => {
  if (event.tag === "sync-data") {
    console.log("[MedCore SW] Background sync triggered");
    // Data is already in localStorage — Supabase sync happens on next app open
  }
});

// ── Push notifications (future feature) ─────────────────────
self.addEventListener("push", event => {
  if (!event.data) return;
  const data = event.data.json();
  self.registration.showNotification(data.title || "MedCore", {
    body:    data.body || "New notification",
    icon:    "./icons/icon-192.png",
    badge:   "./icons/icon-192.png",
    vibrate: [200, 100, 200],
    data:    { url: data.url || "./" },
    actions: [
      { action: "open",    title: "Open App" },
      { action: "dismiss", title: "Dismiss"  },
    ]
  });
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  if (event.action === "open" || !event.action) {
    event.waitUntil(clients.openWindow(event.notification.data?.url || "./"));
  }
});

console.log("[MedCore SW] Service Worker loaded ✓");
