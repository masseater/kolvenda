const fs = require('fs');
const [, , site, tally] = process.argv;
const starts = fs.readFileSync(`${site}/index.json`, 'utf8');
const size = fs.readdirSync(`${site}/v`).reduce((n, f) => n + fs.statSync(`${site}/v/${f}`).size, 0);
const page = fs.readFileSync(`${__dirname}/player.html`, 'utf8');
fs.writeFileSync(`${site}/index.html`, page.replace('STARTS = []', `STARTS = ${starts}`).replace('DEBRIS = []', `DEBRIS = ${fs.readFileSync(tally, 'utf8')}`).replace('SIZE', Math.round(size / 1e7) * 10));
