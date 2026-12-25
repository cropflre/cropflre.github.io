'use strict';
// Render the canonical path copies from the shared product data/templates.
// Keep generated HTML committed so search crawlers and no-JS users see unique content.
const fs=require('node:fs');
const path=require('node:path');
const pages=require('../assets/js/product-pages-v1.js');
const root=path.resolve(__dirname,'..');
const check=process.argv.includes('--check');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function documentFor(id){
 const p=pages.data[id], title=esc(pages.title(id)),desc=esc(pages.description(id));
 const canonical='https://nowen.cn/'+id+'/';
 return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
<meta name="theme-color" content="#fafaf7" />
<title>${title}</title>
<meta name="description" content="${desc}" />
<link rel="canonical" href="${canonical}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="https://nowen.cn/${p.shotRoot}${p.hero}" />
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
<link rel="stylesheet" href="../assets/css/help-v2.css" />
<link rel="stylesheet" href="../assets/css/note-site-v1.css" />
<link rel="stylesheet" href="../assets/css/nowen-ui-v2.css" />
<link rel="stylesheet" href="../assets/css/product-pages-v1.css" />
<link rel="stylesheet" href="../assets/css/site-icp.css" />
<link rel="stylesheet" href="../assets/css/site-language.css" />
<script>
(() => {
 let saved; try {saved=localStorage.getItem('nowen-help-theme');}catch{}
 const dark=saved ? saved==='dark' : matchMedia('(prefers-color-scheme: dark)').matches;
 document.documentElement.dataset.theme=dark?'dark':'light';
})();
</script>
<script defer src="../assets/js/site-language-en.js"></script>
<script defer src="../assets/js/site-language-zh-tw.js"></script>
<script defer src="../assets/js/site-language-ja.js"></script>
<script defer src="../assets/js/site-language-ko.js"></script>
<script defer src="../assets/js/site-language-common.js"></script>
<script defer src="../assets/js/site-language.js"></script>
<script defer src="../assets/js/product-pages-v1.js"></script>
<script defer src="../assets/js/site-visits-config.js"></script>
<script defer src="../assets/js/site-visits.js"></script>
</head><body data-product-landing="${id}" data-view="note-site"><main id="productMain">
${pages.render(id,'overview',{standalone:true,locale:'zh-CN'})}
</main>
<div class="site-icp-footer" aria-label="网站备案信息">
  <div class="site-visit-stats" hidden role="group" aria-label="网站访问统计">
    <span class="site-visit-stat">累计浏览 <strong id="nowen_site_pv">—</strong> 次</span>
    <span class="site-visit-divider" aria-hidden="true"></span>
    <span class="site-visit-stat">独立访客 <strong id="nowen_site_uv">—</strong> 人</span>
  </div>
  <div class="site-icp-meta">
    <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">粤ICP备2026067978号-1</a>
    <span class="site-icp-provider">· <a href="/site-analytics/">统计说明与隐私</a></span>
  </div>
</div>
</body></html>\n`;
}
for(const id of Object.keys(pages.data)){
 const file=path.join(root,id,'index.html'),html=documentFor(id);
 if(check){if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==html)throw new Error('Stale generated HTML: '+file);}
 else{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);}
}
