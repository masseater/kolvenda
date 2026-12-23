cd /home/claude/mv && npx esbuild src/$1.js --bundle --format=esm --minify --outfile=site/$1.js --log-level=warning --alias:three=/home/claude/mv/ref/package/build/three.module.js --loader:.json=json
