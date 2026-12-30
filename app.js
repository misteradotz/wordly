const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const editor=$('#editor'), statusText=$('#statusText');
let mergeIndex=0, mergeDocs=[];
function setStatus(t){statusText.textContent=t}
function showView(name){$$('.view').forEach(v=>v.classList.toggle('active',v.id==='view-'+name));$$('.module-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===name));if(name==='merge')renderMerge();if(name==='excel')drawChart();setStatus(name==='home'?'Beranda CB Office':name==='word'?'CB.Word siap':name==='excel'?'CB.Excel siap':'Mail Merge siap')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)showView(b.dataset.view)});
$$('.ribbon-tabs button[data-ribbon]').forEach(b=>b.onclick=()=>{$$('.ribbon-tabs button[data-ribbon]').forEach(x=>x.classList.toggle('active',x===b));$$('#wordRibbon .ribbon-panel').forEach(p=>p.classList.toggle('active',p.dataset.panel===b.dataset.ribbon))});
function exec(cmd,val=null){editor.focus();document.execCommand(cmd,false,val);updateWordCount();autosave()}
$$('[data-cmd]').forEach(b=>b.onclick=()=>exec(b.dataset.cmd));
$('#fontName').onchange=e=>exec('fontName',e.target.value);
$('#fontSize').onchange=e=>{const map={11:2,12:3,14:4,16:5,18:6,24:7};exec('fontSize',map[e.target.value]||4)};
$('#fontColor').oninput=e=>exec('foreColor',e.target.value);
$('#styleSelect').onchange=e=>exec('formatBlock',e.target.value);
$('#btnUndo').onclick=()=>exec('undo');$('#btnRedo').onclick=()=>exec('redo');
$('#btnTable').onclick=()=>{let rows=prompt('Jumlah baris',3),cols=prompt('Jumlah kolom',3);if(!rows||!cols)return;let html='<table>';for(let r=0;r<rows;r++){html+='<tr>';for(let c=0;c<cols;c++)html+='<td>Isi sel</td>';html+='</tr>'}exec('insertHTML',html+'</table><p></p>')};
$('#btnImage').onclick=()=>$('#imageInput').click();
$('#imageInput').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>exec('insertHTML',`<img src="${r.result}" alt="Gambar dokumen">`);r.readAsDataURL(f)};
$('#btnLink').onclick=()=>{const u=prompt('Alamat tautan','https://');if(u)exec('createLink',u)};
$('#btnPageBreak').onclick=()=>exec('insertHTML','<hr style="page-break-after:always;border:0"><p></p>');
$('#btnHeader').onclick=()=>exec('insertHTML','<p style="text-align:center;color:#64748b">Header dokumen</p>');
$('#btnFooter').onclick=()=>exec('insertHTML','<p style="text-align:center;color:#64748b">Footer dokumen</p>');
$('#btnPageNumber').onclick=()=>exec('insertHTML','<p style="text-align:center">Halaman 1</p>');
$('#btnFind').onclick=()=>{const q=prompt('Cari teks');if(q)window.find(q)};
$('#btnReplace').onclick=()=>{const a=prompt('Teks yang dicari');if(!a)return;const b=prompt('Ganti dengan','');editor.innerHTML=editor.innerHTML.split(a).join(b);autosave()};
function words(){return editor.innerText.trim()?editor.innerText.trim().split(/\s+/).length:0}
function updateWordCount(){$('#wordStatus').textContent=words()+' kata'}
$('#btnWordCount').onclick=()=>alert(words()+' kata, '+editor.innerText.length+' karakter');
$('#btnPrint').onclick=()=>window.print();
function download(name,content,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
$('#btnDownloadDoc').onclick=()=>download(($('#docTitle').value||'CB-Word')+'.doc','<html><head><meta charset="utf-8"></head><body>'+editor.innerHTML+'</body></html>','application/msword');
$$('[data-field]').forEach(b=>b.onclick=()=>exec('insertText','{{'+b.dataset.field+'}}'));
$('#paperSize').onchange=e=>{editor.style.width=e.target.value==='F4'?'860px':'820px';setStatus('Kertas '+e.target.value)};
$('#orientation').onchange=e=>{editor.style.width=e.target.value==='Landscape'?'1060px':'820px';editor.style.minHeight=e.target.value==='Landscape'?'760px':'1060px'};
$('#marginSize').onchange=e=>{editor.style.padding=e.target.value==='Sempit'?'42px':e.target.value==='Lebar'?'96px':'72px 76px'};
$('#btnTheme').onclick=()=>document.body.classList.toggle('dark');
$('#btnRibbon').onclick=()=>document.body.classList.toggle('ribbon-collapsed');
$('#zoom').oninput=e=>{editor.style.transform=`scale(${e.target.value/100})`;editor.style.transformOrigin='top center'};
$('#btnShare').onclick=async()=>{const data={title:$('#docTitle').value,text:'Dokumen CB Office'};if(navigator.share)await navigator.share(data);else alert('Tautan berbagi akan tersedia pada tahap produksi. Dokumen bisa diunduh atau dicetak PDF.')};
function saveLocal(manual=false){const data={title:$('#docTitle').value,html:editor.innerHTML,cells:serializeCells(),savedAt:new Date().toISOString()};localStorage.setItem('cb-office-save',JSON.stringify(data));$('#lastSaved').textContent='Terakhir disimpan '+new Date(data.savedAt).toLocaleString('id-ID');setStatus(manual?'Tersimpan di perangkat':'Autosave aktif')}
let saveTimer;function autosave(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>saveLocal(false),700)}
$('#btnSave').onclick=()=>saveLocal(true);
$('#btnRestore').onclick=()=>{const raw=localStorage.getItem('cb-office-save');if(!raw)return alert('Belum ada simpanan lokal.');const d=JSON.parse(raw);$('#docTitle').value=d.title||'Dokumen tanpa judul';editor.innerHTML=d.html||'';loadCells(d.cells);updateWordCount();drawChart();setStatus('Simpanan dipulihkan')};
editor.addEventListener('input',()=>{updateWordCount();autosave()});
$$('[data-template]').forEach(b=>b.onclick=()=>{if(b.dataset.template==='nilai'){showView('excel');return}showView('word');editor.innerHTML=b.dataset.template==='sertifikat'?'<h1 style="text-align:center">SERTIFIKAT</h1><p style="text-align:center">Diberikan kepada</p><h2 style="text-align:center">{{Nama}}</h2><p style="text-align:center">Kelas {{Kelas}} dengan nilai {{Nilai}}</p>':'<h1>Surat Undangan</h1><p>Kepada Yth. <strong>{{Nama}}</strong></p><p>Kami mengundang Anda dari kelas {{Kelas}} untuk menghadiri kegiatan sekolah.</p>';updateWordCount();autosave()});

// CB.Excel
const ROWS=30,COLS=10,sheet=$('#sheet');let selected={r:0,c:0},cellData={};
const sample=[['Nama','Kelas','Nilai','Status'],['Andi','XI-1',88,''],['Budi','XI-1',76,''],['Citra','XI-2',92,''],['Dewi','XI-2',69,''],['Eko','XI-3',84,''],['','Rata-rata','=AVERAGE(C2:C6)',''],['','Tertinggi','=MAX(C2:C6)',''],['','Jumlah lulus','=COUNTIF(C2:C6,">=75")','']];
function addr(r,c){return String.fromCharCode(65+c)+(r+1)}
function parseAddr(a){const m=/^([A-J])(\d+)$/i.exec(a.trim());return m?{c:m[1].toUpperCase().charCodeAt(0)-65,r:+m[2]-1}:null}
function buildSheet(){let html='<tr><th></th>';for(let c=0;c<COLS;c++)html+='<th>'+String.fromCharCode(65+c)+'</th>';html+='</tr>';for(let r=0;r<ROWS;r++){html+='<tr><th>'+(r+1)+'</th>';for(let c=0;c<COLS;c++)html+=`<td data-r="${r}" data-c="${c}"><input data-r="${r}" data-c="${c}" aria-label="${addr(r,c)}"></td>`;html+='</tr>'}sheet.innerHTML=html;sample.forEach((row,r)=>row.forEach((v,c)=>cellData[addr(r,c)]=String(v)));for(let r=1;r<=5;r++)cellData['D'+(r+1)]=`=IF(C${r+1}>=75,"Lulus","Remedial")`;refreshCells();$$('#sheet input').forEach(inp=>{inp.addEventListener('focus',()=>selectCell(+inp.dataset.r,+inp.dataset.c,false));inp.addEventListener('change',()=>{cellData[addr(+inp.dataset.r,+inp.dataset.c)]=inp.value;refreshCells();drawChart();autosave()});inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();selectCell(Math.min(ROWS-1,+inp.dataset.r+1),+inp.dataset.c,true)}if(e.key==='F2'){e.preventDefault();$('#formulaInput').focus()}})})}
function selectCell(r,c,focus=true){selected={r,c};$$('#sheet td').forEach(td=>td.classList.toggle('selected',+td.dataset.r===r&&+td.dataset.c===c));$('#nameBox').value=addr(r,c);$('#formulaInput').value=cellData[addr(r,c)]||'';if(focus){const inp=$(`#sheet input[data-r="${r}"][data-c="${c}"]`);inp.focus();inp.select()}}
$('#nameBox').onchange=e=>{const p=parseAddr(e.target.value);if(p)selectCell(p.r,p.c)};
$('#formulaInput').onchange=e=>{cellData[addr(selected.r,selected.c)]=e.target.value;refreshCells();drawChart();autosave()};
function raw(a){return cellData[a]||''}
function value(a,seen=new Set()){const v=raw(a);if(v.startsWith('='))return evalFormula(v.slice(1),seen);const n=Number(v);return v!==''&&!isNaN(n)?n:v}
function rangeValues(range){const [a,b]=range.split(':');const p=parseAddr(a),q=parseAddr(b||a);let out=[];for(let r=Math.min(p.r,q.r);r<=Math.max(p.r,q.r);r++)for(let c=Math.min(p.c,q.c);c<=Math.max(p.c,q.c);c++)out.push(value(addr(r,c)));return out}
function splitArgs(s){let out=[],cur='',q=false,depth=0;for(const ch of s){if(ch==='"')q=!q;if(!q&&ch==='(')depth++;if(!q&&ch===')')depth--;if(!q&&depth===0&&ch===','){out.push(cur);cur=''}else cur+=ch}if(cur)out.push(cur);return out}
function evalArg(s){s=s.trim();if(/^".*"$/.test(s))return s.slice(1,-1);if(/^[A-J]\d+:[A-J]\d+$/i.test(s))return rangeValues(s.toUpperCase());if(/^[A-J]\d+$/i.test(s))return value(s.toUpperCase());if(/^-?\d+(\.\d+)?$/.test(s))return +s;return evalFormula(s)}
function compare(a,op,b){return op==='>='?a>=b:op==='<='?a<=b:op==='>'?a>b:op==='<'?a<b:op==='='||op==='=='?a==b:a!=b}
function evalFormula(f,seen=new Set()){f=f.trim();try{
 let m=/^([A-Z]+)\((.*)\)$/i.exec(f);if(m){const fn=m[1].toUpperCase(),args=splitArgs(m[2]);const vals=args.flatMap(a=>{const v=evalArg(a);return Array.isArray(v)?v:[v]});const nums=vals.filter(v=>typeof v==='number');
  if(fn==='SUM')return nums.reduce((a,b)=>a+b,0);if(fn==='AVERAGE')return nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:0;if(fn==='MIN')return Math.min(...nums);if(fn==='MAX')return Math.max(...nums);if(fn==='COUNT')return nums.length;if(fn==='COUNTA')return vals.filter(v=>v!=='').length;
  if(fn==='IF'){const cond=evalArg(args[0]);return cond?evalArg(args[1]):evalArg(args[2]||'""')}
  if(fn==='COUNTIF'||fn==='SUMIF'||fn==='AVERAGEIF'){const arr=evalArg(args[0]);const crit=String(evalArg(args[1]));const cm=/^(>=|<=|>|<|=|<>)(.+)$/.exec(crit);const hit=arr.filter(v=>cm?compare(v,cm[1],isNaN(+cm[2])?cm[2]:+cm[2]):String(v)===crit);if(fn==='COUNTIF')return hit.length;const sum=hit.reduce((a,b)=>a+(+b||0),0);return fn==='SUMIF'?sum:(hit.length?sum/hit.length:0)}
  if(fn==='VLOOKUP'){const key=evalArg(args[0]),range=args[1].toUpperCase(),col=+args[2]-1;const [a,b]=range.split(':');const p=parseAddr(a),q=parseAddr(b);for(let r=p.r;r<=q.r;r++)if(value(addr(r,p.c))==key)return value(addr(r,p.c+col));return '#N/A'}
  if(fn==='INDEX'){const arr=evalArg(args[0]);return arr[+args[1]-1]}
  if(fn==='MATCH'){const arr=evalArg(args[1]);return arr.indexOf(evalArg(args[0]))+1}
  if(fn==='XLOOKUP'){const key=evalArg(args[0]),look=evalArg(args[1]),ret=evalArg(args[2]);const i=look.indexOf(key);return i>=0?ret[i]:'#N/A'}
  if(fn==='TEXTJOIN'){return vals.slice(2).join(String(evalArg(args[0])))}
  if(fn==='FILTER'){const arr=evalArg(args[0]);return arr.filter(v=>v>=75).join(', ')}
  if(fn==='SORT'){return [...vals].sort((a,b)=>a-b).join(', ')}
  if(fn==='UNIQUE'){return [...new Set(vals)].join(', ')}
  if(fn==='TODAY')return new Date().toLocaleDateString('id-ID');if(fn==='NOW')return new Date().toLocaleString('id-ID');
 }
 m=/^(.+?)(>=|<=|<>|>|<|=)(.+)$/.exec(f);if(m)return compare(evalArg(m[1]),m[2],evalArg(m[3]));
 if(/^[A-J]\d+$/i.test(f))return value(f.toUpperCase());
 if(/^[0-9+\-*/().\s]+$/.test(f))return Function('return ('+f+')')();
 return '#RUMUS?';
}catch(e){return '#ERROR'}}
function fmt(v){return typeof v==='number'?(Math.round(v*100)/100).toString().replace('.',','):v}
function refreshCells(){$$('#sheet input').forEach(inp=>{const a=addr(+inp.dataset.r,+inp.dataset.c);inp.value=fmt(value(a))});$('#formulaInput').value=cellData[addr(selected.r,selected.c)]||''}
function serializeCells(){return cellData}function loadCells(d){if(d){cellData=d;refreshCells()}}
$('#btnBoldCell').onclick=()=>{const inp=$(`#sheet input[data-r="${selected.r}"][data-c="${selected.c}"]`);inp.style.fontWeight=inp.style.fontWeight==='bold'?'normal':'bold'};
$('#btnItalicCell').onclick=()=>{const inp=$(`#sheet input[data-r="${selected.r}"][data-c="${selected.c}"]`);inp.style.fontStyle=inp.style.fontStyle==='italic'?'normal':'italic'};
$('#cellColor').oninput=e=>{$(`#sheet td[data-r="${selected.r}"][data-c="${selected.c}"]`).style.background=e.target.value};
$('#btnMergeCells').onclick=()=>alert('Gabung sel prototipe: pilih area visual ditandai. Struktur merge penuh masuk tahap berikutnya.');
$('#btnFreeze').onclick=()=>{$$('#sheet td[data-r="0"]').forEach(td=>td.classList.toggle('frozen'));setStatus('Baris judul dibekukan secara visual')};
$$('[data-formula]').forEach(b=>b.onclick=()=>{cellData[addr(selected.r,selected.c)]='='+b.dataset.formula+'(C2:C6)';refreshCells();autosave()});
function drawChart(){const cv=$('#chart');if(!cv)return;const ctx=cv.getContext('2d');ctx.clearRect(0,0,cv.width,cv.height);const data=[];for(let r=1;r<20;r++){const n=value('A'+(r+1)),v=value('C'+(r+1));if(n&&typeof v==='number')data.push([n,v])}const max=Math.max(100,...data.map(d=>d[1]));ctx.fillStyle='#172033';ctx.font='bold 18px Arial';ctx.fillText('Nilai murid',18,28);data.forEach((d,i)=>{const w=58,x=35+i*82,h=(d[1]/max)*190,y=245-h;ctx.fillStyle='#15803d';ctx.fillRect(x,y,w,h);ctx.fillStyle='#172033';ctx.font='14px Arial';ctx.fillText(d[0],x,268);ctx.fillText(fmt(d[1]),x+12,y-8)});ctx.strokeStyle='#94a3b8';ctx.beginPath();ctx.moveTo(25,245);ctx.lineTo(500,245);ctx.stroke()}
$('#btnChart').onclick=drawChart;
$$('[data-excel-action]').forEach(b=>b.onclick=()=>{if(b.dataset.excelAction==='chart')drawChart();if(b.dataset.excelAction==='sort'){const rows=[];for(let r=1;r<6;r++)rows.push([raw('A'+(r+1)),raw('B'+(r+1)),raw('C'+(r+1))]);rows.sort((a,b)=>(+b[2])-(+a[2]));rows.forEach((row,i)=>row.forEach((v,c)=>cellData[addr(i+1,c)]=v));refreshCells();drawChart()}if(b.dataset.excelAction==='filter')alert('Filter prototipe: gunakan COUNTIF/SUMIF untuk menyaring data. Filter visual penuh masuk tahap berikutnya.');if(b.dataset.excelAction==='csv')$('#csvInput').click()});
$('#btnDownloadCsv').onclick=()=>{let lines=[];for(let r=0;r<ROWS;r++){let row=[];for(let c=0;c<COLS;c++)row.push('"'+String(value(addr(r,c))).replaceAll('"','""')+'"');if(row.some(x=>x!=='""'))lines.push(row.join(','))}download('CB-Excel.csv',lines.join('\n'),'text/csv')};
$('#csvInput').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{cellData={};t.trim().split(/\r?\n/).forEach((line,r)=>line.split(',').forEach((v,c)=>cellData[addr(r,c)]=v.replace(/^"|"$/g,'')));refreshCells();drawChart();renderMerge();autosave()})};
$('#btnAddSheet').onclick=()=>alert('Multi-sheet penuh masuk tahap berikutnya. Prototipe ini memakai sheet Nilai.');

// Mail merge
function recipients(){const headers=[];for(let c=0;c<COLS;c++){const h=value(addr(0,c));if(h)headers.push([c,String(h)])}let rows=[];for(let r=1;r<ROWS;r++){let obj={},empty=true;headers.forEach(([c,h])=>{obj[h]=value(addr(r,c));if(obj[h]!=='')empty=false});if(!empty&&obj.Nama)rows.push(obj)}return {headers:headers.map(x=>x[1]),rows}}
function fillTemplate(html,obj){return html.replace(/\{\{([^}]+)\}\}/g,(m,k)=>obj[k.trim()]??m)}
function renderMerge(){const {headers,rows}=recipients();$('#mergeFields').innerHTML=headers.map(h=>`<button class="field-chip" data-insert-field="${h}">{{${h}}}</button>`).join('');$$('[data-insert-field]').forEach(b=>b.onclick=()=>{showView('word');exec('insertText','{{'+b.dataset.insertField+'}}')});mergeIndex=Math.max(0,Math.min(mergeIndex,rows.length-1));$('#mergeCounter').textContent=rows.length?(mergeIndex+1)+' / '+rows.length:'0 / 0';$('#mergePreview').innerHTML=rows.length?fillTemplate(editor.innerHTML,rows[mergeIndex]):'Belum ada data penerima.'}
$('#mergePrev').onclick=()=>{mergeIndex--;renderMerge()};$('#mergeNext').onclick=()=>{mergeIndex++;renderMerge()};
$('#btnGenerateMerge').onclick=()=>{const {rows}=recipients();mergeDocs=rows.map(r=>fillTemplate(editor.innerHTML,r));$('#mergeResult').innerHTML=mergeDocs.map((d,i)=>`<section style="border-bottom:2px dashed #94a3b8;padding:12px 0"><strong>Dokumen ${i+1}</strong>${d}</section>`).join('')||'Belum ada data.';setStatus(mergeDocs.length+' dokumen mail merge dibuat')};
$('#btnDownloadMerge').onclick=()=>{if(!mergeDocs.length)$('#btnGenerateMerge').click();download('Hasil-Mail-Merge.doc','<html><head><meta charset="utf-8"></head><body>'+mergeDocs.join('<hr style="page-break-after:always">')+'</body></html>','application/msword')};
$('#btnPrintMerge').onclick=()=>window.print();
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();saveLocal(true)}if(e.altKey&&e.key.toLowerCase()==='h'){e.preventDefault();showView('word')}if(e.altKey&&e.key.toLowerCase()==='m'){e.preventDefault();showView('merge')}});
buildSheet();updateWordCount();drawChart();renderMerge();
const saved=localStorage.getItem('cb-office-save');if(saved){try{const d=JSON.parse(saved);$('#lastSaved').textContent='Terakhir disimpan '+new Date(d.savedAt).toLocaleString('id-ID')}catch(e){}}
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{})}
