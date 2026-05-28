#!/usr/bin/env bash
# Deploy dist/ to IONOS webspace over SFTP.
# Loads credentials from .deploy.env (gitignored). See .deploy.env.example.
set -euo pipefail

cd "$(dirname "$0")/.."

if [[ ! -f .deploy.env ]]; then
  echo "Error: .deploy.env not found. Copy .deploy.env.example to .deploy.env and fill in values." >&2
  exit 1
fi

# shellcheck disable=SC1091
set -a; source .deploy.env; set +a

: "${DEPLOY_HOST:?DEPLOY_HOST missing in .deploy.env}"
: "${DEPLOY_USER:?DEPLOY_USER missing in .deploy.env}"
: "${DEPLOY_PASS:?DEPLOY_PASS missing in .deploy.env}"
: "${DEPLOY_PATH:?DEPLOY_PATH missing in .deploy.env}"
DEPLOY_PORT="${DEPLOY_PORT:-22}"

if ! command -v sshpass >/dev/null 2>&1; then
  echo "Error: sshpass is required. Install it with: brew install sshpass" >&2
  exit 1
fi

echo "Building production bundle..."
npm run build

write_route_shell() {
  local output_path="$1"
  local title="$2"
  local description="$3"
  local canonical="$4"
  local image="$5"
  local type="$6"
  local image_type="${7:-image/png}"

  mkdir -p "$(dirname "$output_path")"
  cp dist/index.html "$output_path"

  TITLE="$title" DESC="$description" CANONICAL="$canonical" IMAGE="$image" TYPE="$type" IMAGE_TYPE="$image_type" perl -0pi -e '
    s#<title>.*?</title>#<title>$ENV{TITLE}</title>#s;
    s#(<meta\s+name="description"\s+content=")[^"]*(")#$1$ENV{DESC}$2#s;
    s#(<link\s+rel="canonical"\s+href=")[^"]*(")#$1$ENV{CANONICAL}$2#s;
    s#(<meta\s+property="og:type"\s+content=")[^"]*(")#$1$ENV{TYPE}$2#s;
    s#(<meta\s+property="og:url"\s+content=")[^"]*(")#$1$ENV{CANONICAL}$2#s;
    s#(<meta\s+property="og:title"\s+content=")[^"]*(")#$1$ENV{TITLE}$2#s;
    s#(<meta\s+property="og:description"\s+content=")[^"]*(")#$1$ENV{DESC}$2#s;
    s#(<meta\s+property="og:image"\s+content=")[^"]*(")#$1$ENV{IMAGE}$2#s;
    s#(<meta\s+property="og:image:secure_url"\s+content=")[^"]*(")#$1$ENV{IMAGE}$2#s;
    s#(<meta\s+property="og:image:type"\s+content=")[^"]*(")#$1$ENV{IMAGE_TYPE}$2#s;
    s#(<meta\s+name="twitter:title"\s+content=")[^"]*(")#$1$ENV{TITLE}$2#s;
    s#(<meta\s+name="twitter:description"\s+content=")[^"]*(")#$1$ENV{DESC}$2#s;
    s#(<meta\s+name="twitter:image"\s+content=")[^"]*(")#$1$ENV{IMAGE}$2#s;
  ' "$output_path"
}

echo "Writing route-specific HTML shells..."
write_route_shell \
  "dist/showcases/index.html" \
  "Project Showcases | Corey Crooks" \
  "Project showcases from Corey Crooks covering public products, mobile apps, shipped tools, privacy-first architecture, and commercial software delivery." \
  "https://coreycrooks.com/showcases" \
  "https://coreycrooks.com/showcases/spire-vault/og.png" \
  "website"

write_route_shell \
  "dist/showcases/spire-vault/index.html" \
  "Spire Vault Case Study | Corey Crooks" \
  "Case study for Spire Vault, an open-source Slay the Spire 2 companion app built by Corey Crooks with Steam OpenID, Cloudflare Workers, local-first run tracking, and live co-op discovery." \
  "https://coreycrooks.com/showcases/spire-vault" \
  "https://coreycrooks.com/showcases/spire-vault/og.png" \
  "article"

write_route_shell \
  "dist/showcases/stringhands/index.html" \
  "StringHands HygroMount Case Study | Corey Crooks" \
  "Case study for StringHands and HygroMount, a founder-led product launch by Corey Crooks covering customer research, brand, manufacturing, Amazon launch, and product iteration." \
  "https://coreycrooks.com/showcases/stringhands" \
  "https://coreycrooks.com/project-images/hygromount.jpg" \
  "article" \
  "image/jpeg"

echo "Uploading dist/ to ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH} ..."
SSHPASS="$DEPLOY_PASS" rsync -avz --human-readable \
  -e "sshpass -e ssh -p ${DEPLOY_PORT} -o StrictHostKeyChecking=accept-new" \
  dist/ "${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}"

# Clean orphaned hashed asset bundles (anything in assets/ that isn't in the new dist).
echo "Pruning orphaned asset bundles..."
LOCAL_ASSETS=$(cd dist/assets && ls)
REMOTE_ASSETS=$(SSHPASS="$DEPLOY_PASS" sshpass -e ssh -p "${DEPLOY_PORT}" -o StrictHostKeyChecking=accept-new \
  "${DEPLOY_USER}@${DEPLOY_HOST}" "ls ${DEPLOY_PATH}assets 2>/dev/null || true")
TO_DELETE=$(comm -23 <(echo "$REMOTE_ASSETS" | sort) <(echo "$LOCAL_ASSETS" | sort))
if [[ -n "$TO_DELETE" ]]; then
  echo "Removing stale files: $TO_DELETE"
  DEL_CMD=$(echo "$TO_DELETE" | awk -v p="${DEPLOY_PATH}assets/" '{print "rm -f " p $0}')
  SSHPASS="$DEPLOY_PASS" sshpass -e ssh -p "${DEPLOY_PORT}" -o StrictHostKeyChecking=accept-new \
    "${DEPLOY_USER}@${DEPLOY_HOST}" "$DEL_CMD"
else
  echo "No orphaned assets to prune."
fi

echo "Deploy complete. Site: https://coreycrooks.com/"
