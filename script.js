document.addEventListener('DOMContentLoaded',()=>{const b=document.querySelector('.menu-btn'),nav=document.querySelector('.nav-links');if(b&&nav){b.addEventListener('click',()=>{const opened=nav.classList.toggle('open');b.setAttribute('aria-expanded',String(opened));b.textContent=opened?'Close':'Menu';})}let photo=document.querySelector('.photo-frame img');if(photo){photo.onerror=()=>{photo.style.display='none';};}const buttons=document.querySelectorAll('[data-filter]'),search=document.querySelector('#paper-search'),papers=[...document.querySelectorAll('.paper-row')],empty=document.querySelector('.empty');let filter='all';function apply(){const q=(search?.value||'').toLowerCase().trim();let shown=0;papers.forEach(p=>{let ok=(filter==='all'||(p.dataset.category||'').split(/\s+/).includes(filter))&&p.textContent.toLowerCase().includes(q);p.hidden=!ok;if(ok)shown++});if(empty){empty.style.display=shown?'none':'block';empty.textContent=q?'No papers match your search.':(filter==='all'?'No papers are listed.':'No papers listed under this research topic yet.');}}buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});btn.classList.add('active');btn.setAttribute('aria-pressed','true');filter=btn.dataset.filter;apply()}));search?.addEventListener('input',apply);document.querySelectorAll('.copy-email').forEach(btn=>btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('x.yue@northeastern.edu');btn.textContent='Copied!'}catch(e){location.href='mailto:x.yue@northeastern.edu'}}))});

// Home news: show one year's announcements at a time, without leaving the page.
document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('.home-news');
  if (!section) return;
  const buttons = Array.from(section.querySelectorAll('[data-news-year]'));
  const blocks = Array.from(section.querySelectorAll('[data-news-block]'));
  if (!buttons.length || !blocks.length) return;
  function showYear(year) {
    buttons.forEach(button => {
      const selected = button.dataset.newsYear === year;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    blocks.forEach(block => { block.hidden = year !== 'all' && block.dataset.newsBlock !== year; });
    section.classList.toggle('news-single-year', year !== 'all');
  }
  buttons.forEach(button => button.addEventListener('click', () => showYear(button.dataset.newsYear)));
  showYear('2026');
});
