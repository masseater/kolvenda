# usage: bars.sh out cols w h bar...
cd /home/claude/mv && o=$1 c=$2 w=$3 h=$4; shift 4
node -e 'console.log(JSON.stringify(process.argv.slice(1).flatMap(s=>{const m=s.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);if(!m)return[+s];const r=[];for(let x=+m[1];x<+m[2]-1e-9;x+=+m[3])r.push(+x.toFixed(3));return r}).map(b=>({b,n:String(b)}))))' "$@" > tmp/bars.json
bash build/bundle.sh test3 && node build/shots.cjs test3.html $o $w $h $c tmp/bars.json
