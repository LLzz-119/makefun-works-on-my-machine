#!/bin/sh
set -e
cd "$(dirname "$0")"
rm -rf /tmp/works-on-my-machine-out
MAKEFUN_OUTPUT_DIR=/tmp/works-on-my-machine-out node main.ts
cat /tmp/works-on-my-machine-out/entry.txt
