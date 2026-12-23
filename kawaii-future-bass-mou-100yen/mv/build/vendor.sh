#!/bin/bash
cd "$(dirname "$0")"
names=$(cat ../site/js/*.js kit.html | grep -oE "\bT\.[A-Z][A-Za-z0-9_]*" | sort -u | sed "s/T\.//" | grep -v RoundedBoxGeometry | paste -sd,)
cat > .entry.js <<X
export { $names } from "three";
export { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
X
npx esbuild .entry.js --bundle --format=esm --minify --legal-comments=inline --outfile=../site/vendor/three.min.js 2>&1 | tail -3
rm .entry.js
