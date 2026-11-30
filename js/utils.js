/* =====================================================
   УТИЛИТЫ: escape, Markdown, Toast
   ===================================================== */
function escapeHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function renderInline(text){
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/(^|[^_\w])_([^_\n]+)_(?!_)/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
function renderMarkdown(md){
  const lines = escapeHtml(md).split('\n');
  const out = [];
  let listType = null;
  const closeList = () => { if(listType){ out.push(`</${listType}>`); listType = null; } };
  for(const raw of lines){
    const line = raw.replace(/\s+$/, '');
    let m;
    if((m = line.match(/^### (.+)$/))){ closeList(); out.push(`<h3>${renderInline(m[1])}</h3>`); continue; }
    if((m = line.match(/^## (.+)$/))){ closeList(); out.push(`<h2>${renderInline(m[1])}</h2>`); continue; }
    if((m = line.match(/^# (.+)$/))){ closeList(); out.push(`<h1>${renderInline(m[1])}</h1>`); continue; }
    if((m = line.match(/^[\-\*] (.+)$/))){
      if(listType !== 'ul'){ closeList(); out.push('<ul>'); listType = 'ul'; }
      out.push(`<li>${renderInline(m[1])}</li>`);
      continue;
    }
    if((m = line.match(/^\d+\. (.+)$/))){
      if(listType !== 'ol'){ closeList(); out.push('<ol>'); listType = 'ol'; }
      out.push(`<li>${renderInline(m[1])}</li>`);
      continue;
    }
    if(line === ''){ closeList(); continue; }
    closeList();
    out.push(renderInline(line));
  }
  closeList();
  return out.join('<br>').replace(/<\/ul><br>/g,'</ul>').replace(/<\/ol><br>/g,'</ol>').replace(/<br><ul>/g,'<ul>').replace(/<br><ol>/g,'<ol>');
}

function showToast(message, type='success'){
  const t = document.getElementById('toast');
  if(!t) return;
  const icon = type === 'success'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
  t.className = 'toast ' + type;
  t.innerHTML = icon + '<span>' + escapeHtml(message) + '</span>';
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(()=>t.classList.remove('show'), 2600);
}

function handleResize(){
  clearTimeout(handleResize._t);
  handleResize._t = setTimeout(()=>{
    Object.values(charts).forEach(c => { try{ c.resize(); }catch(e){} });
  }, 150);
}