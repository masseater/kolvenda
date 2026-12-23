cd "$(dirname "${BASH_SOURCE[0]}")"
r(){ node lab.cjs film.js "$1.jpg" "${3:-640}" "${4:-360}" "${5:-3}" "$2"; }
