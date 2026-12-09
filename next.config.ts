import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // PostHog reverse proxy: analytics go to our own /vz-relay path, so ad
  // blockers that block posthog.com don't drop them. The name is deliberately
  // generic: blocklists also catch common proxy paths like /ingest. If you
  // rename it, update src/instrumentation-client.ts (api_host), the
  // src/proxy.ts matcher and src/app/robots.ts too. EU region.
  async rewrites() {
    return [
      {
        source: "/vz-relay/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/vz-relay/array/:path*",
        destination: "https://eu-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/vz-relay/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
  // PostHog's API paths end in a slash; don't redirect them away from it.
  skipTrailingSlashRedirect: true,
};

// Auto-detects ./src/i18n/request.ts
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
