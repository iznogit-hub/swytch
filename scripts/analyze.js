const fs = require('fs');
const path = require('path');

function getFiles(dir, filter) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(file, filter));
    } else {
      if (file.endsWith(filter)) results.push(file);
    }
  });
  return results;
}

const uiFiles = getFiles('./src/app', 'page.tsx');
const apiFiles = getFiles('./src/app/api', 'route.ts');

const apiPaths = apiFiles.map(f => f.replace('src\\app\\api\\', '').replace('\\route.ts', '').replace(/\\/g, '/'));

console.log("=== APIS NOT CALLED BY UI ===");
apiPaths.forEach(api => {
  let isCalled = false;
  // Cron jobs and webhooks usually aren't called by UI
  if (api.includes('cron') || api.includes('webhook') || api.includes('ingest')) return;
  
  uiFiles.forEach(ui => {
    const content = fs.readFileSync(ui, 'utf-8');
    if (content.includes(api)) isCalled = true;
  });
  if (!isCalled) console.log(api);
});

console.log("\n=== UIS WITHOUT FETCH/AXIOS (Likely Stubs) ===");
uiFiles.forEach(ui => {
  const content = fs.readFileSync(ui, 'utf-8');
  // If it doesn't fetch data, it's likely a static stub UI
  if (!content.includes('fetch(') && !content.includes('axios') && !content.includes('prisma')) {
    console.log(ui.replace('src\\app\\', ''));
  }
});
