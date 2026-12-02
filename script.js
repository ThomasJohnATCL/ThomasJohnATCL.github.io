(function(){
  const data = window.SITE_CONTENT || {};
  const $ = (s) => document.querySelector(s);
  const safeLink = (url) => typeof url === 'string' && /^https:\/\//i.test(url);
  const socialNames = {googleScholar:'Google Scholar',github:'GitHub',linkedin:'LinkedIn',orcid:'ORCID'};
  const social = Object.entries(data.links || {}).filter(([k,v])=>safeLink(v)).map(([k,v])=>`<a href="${v}" target="_blank" rel="noopener">${socialNames[k] || k} ↗</a>`).join('');
  $('#social-links').innerHTML = social;
  $('#contact-links').innerHTML = social;
  if (safeLink(data.links?.googleScholar)) $('#scholar-inline').href = data.links.googleScholar;
  if (data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    $('#email-link').href = `mailto:${data.email}`; $('#email-link').textContent = data.email + ' ↗';
  }
  $('#research-grid').innerHTML = (data.research || []).map(x=>`<article class="research-card"><span class="card-number">${x.number}</span><h3>${x.title}</h3><p>${x.description}</p></article>`).join('');
  $('#publication-list').innerHTML = (data.publications || []).map(p=>`<article class="publication"><div class="pub-year">${p.year || '—'}</div><div><h3 class="pub-title">${p.title}</h3><p class="pub-authors">${p.authors || 'Author details to be added'}</p><p class="pub-venue">${p.venue || ''}</p><div class="pub-links">${safeLink(p.pdf)?`<a href="${p.pdf}" target="_blank" rel="noopener">PDF ↗</a>`:''}${safeLink(p.code)?`<a href="${p.code}" target="_blank" rel="noopener">Code ↗</a>`:''}</div></div><span class="pub-tag">${p.status || 'Publication'}</span></article>`).join('');
  $('#experience-list').innerHTML = (data.experience || []).map(x=>`<article class="timeline-item"><div class="timeline-date">${x.date}</div><div><h3>${x.role}</h3><p><strong>${x.place}</strong></p><p>${x.description}</p></div></article>`).join('');
  $('#talks-list').innerHTML = (data.talks || []).map(x=>`<article class="talk-card"><span>${x.type}</span><h3>${x.title}</h3><p>${x.detail}</p></article>`).join('');
  $('#year').textContent = new Date().getFullYear();
  const toggle = $('.menu-toggle'), nav = $('#nav-links');
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
})();
