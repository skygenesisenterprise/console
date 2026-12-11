#!/bin/bash
set -euo pipefail

# Kumo Docs Staging Deployment Script
# Deploys kumo-docs to staging environment on merge to main

echo "📚 Starting kumo-docs staging deployment..."

# Verify Console credentials
if [ -z "$CONSOLE_API_TOKEN" ] || [ -z "$CONSOLE_ACCOUNT_ID" ]; then
  echo "❌ CONSOLE_API_TOKEN and CONSOLE_ACCOUNT_ID are required"
  exit 1
fi

echo "🔨 Building @console/kumo library..."
pnpm --filter @console/kumo build

echo "🔨 Building kumo-docs..."
pnpm --filter @console/kumo-docs-astro build

echo "🚀 Deploying to staging..."
cd packages/kumo-docs-astro
pnpm exec wrangler deploy --env staging

echo "🎉 Kumo docs staging deployment complete!"
