import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

function NotFoundComponent() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px", background: "#F7FFF7" }}>
      <div style={{ maxWidth: 420, textAlign: "center" }}>
        <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 72, color: "#1A535C" }}>404</h1>
        <p style={{ color: "#666", marginTop: 8 }}>This page slipped between the pages.</p>
        <Link to="/" style={{ display: "inline-block", marginTop: 20, padding: "10px 22px", background: "#4ECDC4", color: "#1A535C", borderRadius: 24, fontWeight: 600 }}>Back home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px" }}>
      <div style={{ maxWidth: 420, textAlign: "center" }}>
        <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 32, color: "#1A535C" }}>Something went wrong</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          style={{ marginTop: 16, padding: "10px 22px", background: "#1A535C", color: "#FFE66D", border: "none", borderRadius: 24, fontWeight: 600 }}
        >Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "aayushma_ink — Aayushma Bhattarai" },
      { name: "description", content: "Writer, poet, public health student. A literary portfolio of essays, poems and reflections." },
      { property: "og:title", content: "aayushma_ink — Aayushma Bhattarai" },
      { property: "og:description", content: "Writer, poet, public health student. A literary portfolio of essays, poems and reflections." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "aayushma_ink" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "aayushma_ink — Aayushma Bhattarai" },
      { name: "twitter:description", content: "Writer, poet, public health student. A literary portfolio of essays, poems and reflections." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/51436c81-8ee1-47f7-a672-dac3ae60b666/id-preview-8bf2d1c3--e3becd0e-3fbe-4052-8232-d7e2a05c4f8b.lovable.app-1781804143275.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/51436c81-8ee1-47f7-a672-dac3ae60b666/id-preview-8bf2d1c3--e3becd0e-3fbe-4052-8232-d7e2a05c4f8b.lovable.app-1781804143275.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Lavishly+Yours&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Inter:wght@400;500;600&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: 0 }}>
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
