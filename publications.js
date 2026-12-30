const tools = document.querySelector('#pub-tools');
const field = tools.querySelector('input');
const typeFilter = tools.querySelector('select');
const clear = tools.querySelector('button');
const statusLine = tools.querySelector('[role=status]');
const normalize = value => value.normalize('NFKD').toLowerCase()
  .replace(/punyashloka/g,'p').replace(/[\u0300-\u036f.]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const featured = document.querySelector('#representative');
const groups = Array.from(document.querySelectorAll('#pub-results .pub-year'), section => ({
  section,
  jump: document.querySelector('.pub-years a[href="#'+section.id+'"]'),
  count: section.querySelector('h2 span'),
  entries: Array.from(section.querySelectorAll('li'), row => [row, normalize(row.textContent)])
}));
const venues = new Set(Array.from(document.querySelectorAll(".pub-source cite"), el => normalize(el.textContent)));
const total = groups.reduce((n,g)=>n+g.entries.length,0);
function filterEntries() {
  const term = normalize(field.value);
  if (featured) featured.hidden = Boolean(term || typeFilter?.value);
  const words = venues.has(term) ? [term] : term.split(/ +/);
  const number = typeFilter && /^(us *)?[0-9][0-9 ,/.-]{4,}( *[ab][12])?$/i.test(field.value.trim())
    ? field.value.toLowerCase().replace(/[^a-z0-9]/g,'') : '';
  let shown = 0;
  for (const group of groups) {
    let n = 0;
    for (const [row, text] of group.entries) {
      const match = number ? row.dataset.number.toLowerCase().includes(number)
        : words.every(word => /^20[0-9][0-9]$/.test(word) ? group.section.id === "year-"+word : text.includes(word));
      row.hidden = !match || Boolean(typeFilter?.value && row.dataset.kind !== typeFilter.value);
      if (!row.hidden) n++;
    }
    group.count.textContent = n + (n===1?' entry':' entries');
    group.jump.hidden = group.section.hidden = !n;
    shown += n;
  }
  clear.hidden = !field.value && !typeFilter?.value;
  statusLine.textContent = !shown ? 'No matching entries. Try another search.' :
    shown===total ? 'Showing all '+total+' entries' : 'Showing '+shown+' of '+total+' entries';
}
field.addEventListener('input',filterEntries);
if (typeFilter) {
  clear.textContent = 'Reset filters';
  typeFilter.addEventListener('change', filterEntries);
  const legacyFilter = () => {
    const value = {'#grants':'B2','#applications':'A1'}[location.hash];
    if (value) {
      typeFilter.value = value;
      filterEntries();
      tools.scrollIntoView();
    }
  };
  tools.hidden = false;
  legacyFilter();
  window.addEventListener('hashchange', legacyFilter);
}
clear.addEventListener('click',()=>{
  field.value='';
  if (typeFilter) typeFilter.value='';
  filterEntries();
  field.focus();
});
window.addEventListener('pageshow',filterEntries);
tools.hidden=false;
filterEntries();
