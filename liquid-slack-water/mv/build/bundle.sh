cd "$(dirname "$0")/.." && x/esb/package/bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --charset=utf8 --outfile=site/app.js && ls -la site
