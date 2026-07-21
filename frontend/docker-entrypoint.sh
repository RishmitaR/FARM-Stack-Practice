#!/bin/sh
# Ensure Vite can write config temp files (anonymous volume may leave .vite-temp mode 555)
rm -rf /home/node/app/node_modules/.vite-temp
mkdir -p /home/node/app/node_modules/.vite-temp
chmod u+rwx /home/node/app/node_modules/.vite-temp
exec npm run dev
