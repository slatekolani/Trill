#!/usr/bin/env bash
# Updates the live site from GitHub. Run on the server, from the private clone:
#   bash ~/trill-repo/deploy.sh --check   preview only, copies nothing
#   bash ~/trill-repo/deploy.sh           pull, back up replaced files, deploy
#
# The server has no Node, so run "npm run build" locally and commit public/build.
# Never deletes files, runs migrations or seeders, or touches the paths below.
set -euo pipefail

main() {
    local repo site backup
    repo="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    site="${SITE:-$HOME/public_html}"
    backup="${BACKUPS:-$HOME/trill-backups}/$(date +%Y%m%d-%H%M%S)"

    # Server-owned files: settings, uploads, and files edited on the server.
    local keep=(
        --exclude=.git --exclude=.DS_Store --exclude='.env*' --exclude=.htaccess
        --exclude=/deploy.sh --exclude=/index.php --exclude=/public/index.php
        --exclude=/storage --exclude=/vendor --exclude=/node_modules
        --exclude=/public/uploads --exclude=/public/storage
        --exclude=/public/hot --exclude=/public/build.zip
        --exclude=/resources/views/app.blade.php
    )

    [ -f "$site/artisan" ] && [ -f "$site/.env" ] || { echo "No Laravel site found in $site"; exit 1; }

    git -C "$repo" pull --ff-only
    [ -f "$repo/public/build/manifest.json" ] || { echo "public/build is missing from the repo"; exit 1; }

    echo "Files that differ from the live site:"
    rsync -rcni "${keep[@]}" "$repo/" "$site/"

    if ! cmp -s "$repo/composer.lock" "$site/composer.lock"; then
        echo "STOPPED: PHP packages changed, so vendor/ must be updated first. Nothing was copied."
        exit 1
    fi

    if [ "${1:-}" = "--check" ]; then
        echo "Preview only. Nothing was copied."
        exit 0
    fi

    # The manifest goes last, so pages never point at assets that aren't there yet.
    rsync -rc --backup --backup-dir="$backup" "${keep[@]}" --exclude=/public/build/manifest.json "$repo/" "$site/"
    rsync -rc --backup --backup-dir="$backup" "${keep[@]}" "$repo/" "$site/"

    cd "$site"
    php artisan optimize:clear || echo "WARNING: could not clear caches. Run: php artisan optimize:clear"
    if php artisan migrate:status 2>/dev/null | grep -i pending; then
        echo "WARNING: database updates are pending. Back up the database before running them."
    fi
    echo "Deployed $(git -C "$repo" log -1 --format='%h %s')"
    if [ -d "$backup" ]; then echo "Replaced files were saved in $backup"; fi
}

main "$@"; exit
