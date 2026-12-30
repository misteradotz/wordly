const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];const editor=$('#editor');let recipients=[],mergePos=0,formatCopy=null;
function exec(cmd,val=null){editor.focus();document.execCommand(cmd,false,val);afterEdit()}
function afterEdit(){updateStatus();buildNav();autosave()}
function words(){return editor.innerText.trim()?editor.innerText.trim().split(/\s+/).length:0}
function updateStatus(){$('#wordStatus').textContent=words()+' kata';$('#pageStatus').textContent='Halaman 1 dari '+Math.max(1,Math.ceil(editor.scrollHeight/1123))}
let timer;function autosave(){ $('#saveState').textContent='Menyimpan…';clearTimeout(timer);timer=setTimeout(()=>{localStorage.setItem('cb-word-doc',JSON.stringify({title:$('#docTitle').value,html:editor.innerHTML,at:Date.now()}));$('#saveState').textContent='Tersimpan lokal '+new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})},500)}
function saveNow(){localStorage.setItem('cb-word-doc',JSON.stringify({title:$('#docTitle').value,html:editor.innerHTML,at:Date.now()}));$('#saveState').textContent='Tersimpan lokal'}
function download(name,content,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),600)}
function docHtml(){return '<html><head><meta charset="utf-8"><title>'+$('#docTitle').value+'</title></head><body>'+editor.innerHTML+'</body></html>'}
$$('#tabs button[data-tab]').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='file'){$('#backstage').hidden=false;return}$('#backstage').hidden=true;$$('#tabs button').forEach(x=>x.classList.toggle('active',x===b));$$('.panel').forEach(p=>p.classList.toggle('active',p.dataset.panel===b.dataset.tab))});
$('#collapseRibbon').onclick=()=>document.body.classList.toggle('ribbon-collapsed');
$$('[data-cmd]').forEach(b=>b.onclick=()=>exec(b.dataset.cmd));
$('#qSave').onclick=saveNow;$('#qUndo').onclick=()=>exec('undo');$('#qRedo').onclick=()=>exec('redo');$('#qPrint').onclick=()=>window.print();
$('#pasteBtn').onclick=async()=>{try{exec('insertText',await navigator.clipboard.readText())}catch(e){alert('Tempel dengan Ctrl+V agar browser mengizinkan clipboard.')}};
$('#cutBtn').onclick=()=>exec('cut');$('#copyBtn').onclick=()=>exec('copy');
$('#formatPainter').onclick=()=>{const sel=getSelection();formatCopy=sel.rangeCount?sel.getRangeAt(0).cloneContents():null;alert('Format disalin. Blok teks tujuan lalu klik Format Painter lagi untuk menerapkan tebal/miring dasar.');exec('bold')};
$('#fontName').onchange=e=>exec('fontName',e.target.value);
$('#fontSize').onchange=e=>{const map={9:1,10:2,11:3,12:4,14:5,16:5,18:6,24:7,36:7};exec('fontSize',map[e.target.value]||3);editor.style.fontSize=e.target.value+'pt'};
$('#growFont').onclick=()=>{let s=$('#fontSize');s.selectedIndex=Math.min(s.options.length-1,s.selectedIndex+1);s.onchange({target:s})};
$('#shrinkFont').onclick=()=>{let s=$('#fontSize');s.selectedIndex=Math.max(0,s.selectedIndex-1);s.onchange({target:s})};
$('#changeCase').onclick=()=>{const sel=getSelection(),t=sel.toString();if(t)exec('insertText',t===t.toUpperCase()?t.toLowerCase():t.toUpperCase())};
$('#clearFormat').onclick=()=>exec('removeFormat');
$('#subBtn').onclick=()=>exec('subscript');$('#superBtn').onclick=()=>exec('superscript');
$('#highlightColor').oninput=e=>exec('hiliteColor',e.target.value);$('#fontColor').oninput=e=>exec('foreColor',e.target.value);$('#shadingColor').oninput=e=>exec('backColor',e.target.value);
$('#lineSpacing').onchange=e=>{editor.style.lineHeight=e.target.value;autosave()};
$('#multiList').onclick=()=>exec('insertOrderedList');$('#sortBtn').onclick=()=>{const items=$$('#editor li');if(items.length){items.map(x=>x.textContent).sort().forEach((t,i)=>items[i].textContent=t);afterEdit()}};
$('#showMarks').onclick=()=>editor.classList.toggle('show-marks');$('#borderBtn').onclick=()=>exec('insertHTML','<p style="border:1px solid #94a3b8;padding:10px">Paragraf berbingkai</p>');
$$('.style-card').forEach(b=>b.onclick=()=>{$$('.style-card').forEach(x=>x.classList.toggle('active',x===b));exec('formatBlock',b.dataset.style);if(b.dataset.nospacing)editor.style.lineHeight='1';if(b.dataset.title)exec('justifyCenter')});
$('#findBtn').onclick=()=>{const q=prompt('Find');if(q)window.find(q)};
$('#replaceBtn').onclick=()=>{const a=prompt('Find what');if(!a)return;const b=prompt('Replace with','');editor.innerHTML=editor.innerHTML.split(a).join(b);afterEdit()};
$('#selectBtn').onclick=()=>{const r=document.createRange();r.selectNodeContents(editor);const s=getSelection();s.removeAllRanges();s.addRange(r)};
$('#coverBtn').onclick=()=>exec('insertHTML','<div style="text-align:center;padding:120px 0"><h1>'+$('#docTitle').value+'</h1><p>CB.Word</p></div><hr style="page-break-after:always;border:0">');
$('#blankPageBtn').onclick=()=>exec('insertHTML','<hr style="page-break-after:always;border:0"><p><br></p>');
$('#pageBreakBtn').onclick=()=>exec('insertHTML','<hr style="page-break-after:always;border:0"><p></p>');
$('#tableBtn').onclick=()=>{const r=+prompt('Baris',3),c=+prompt('Kolom',3);if(!r||!c)return;let h='<table>';for(let i=0;i<r;i++){h+='<tr>';for(let j=0;j<c;j++)h+='<td>Sel</td>';h+='</tr>'}exec('insertHTML',h+'</table><p></p>')};
$('#pictureBtn').onclick=()=>$('#pictureInput').click();$('#pictureInput').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>exec('insertHTML','<img src="'+r.result+'" alt="Gambar">');r.readAsDataURL(f)};
$('#shapeBtn').onclick=()=>exec('insertHTML','<div style="width:180px;height:90px;border:2px solid #2563eb;border-radius:12px;display:grid;place-items:center;margin:12px 0">Bentuk</div>');
$('#chartBtn').onclick=()=>exec('insertHTML','<div style="display:flex;align-items:end;gap:18px;height:180px;border-bottom:2px solid #94a3b8;padding:0 20px"><div style="width:52px;height:90px;background:#2563eb"></div><div style="width:52px;height:140px;background:#16a34a"></div><div style="width:52px;height:115px;background:#f59e0b"></div></div><p>Diagram</p>');
$('#linkBtn').onclick=()=>{const u=prompt('Alamat tautan','https://');if(u)exec('createLink',u)};
function addComment(){const t=prompt('Komentar');if(t)exec('insertHTML',' <mark title="'+t.replaceAll('"','&quot;')+'">[komentar]</mark> ')}
$('#commentBtn').onclick=addComment;$('#reviewCommentBtn').onclick=addComment;$('#miniComment').onclick=addComment;
$('#headerBtn').onclick=()=>exec('insertHTML','<p style="text-align:center;color:#64748b">Header</p>');$('#footerBtn').onclick=()=>exec('insertHTML','<p style="text-align:center;color:#64748b">Footer</p>');$('#pageNumBtn').onclick=()=>exec('insertHTML','<p style="text-align:center">1</p>');
$('#textBoxBtn').onclick=()=>exec('insertHTML','<div style="border:1px solid #94a3b8;padding:14px;margin:12px 0">Kotak teks</div>');$('#dateBtn').onclick=()=>exec('insertText',new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}));$('#symbolBtn').onclick=()=>exec('insertText',prompt('Simbol','Ω')||'');
$$('[data-theme]').forEach(b=>b.onclick=()=>{document.documentElement.style.setProperty('--blue',b.dataset.theme==='green'?'#15803d':b.dataset.theme==='warm'?'#c2410c':'#2563eb')});
$('#watermarkBtn').onclick=()=>{editor.style.backgroundImage='repeating-linear-gradient(45deg,transparent,transparent 180px,rgba(37,99,235,.035) 180px,rgba(37,99,235,.035) 360px)';alert('Watermark halus diterapkan.')};
$('#pageColor').oninput=e=>editor.style.backgroundColor=e.target.value;$('#pageBorderBtn').onclick=()=>editor.style.border=editor.style.border?'':'3px double #2563eb';
$('#marginSel').onchange=e=>editor.style.padding=e.target.value==='Sempit'?'42px':e.target.value==='Lebar'?'96px':'72px 76px';
$('#orientSel').onchange=e=>{editor.style.width=e.target.value==='Landscape'?'1123px':'min(794px,94vw)';editor.style.minHeight=e.target.value==='Landscape'?'794px':'1123px'};
$('#sizeSel').onchange=e=>alert('Ukuran kertas '+e.target.value+' dipilih untuk cetak/PDF.');$('#colSel').onchange=e=>editor.style.columnCount=e.target.value;
$('#spaceBefore').onchange=e=>editor.style.paddingTop=(72+ +e.target.value)+'px';$('#spaceAfter').onchange=e=>editor.style.setProperty('--after',e.target.value+'px');
$('#tocBtn').onclick=()=>{const hs=$$('#editor h1,#editor h2,#editor h3');exec('insertHTML','<h2>Daftar Isi</h2><ol>'+hs.map(h=>'<li>'+h.textContent+'</li>').join('')+'</ol>')};
$('#footnoteBtn').onclick=()=>{const t=prompt('Catatan kaki');if(t)exec('insertHTML','<sup>[1]</sup><p><small>1. '+t+'</small></p>')};
$('#captionBtn').onclick=()=>exec('insertHTML','<p style="text-align:center"><em>Gambar 1. Keterangan</em></p>');
$('#mergeStartBtn').onclick=()=>alert('Mail Merge dimulai. Pilih penerima CSV, sisipkan field, pratinjau, lalu Finish & Merge.');
$('#recipientsInput').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const lines=t.trim().split(/\r?\n/),heads=lines[0].split(',').map(x=>x.trim());recipients=lines.slice(1).map(line=>{const vals=line.split(',');let o={};heads.forEach((h,i)=>o[h]=(vals[i]||'').trim());return o});$('#mergeStatus').textContent=recipients.length+' penerima dimuat: '+heads.join(', ')})};
$$('[data-merge-field]').forEach(b=>b.onclick=()=>{const f=prompt('Nama field','Nama');if(f)exec('insertText','{{'+f+'}}')});
function fill(obj){return editor.innerHTML.replace(/\{\{([^}]+)\}\}/g,(m,k)=>obj[k.trim()]??m)}
$('#mergePreviewBtn').onclick=()=>{if(!recipients.length)return alert('Pilih penerima CSV dulu.');mergePos=(mergePos+1)%recipients.length;alert('Pratinjau penerima '+(mergePos+1)+' dari '+recipients.length+': '+JSON.stringify(recipients[mergePos]))};
$('#mergeFinishBtn').onclick=()=>{if(!recipients.length)return alert('Pilih penerima CSV dulu.');download('Hasil-Mail-Merge.doc','<html><head><meta charset="utf-8"></head><body>'+recipients.map(fill).join('<hr style="page-break-after:always">')+'</body></html>','application/msword')};
$('#spellBtn').onclick=()=>alert('Pemeriksaan ejaan browser aktif. Garis bawah merah menandai kata yang perlu dicek.');$('#wordCountBtn').onclick=()=>alert(words()+' kata\n'+editor.innerText.length+' karakter');$('#trackBtn').onclick=()=>alert('Track Changes sederhana: perubahan berikutnya ditandai highlight.'); 
$$('[data-viewmode]').forEach(b=>b.onclick=()=>{editor.className='page '+(b.dataset.viewmode==='web'?'web':b.dataset.viewmode==='read'?'read':'')});
$('#rulerBtn').onclick=()=>$('#ruler').hidden=!$('#ruler').hidden;$('#navBtn').onclick=()=>{$('#navpane').hidden=!$('#navpane').hidden;buildNav()};
function buildNav(){const hs=$$('#editor h1,#editor h2,#editor h3');$('#navList').innerHTML=hs.map((h,i)=>'<button data-nav="'+i+'">'+h.textContent+'</button>').join('')||'<p>Belum ada judul.</p>';$$('[data-nav]').forEach(b=>b.onclick=()=>hs[+b.dataset.nav].scrollIntoView({behavior:'smooth'}))}
$('#zoom').oninput=e=>{editor.style.transform='scale('+(e.target.value/100)+')';editor.style.transformOrigin='top center';$('#zoomVal').textContent=e.target.value+'%'};
$('#shareBtn').onclick=async()=>{if(navigator.share)await navigator.share({title:$('#docTitle').value,text:'Dokumen CB.Word'});else alert('Berbagi tautan masuk tahap produksi. Gunakan Simpan Sebagai atau Ekspor PDF.')};
$$('[data-file]').forEach(b=>b.onclick=()=>{const a=b.dataset.file;if(a==='close')$('#backstage').hidden=true;if(a==='save'){saveNow();$('#backstage').hidden=true}if(a==='saveas')download(($('#docTitle').value||'CB-Word')+'.doc',docHtml(),'application/msword');if(a==='print'||a==='export')window.print();if(a==='open')$('#openInput').click();$('#backstageTitle').textContent=b.textContent;$('#backstageText').textContent=a==='new'?'Pilih template dokumen baru.':'Tindakan File: '+b.textContent});
$('#openInput').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{editor.innerHTML=t.includes('<body')?t.replace(/^[\s\S]*<body[^>]*>/i,'').replace(/<\/body>[\s\S]*$/i,''):t.replaceAll('\n','<br>');$('#docTitle').value=f.name.replace(/\.[^.]+$/,'');$('#backstage').hidden=true;afterEdit()})};
$$('[data-template]').forEach(b=>b.onclick=()=>{const t=b.dataset.template;editor.innerHTML=t==='surat'?'<h1>Surat Undangan</h1><p>Kepada Yth. <strong>{{Nama}}</strong></p><p>Kelas {{Kelas}}</p><p>Dengan hormat, kami mengundang Anda untuk menghadiri kegiatan sekolah.</p>':t==='sertifikat'?'<h1 style="text-align:center">SERTIFIKAT</h1><p style="text-align:center">Diberikan kepada</p><h2 style="text-align:center">{{Nama}}</h2><p style="text-align:center">Kelas {{Kelas}} · Nilai {{Nilai}}</p>':t==='laporan'?'<h1>Laporan</h1><h2>Pendahuluan</h2><p>Tulis latar belakang.</p><h2>Pembahasan</h2><p>Tulis pembahasan.</p><h2>Kesimpulan</h2><p>Tulis kesimpulan.</p>':'<h1>Dokumen tanpa judul</h1><p></p>';$('#backstage').hidden=true;afterEdit()});
$('#commandSearch').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const q=e.target.value.toLowerCase();const map={tabel:'insert',table:'insert',gambar:'insert',mail:'mailings',merge:'mailings',margin:'layout',watermark:'design',komentar:'review',zoom:'view',daftar:'references'};const key=Object.keys(map).find(k=>q.includes(k));if(key)document.querySelector('[data-tab="'+map[key]+'"]').click();else alert('Perintah belum ditemukan. Coba: tabel, gambar, mail merge, margin, watermark, komentar.')});
document.addEventListener('selectionchange',()=>{const sel=getSelection(),bar=$('#miniToolbar');if(!sel.rangeCount||sel.isCollapsed||!editor.contains(sel.anchorNode)){bar.hidden=true;return}const r=sel.getRangeAt(0).getBoundingClientRect();bar.hidden=false;bar.style.left=Math.max(8,r.left)+'px';bar.style.top=Math.max(60,r.top-44)+'px'});
editor.addEventListener('input',afterEdit);$('#docTitle').addEventListener('input',autosave);
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&k==='s'){e.preventDefault();saveNow()}if((e.ctrlKey||e.metaKey)&&k==='p'){e.preventDefault();window.print()}if(e.ctrlKey&&e.key==='F1'){e.preventDefault();document.body.classList.toggle('ribbon-collapsed')}if(e.altKey){const map={f:'file',h:'home',n:'insert',g:'design',p:'layout',s:'references',m:'mailings',r:'review',w:'view'};if(map[k]){e.preventDefault();document.querySelector('[data-tab="'+map[k]+'"]').click()}}});
const saved=localStorage.getItem('cb-word-doc');if(saved){try{const d=JSON.parse(saved);if(d.html){editor.innerHTML=d.html;$('#docTitle').value=d.title||'Dokumen tanpa judul'}}catch(e){}}
updateStatus();buildNav();if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
