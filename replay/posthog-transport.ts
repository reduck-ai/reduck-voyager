// The hosts where the reduck-ph-proxy Cloudflare Worker is routed (`<host>/_m/*`). It relays
// /_m/static/* and /_m/array/* to eu-assets.i.posthog.com and the rest of /_m/ to eu.i.posthog.com.
// Any other host (www, staging, previews, localhost) has no route there and must use the direct host.
const proxiedHosts = ["reduck.ai", "blog.reduck.ai", "docs.reduck.ai", "geo.reduck.ai", "voyager.reduck.ai"];

export type Transport = "proxy" | "direct";

export const transportFor = (hostname: string): Transport =>
	proxiedHosts.includes(hostname.toLowerCase()) ? "proxy" : "direct";

export const apiHostFor = (transport: Transport): string =>
	transport === "proxy" ? "/_m" : "https://eu.i.posthog.com";
