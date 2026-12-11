#!/usr/bin/env bash
set -euo pipefail

project_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)

if [[ $# -eq 0 ]]; then
    env_file="$project_dir/.env"
    if [[ ! -r $env_file ]]; then
        printf 'Cannot read deployment configuration: %s\n' "$env_file" >&2
        exit 2
    fi
    source "$env_file"
    : "${DEPLOY_HOST:?Set DEPLOY_HOST in .env}"
    : "${DEPLOY_USER:?Set DEPLOY_USER in .env}"
    : "${DEPLOY_REMOTE_ROOT:?Set DEPLOY_REMOTE_ROOT in .env}"
    remote="$DEPLOY_USER@$DEPLOY_HOST"
    remote_root=$DEPLOY_REMOTE_ROOT
elif [[ $# -eq 2 ]]; then
    remote=$1
    remote_root=$2
else
    printf 'Usage: %s [user@host /absolute/remote/web-root]\n' "$0" >&2
    exit 2
fi

if [[ $remote_root != /* ]]; then
    printf 'The remote web root must be an absolute path.\n' >&2
    exit 2
fi
remote_root=${remote_root%/}

deploy_directory() {
    local source="$project_dir/$1"
    local target="$remote_root$2"
    local quoted_target="'${target//\'/\'\\\'\'}'"

    ssh -- "$remote" "mkdir -p -- $quoted_target"
    scp -r -- "$source/." "$remote:$target/"
}

deploy_directory demo /libs/absol-acomp/demo
deploy_directory php/filesystem /filesystem
deploy_directory dist /libs/absol-acomp/dist
deploy_directory php/temp /temp
