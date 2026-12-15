import {registerRequest} from "../lib/watch";
import handler from "vinext/server/fetch-handler";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";

const worker = {
  async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext<{ CONNECTORS?: ConnectorBinding }>) {
    let binding = ctx.props?.CONNECTORS;
    // Local preview emulates the same request-scoped capability. This branch and
    // the auxiliary service binding are absent from production builds.
    if (import.meta.env.DEV && !binding && env.CONNECTORS) {
      const preview = env.CONNECTORS;
      const expiresAt = Date.now() + 60_000;
      binding = {
        async getContext() {
          if (Date.now() >= expiresAt) return { status: "request_context_expired" };
          return preview.getContext?.() ?? { status: "binding_unavailable" };
        },
        async invoke(connectorId, actionName, args) {
          if (Date.now() >= expiresAt) {
            return { status: "request_context_expired", message: "This request has expired. Please try again." };
          }
          return preview.invoke(connectorId, actionName, args);
        },
      };
    }
    const url = new URL(request.url);
    const started = Date.now();
    const record = (code:number) => {
      if(env.DB && url.pathname === '/api') ctx.waitUntil(registerRequest(env.DB,url,code,started));
    };
    const response = await runWithConnectorBinding(binding, () => handler.fetch(request, env, ctx))
      .catch((error: unknown) => { record(500); throw error; });
    record(response?.status || 500);
    // The standalone reader is embeddable. All authenticated studio documents
    // and RSC payloads are private, including responses restored after logout.
    if (!response || response.status === 101 || new URL(request.url).pathname.startsWith('/reader/')) return response;
    const out = new Response(response.body, response);
    const headers = out.headers;
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "no-referrer");
    headers.set("Cache-Control", "private, no-store");
    if (headers.get("Content-Type")?.includes("text/html")) {
      headers.set("X-Frame-Options", "SAMEORIGIN");
      headers.append("Content-Security-Policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'");
      headers.set("Permissions-Policy", "microphone=(), geolocation=()");
    }
    return out;
  },
};

export default worker;
