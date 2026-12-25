'use strict';
const main = document.querySelector('#main');
const navigation = document.querySelector('.primary');
const rule = '<span class="rule" aria-hidden="true"></span>';
function icon(name) {
  const paths = {
    next:'M1 10H25M17 2l8 8-8 8',
    prev:'M25 10H1M9 2l-8 8 8 8',
    open:'M2 16L16 2M3 2h13v13',
    fit:'M2 7V2h5m5 0h5v5m0 5v5h-5m-5 0H2v-5',
    up:'M10 19V1M2 9l8-8 8 8'
  };
  const w = name === 'next' || name === 'prev' ? 26 : 20;
  return `<svg class="icon ${name}" aria-hidden="true" viewBox="0 0 ${w} 20" fill="none" stroke="currentColor" stroke-width="1.4"><path d="${paths[name]}"/></svg>`;
}
function picture(im, size='46vw', eager=false) {
  const small = im.type==='Drawings' ? 960 : 840;
  const sources=`${im.small} ${small}w, ${im.preview} ${im.inline}w` + (im.frame ? `, ${im.src} ${im.width}w` : '');
  const img=`<img class="${im.id}" width="${im.width}" height="${im.height}" alt="${im.alt}"${im.frame?` style="${im.cropStyle}"`:''}
    src="${im.preview}" srcset="${sources}" sizes="(max-width: 760px) ${im.frame?'147vw':'95vw'}, ${size}"
    ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} draggable="false">`;
  return im.frame ? `<span class="print-frame" style="aspect-ratio:${im.ratio}">${img}</span>` : img;
}
function caption(str) {
  return `<span class="caption">${str.replaceAll(' / ', '<span class="slash"> / </span>')}</span>`;
}
function imageButton(im, size, eager=false) {
  return `<button class="enlarge" data-view="${im.id}" aria-label="Enlarge ${im.project}, ${im.caption}">${picture(im,size,eager)}</button>`;
}
// The graphic scales are part of the layout, not the original linework.
// Widths are relative to the corresponding frame in the linked print edition.
function scale(im) {
  if (!/^aau-(plan|section)/.test(im.id)) return '';
  return '<span class="scale" aria-label="Graphic scale, 40 feet"><span>0</span><span>10</span><span>20</span><span>40 FT</span></span>';
}
function figure(im, size, label=im.caption, eager=false, hidden=false) {
  const ratio=im.ratio.toFixed(5);
  return `<figure data-medium="${im.type}" style="--ratio:${ratio}"${hidden?' hidden':''}>${imageButton(im,size,eager)}<figcaption>${caption(label)}${scale(im)}</figcaption></figure>`;
}
function sectionA(im) {
  return `<figure class="cut"><div class="levels">
    ${imageButton(im,'93vw')}
    <button data-view="aau-plan-08" title="View upper apartments" aria-label="View floor plan 08">08</button>
    <button data-view="aau-plan-02" title="View park connection" aria-label="View floor plan 02">02</button>
    </div><figcaption>${scale(im)}</figcaption></figure>`;
}
function thumb(p) {
  return `<img src="assets/${p.images[0].id}-thumb.webp" alt="" draggable="false">`;
}

let selected = 0;
let mode = '';
let gallery = [];
const byId = id => projects.findIndex(p=>p.id===id);
const featured = projects.slice(0,5);
const order = n => (n + featured.length) % featured.length;
const backToWork = i => featured[i] ? '#works/' + featured[i].id : '#works';
const projectUrl = p => '#project/'+p.id;
const textLink = (link, text) => `<a class="text-link" href="${link}">${text} ${icon('open')}</a>`;
const contactEmail='eric001208@gmail.com';
const emailLink = () => `<a href="mailto:${contactEmail}" class="email">${contactEmail} ${icon('open')}</a>`;

function overview() {
  return `<section class="showcase" aria-label="Selected works" aria-roledescription="carousel">
    <div class="feature" aria-live="polite" aria-atomic="true"></div>
    <div class="pager">
      <button data-step="-1" aria-label="Previous project">${icon('prev')}</button>
      <span class="folio"><span class="page-no"></span><span class="divide">/</span>${num(featured.length)}</span>
      <button data-step="1" aria-label="Next project">${icon('next')}</button>
    </div>
  </section>
  <nav class="strip" aria-label="Choose a project">
    ${featured.map((p,i)=>`<button class="item" data-slide="${i}" aria-label="Preview ${p.title}" aria-pressed="false">
      <span class="thumb">${i===0 ? '<img src="assets/aau-landing-sm.webp" alt="" draggable="false">' : thumb(p)}</span>
      <span class="label"><span class="ordinal">${p.number}</span><span class="item-title">${p.title}</span></span>
    </button>`).join('')}
  </nav>
  <section class="more" aria-label="More work">
    <div class="more-head"><h2>More work</h2>${textLink('#index','All projects')}</div>
    <div class="trio">${projects.slice(featured.length).map(p=>`<a href="${projectUrl(p)}">
      ${rule}
      <span class="more-meta"><span>${p.number}</span>${p.program}${icon('open')}</span>
      <span class="more-image">${picture(p.images[0],'30vw')}</span>
      <h3>${p.title}</h3>
    </a>`).join('')}</div>
  </section>
  <footer class="home-contact">${rule}<a href="#about">About &amp; Contact</a>${emailLink()}</footer>`;
}
function about() {
  const aau=projects[byId('aau-callowhill')], library=projects[byId('bubble-library')];
  const image=aau.images.find(im=>im.id==='aau-landing');
  gallery=aau.images;
  return `<article class="about">
    <div class="about-copy">
      ${rule}<div class="eyebrow">About</div>
      <h1>Haochuan Feng</h1>
      <p class="bio-lead">I’m a Master of Architecture student at the University of Pennsylvania’s Weitzman School of Design. I earned my BFA in Interior Design at Pratt Institute.</p>
      <p>When I draw a stair, I’m interested in where the light falls and what might make someone stop halfway.</p>
      <p>In <a href="${projectUrl(aau)}">AAU Callowhill</a>, a public stair leads from the street through a courtyard to the Rail Park. In <a href="${projectUrl(library)}">Bubble Library</a>, the steps widen into seats, with books tucked just below your knees.</p>
    </div>
    <section id="contact" aria-label="Contact">${rule}<h2 class="micro">Contact</h2>${emailLink()}</section>
    ${figure(image,'55vw','AAU Callowhill / Physical model, 1:96',true)}
  </article>`;
}
function feature(i, replace=false) {
  selected = order(i);
  const p = projects[selected];
  gallery = p.images;
  const hero = p.images[0], section = p.images[p.section];
  const panel = main.querySelector('.feature');
  panel.dataset.id = p.id;
  panel.innerHTML = `<div class="intro">
      ${rule}
      <div class="eyebrow"><span>${p.number}</span><i>/</i>${p.program}</div>
      <h1><a href="${projectUrl(p)}">${p.title}</a></h1>
      <p class="subtitle">${p.subtitle}</p>
    </div>
    <div class="teaser">
      <p>${p.lead}</p>
      ${textLink(projectUrl(p),'View project')}
    </div>
    <button class="diagram" data-view="${section.id}" aria-label="Enlarge ${section.caption}">
      <span class="trace">${picture(section,'29vw',true)}</span>
      <span class="credit">${caption(section.caption)}${icon('fit')}</span>
    </button>
    <a class="hero" href="${projectUrl(p)}" aria-label="View ${p.title}">${picture(hero,'61vw',true)}</a>
    <div class="hero-credit">
      <button data-view="${hero.id}" aria-label="Enlarge ${hero.caption}">${caption(hero.caption)}${icon('fit')}</button>
    </div>`;
  main.querySelector('.page-no').textContent = p.number;
  main.querySelectorAll('[data-slide]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.slide === selected)));
  if(replace) history.replaceState(null,'',backToWork(selected));
}
function projectIndex() {
  return `<section class="index"><div class="collection-title"><h1>Project Index</h1><span class="micro">01 &nbsp;–&nbsp; ${num(projects.length)}</span></div>
    ${projects.map(p=>`<a class="listing" href="${projectUrl(p)}">${rule}
      <span class="list-num">${p.number}</span>
      <div class="list-copy"><h2>${p.title}</h2><p>${p.program}</p><p>${[p.site,p.term].filter(Boolean).join(' &nbsp; / &nbsp; ')}</p></div>
      <div class="list-drawing">${picture(p.images[p.section],'24vw')}</div>
      <div class="list-cover">${picture(p.images[0],'23vw')}</div>
      ${icon('open')}</a>`).join('')}
  </section>`;
}
const filters = ['All','Drawings','Models','Renderings','Photographs'];
// Each row shares a photographic baseline while retaining the entire frame.
const archiveRows = {
  Models:[[3,2,2],[1,4,1,4,3,2],[3],null,[2],[2,2]],
  Renderings:[[3,2],null,[3],[2],[3],null,[2]],
  Drawings:[null,[3,1,3,1,2,2],[3,1,2],[2,1,3,1,1,2],[2,2,1,1],[3,3,1],[2,1,1,1]]
};
function shelfPlates(filter,items,index) {
  const rows=archiveRows[filter]?.[index];
  if(!rows || rows.reduce((a,b)=>a+b,0)!==items.length){
    const size=filter==='All'?'24vw':filter==='Photographs'?'32vw':'48vw';
    return `<div class="plates">${items.map(im=>figure(im,size)).join('')}</div>`;
  }
  let offset=0;
  const content=rows.map(count=>{
    const row=items.slice(offset,offset+count);
    offset+=count;
    const total=row.reduce((n,im)=>n+im.ratio,0);
    return `<div class="image-row">${row.map(im=>{
      const size=Math.round(94*im.ratio/total*(im.frame?im.width/im.frame.width:1))+'vw';
      return figure(im,size);
    }).join('')}</div>`;
  }).join('');
  return `<div class="plates sequenced">${content}</div>`;
}
function archive(filter) {
  gallery = allImages.filter(im=>filter==='All' || im.type===filter);
  return `<section class="archive" data-filter="${filter}">
    <div class="collection-title">
      <h1>Image Archive</h1>
      <nav class="filters" aria-label="Filter by medium">${filters.map(f=>`<a href="#archive/${f.toLowerCase()}" ${filter===f ? 'aria-current="true"' : ''}>${f}<sup>${num(f==='All' ? allImages.length : allImages.filter(im=>im.type===f).length)}</sup></a>`).join('')}</nav>
    </div>
    ${projects.map((p,index)=>{
      const items = gallery.filter(im=>im.project===p.title);
      if (!items.length) return '';
      return `<div class="shelf" data-project="${p.id}">${rule}<h2><a href="${projectUrl(p)}"><span class="ordinal">${p.number}</span>${p.title} ${icon('open')}</a></h2>
        ${shelfPlates(filter,items,index)}</div>`;
    }).join('')}
    ${endLinks()}
  </section>`;
}

function details(p) {
  if (p.collaborator) return `<dl class="metadata">${rule}
    <div><dt>Built installation</dt><dd>Haochuan Feng<br>Co-lead designer</dd></div>
    <div><dt>Collaborator</dt><dd>${p.collaborator}</dd></div>
    </dl>`;
  const group = p.instructor ? 'Studio project' : 'Individual project';
  const line = p.instructor ? [p.site,p.term].filter(Boolean).join(' &nbsp;/&nbsp; ') : '';
  return `<dl class="metadata">${rule}
    <div><dt>${group}</dt><dd>${p.program}${line?'<br>'+line:''}</dd></div>
    <div><dt>${p.instructor?'Studio instructor':'Site'}</dt><dd>${p.instructor||p.site}</dd></div>
    </dl>`;
}
function endLinks() {
  return `<footer><a href="#index">${icon('prev')} Project Index</a><a class="footer-about" href="#about">About &amp; Contact</a><button data-top>Back to top ${icon('up')}</button></footer>`;
}
const escapeText = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Each paragraph opens the relevant original at full resolution in this project's gallery.
const readingPlates = {
  'aau-callowhill':['aau-section-a','aau-bedroom'],
  'stacked-and-packed':['pack-diagram','stack-exploded'],
  'packaging-the-exhibition':['ica-landings','ica-stair'],
  'bubble-library':['library-entrance','library-reading'],
  'fantova-nexus':['fantova-map','fantova-pool'],
  'arlington-library':['arlington-axon-02','arlington-plan-01'],
  'house-between-garden':['house-plan-01','house-plan-02'],
  'assembly':['assembly-interior','assembly-night']
};
function research(p) {
  const {title,paragraphs,sources}=essays[p.id];
  const text=paragraphs.map((t,n)=>{
    const im=p.images.find(img=>img.id===readingPlates[p.id][n]);
    return `<div><p>${escapeText(t)}</p>
      <button class="read-plate" data-plate="${im.id}" aria-label="Enlarge ${im.caption}">${icon('fit')} ${im.caption}</button></div>`;
  }).join('');
  return `<details class="research" ${matchMedia('(min-width: 761px)').matches?'open':''}>
    <summary>${rule}<span class="micro">Research</span>
      <span class="essay-heading">${escapeText(title)}</span><span class="toggle" aria-hidden="true"></span>
    </summary>
    <div class="reading-grid">
      <div class="research-text">${text}</div>
      <aside class="research-sources"><span class="micro">${p.collaborator?'Further reading':'References'}</span>
        ${sources.map(({url,label})=>`<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(label)} ${icon('open')}</a>`).join('')}
      </aside>
    </div>
  </details>`;
}
function project(i) {
  selected=i;
  const p=projects[i], next=projects[(i+1)%projects.length];
  gallery=p.images;
  return `<article class="project ${p.id}">
    <section class="opening">
      <div class="heading">
        ${rule}<div class="eyebrow"><a href="${featured[i]?backToWork(i):'#index'}">${featured[i]?'Selected works':'Project Index'}</a><i>/</i>${p.number}</div>
        <h1>${p.title}</h1><p class="subtitle">${p.subtitle}</p>
      </div>
      <div class="summary"><p class="lead">${p.lead}</p><p>${p.intro}</p></div>
      ${details(p)}
      ${figure(p.images[0],'58vw',p.images[0].caption,true)}
    </section>
    ${research(p)}
    ${chapters[i](p.images)}
    <a class="next-project" href="${projectUrl(next)}">${rule}
      <span>Next project</span><h2>${next.title}</h2>${thumb(next)}${icon('next')}
    </a>
    ${endLinks()}
  </article>`;
}

function note(title,copy,kind='',mark='') {
  return `<div class="note">${rule}${mark?`<span class="mark">${mark}</span>`:''}
    <div>${kind?`<span class="micro">${kind}</span>`:''}<h2>${title}</h2><p>${copy}</p></div>
    </div>`;
}
function plan(im,n,title,captionText,copy) {
  return `<div class="plan"><div class="plan-head"><span class="mark">${n}</span>
      <div><span class="micro">Floor plan</span><h2>${title}</h2></div></div>
      ${rule}${figure(im,'41vw',captionText)}<p>${copy}</p></div>`;
}
function comparePlans(plans,descriptions,initial=0) {
  if(descriptions){
    return `<section class="spread floor-study annotated">
      <div class="floor-head">${rule}<h2>Floor plans</h2>
        <div role="group" aria-label="Choose a plan">
        ${plans.map((im,n)=>`<button data-floor="${n}" aria-label="${im.caption}" aria-pressed="${n===initial}">${descriptions[n][0]}</button>`).join('')}
        </div>
      </div>
      <div class="plan-stage" aria-live="polite">${plans.map((im,n)=>figure(im,'60vw',im.caption,false,n!==initial)).join('')}</div>
      <div class="floor-copy" aria-live="polite">${descriptions.map(([,title,body],n)=>`<div${n===initial?'':' hidden'}><h3>${title}</h3><p>${body}</p></div>`).join('')}</div>
    </section>`;
  }
  return `<section class="spread floor-study">${rule}
    <div class="floor-head"><h2>Floor plans</h2><div role="group" aria-label="Choose a floor">
      ${plans.map((im,n)=>`<button data-floor="${n}" aria-label="${im.caption}" aria-pressed="${!n}">${num(n+1)}</button>`).join('')}
    </div></div>
    <div class="plan-stage" aria-live="polite">${plans.map((im,n)=>figure(im,'90vw',im.caption,false,n>0)).join('')}</div>
  </section>`;
}
// The first view is the original spread. Related views share its footprint.
function views(label, slides, size, shortLabels=[]) {
  const paired=Array.isArray(slides[0]);
  const frames=slides.map(slide=>Array.isArray(slide)?slide:[slide]);
  const first=frames[0][0], ratio=first.width/first.height;
  return `<div class="views${paired?' paired':''}" role="group" aria-roledescription="carousel"
      aria-label="${label}" data-first="${first.id}" data-at="0" style="--frame-ratio:${ratio}">
    <div class="view-stage" aria-live="polite" aria-atomic="true">
      ${frames.map((set,n)=>`<div class="view-frame" role="group" aria-label="${n+1} of ${frames.length}"${n?' hidden':''}>
        ${set.map(im=>figure(im,size,shortLabels[n]||im.caption)).join('')}
      </div>`).join('')}
    </div>
    <div class="view-controls">
      <button data-turn="-1" aria-label="Previous view" title="Previous view">${icon('prev')}</button>
      <span class="view-count"><span>01</span><i>/</i>${num(frames.length)}</span>
      <button data-turn="1" aria-label="Next view" title="Next view">${icon('next')}</button>
    </div>
  </div>`;
}
function showView(group,index) {
  const frames=[...group.querySelectorAll('.view-frame')];
  const at=(index+frames.length)%frames.length;
  const moveFocus=group.querySelector('.view-stage').contains(document.activeElement);
  frames.forEach((frame,n)=>frame.hidden=n!==at);
  group.dataset.at=at;
  group.querySelector('.view-count span').textContent=num(at+1);
  if(moveFocus) frames[at].querySelector('.enlarge').focus({preventScroll:true});
}

const chapters = [
  ([,section,site,viaduct,profile,park,court,ground,second,third,eighth,common,bedroom,unitA,unitB,cutB,cutC,wall,tie,landing,columns,undercroft,entry,nolli])=>`<section class="spread section-study">
      ${sectionA(section)}
      <div class="pair">
        ${note('From street to park','The viaduct runs nearly 24 feet above Callowhill Street. A broad stair climbs from the courtyard to the proposed park extension. Beneath the steps, a food court opens onto both the courtyard and the street.','Section','A')}
        <div class="site-study">${rule}<div><span class="micro">Site model</span><p>The rail viaduct follows the west and north edges of the site.</p>
          <button class="read-plate" data-view="${nolli.id}">${icon('fit')} Nolli plan</button></div>${views('Site model',[site,viaduct,profile],'26vw',['Overview','Viaduct','Across the park'])}</div>
      </div>
    </section>
    <section class="spread pair outer-inner" aria-label="From the park and from the courtyard">
      ${figure(park,'64vw')}${figure(court,'40vw')}
    </section>
    ${comparePlans([ground,second,third,eighth],[
      ['01','Food court','From Callowhill Street, a wide entrance leads into the oval court. The food counters turn to follow its edge beneath the public stair.'],
      ['02','Park connection','The park path branches toward the apartments. At the edge of the court, the landing widens into a fan of steps.'],
      ['03','Shared rooms','A long table and a row of sofas face the courtyard. The community room extends around the corner to a wall of books.'],
      ['08','Upper apartments','Six floors above the park connection, apartments span the stair. In the end unit, the living room follows the curve of the facade.']
    ],1)}
    <section class="spread pair interiors">
      <div>${note('A shelf to sit in','In the third-floor community room, the shelves open up in places to make room for a seat. Across the room, a low window brings light to the floor.','Shared space')}${figure(common,'44vw')}</div>
      <div>${note('A room behind the screen','The precast panels shade the bedroom and screen it from the street. At desk height, an opening between panels frames the trees.','Private space')}${figure(bedroom,'44vw')}</div>
    </section>
    <section class="spread pair unit-studies">
      <div>${note('A straight bay','The bedroom and living room each have a window in the same short wall. A table beside the kitchen leaves a clear path to the window.','Apartment','A')}${figure(unitA,'39vw')}</div>
      <div>${note('Around the corner','The kitchen still has a straight wall behind it. At the other end of the room, the table and chairs turn toward the curved glass.','Apartment','B')}${figure(unitB,'39vw')}</div>
    </section>
    <section class="spread cut-pair">
      <div>${note('The rising edge','On the unfolded facade, the lower edge of the housing is a straight line. As the wall wraps around a conical corner, that edge rises above the stair.','Section','B')}${figure(cutB,'62vw')}</div>
      <div>${note('Across the viaduct','The deck of the viaduct runs past the lower apartments. Above it, the outer edge of the screen leans away from the park as the floors rise.','Section','C')}${figure(cutC,'62vw')}</div>
    </section>
    <section class="spread panel-study">
      ${note('Behind the panels','A threaded rod reaches across the gap between the wall and the precast panel. One end meets the backing plate at the wall. The other fits into a channel cast into the panel.','Facade detail')}
      ${figure(wall,'35vw')}${figure(tie,'31vw')}
    </section>
    <section class="spread final-model">${note('At the landing','At the top of the stair, the two wings pull apart. From the park path, the courtyard comes into view.')}${views('Physical model',[landing,columns,undercroft,entry],'64vw',['Physical model / 1:96','From the viaduct','Street elevation','Court entrance'])}</section>`,
  ([,object,container,cut,closed,pull,release,open,shell,diagram,supports,lift,unfold,lower,separate,halves,base,vertical,locking,wrap,exploded,axon,section,planA,planB,left,right])=>`
    <section class="spread package-study" aria-label="Packaging study">
      ${note('A tape measure','The tape measure is used to divide the container into segments geometrically, then join those segments physically.','01 / Packaging study')}
      <div class="package-drawings">
        ${[object,container,cut].map(im=>figure(im,'29vw')).join('')}
      </div>
      <div class="package-steps">
        ${[closed,pull,release,open].map(im=>figure(im,'22vw')).join('')}
      </div>
      <div class="package-shell">
        ${figure(shell,'57vw')}${figure(diagram,'30vw')}
      </div>
      <div class="package-steps">
        ${[supports,lift,unfold,lower].map(im=>figure(im,'22vw')).join('')}
      </div>
      <div class="package-parts">
        ${figure(separate,'22vw')}${figure(halves,'34vw')}${figure(base,'34vw')}
      </div>
    </section>
    <section class="spread joint-study" aria-label="Stair study">
      <div class="joint-row">
        ${note('A floor that locks','A horizontal strip slides through the upright plates. It holds them together and gives the stair a place to turn.','02 / Stair study')}
        ${figure(vertical,'21vw','Uprights')}
        ${figure(locking,'21vw','Locking strip')}
        ${figure(wrap,'21vw','Enclosure')}
      </div>
    </section>
    <section class="spread stair-assembly" aria-label="Construction drawings">
      ${figure(exploded,'64vw')}
      <div class="stair-plans">
        ${figure(planA,'27vw','Plan 01')}${figure(planB,'27vw','Plan 02')}
      </div>
    </section>
    <section class="spread pair stair-sections" aria-label="Enclosure and section">
      ${figure(axon,'35vw','Enclosure')}${figure(section,'35vw','Section')}
    </section>
    <section class="spread pair stair-halves" aria-label="Physical model section">
      ${figure(left,'45vw')}${figure(right,'45vw')}
    </section>`,
  ([,core,stack,joints,sections,stair,atrium,lower,upper,corner,landing,model])=>`
    <section class="spread joint-study" aria-label="Museum assembly">
      <div class="joint-row">
        ${note('Between the boxes','The galleries stack around the existing core. In red, the stair follows the gaps between them and turns at each landing.','Museum')}
        ${figure(core,'21vw','Existing core')}
        ${figure(stack,'21vw','Galleries')}
        ${figure(joints,'21vw','Stair and skin')}
      </div>
    </section>
    <section class="spread section-study">
      ${figure(sections,'87vw')}
      <div class="pair museum">
        <div>${note('Between galleries','The stair changes direction at each landing. From the turn, visitors can look back into the gallery they have just left.','Section','A')}${figure(stair,'26vw')}</div>
        <div>${note('A vertical opening','A narrow opening carries daylight down through the stack. Bridges cross the void to reach the enclosed rooms.','Section','B')}${figure(atrium,'26vw')}</div>
      </div>
    </section>
    <section class="spread pair floor-plans">
      ${plan(lower,'02','Around the core','Second floor','Visitors pass the lifts on the way into the galleries. On either side of the plan, stairs turn along the outer walls.')}
      ${plan(upper,'09','At the upper gallery','Ninth floor','The stairs now face each other across a single tall room. The landing at the far end opens onto a terrace.')}
    </section>
    <section class="spread final-model">
      <div>${note('The stair in elevation','Narrow openings in the side wall follow the pitch of the stairs. The cutaway shows how each landing meets the edge of a gallery.')}
        <div class="details">${figure(corner,'15vw')}${figure(landing,'15vw')}</div></div>
      ${figure(model,'62vw')}
    </section>`,
  ([,inside,outside,form,site,reading,lower,axon,interior,section,elevation,street])=>`
    <section class="spread collages">
      <div class="paired-views">${figure(inside,'30vw')}${figure(outside,'61vw')}</div>
      <div class="study-text">${note('Drawing the edge','In the first collage, an opening in a dark room frames two readers. From the park, the same curve makes a pocket of shade along the path.','Early studies')}${figure(form,'58vw')}</div>
    </section>
    ${comparePlans([site,reading,lower],[
      ['Site','At the park entrance','The path bends around the library. It passes close to the entrance, then opens out toward the narrow end of the triangular block.'],
      ['Reading','Inside the oval','The steps follow the wall around a flat reading floor. Narrow flights cut across them, leading to shelves and small rooms that project into the park.'],
      ['Lower','Below the reading room','Only two short wings extend below the main room. The stair and lift meet between them. The dotted line traces the much larger floor above.']
    ],1)}
    <section class="spread pair reading">
      ${figure(axon)}
      <div>${note('A seat among the books','Wide steps follow the curve of the room. A reader can sit on one step and reach the books shelved in the next.','Interior')}${figure(interior,'32vw')}</div>
    </section>
    <section class="spread wide library-cuts">${rule}${figure(section,'93vw')}
      <div class="paired-views">${figure(elevation)}${figure(street)}</div>
    </section>`,
  ([,map,village,geometry,structure,plan,section,model,terrace,pool,cover])=>`
    <section class="spread village-study" aria-label="La Puebla de Fantova">
      ${note('At the village edge','The retreat sits just beyond the last houses of La Puebla de Fantova. A path from the village slips between the two canopies and leads down to the court.','Site')}
      <div class="map-pair">
        ${figure(map,'42vw')}${figure(village,'50vw')}
      </div>
    </section>
    <section class="spread fold-study" aria-label="Form and canopy diagrams">
      <div>
        ${note('From a cube to a canopy','A diagonal cut gives each piece a sloping face. Repeated around an opening, the faces form a folded roof. A second drawing pulls the roof apart to show how the panels sit on the frame.','Roof studies')}
        ${figure(geometry,'40vw')}
      </div>
      ${figure(structure,'49vw')}
    </section>
    <section class="spread court-study" aria-label="Plan and section">
      ${note('Down to the court','The main stair descends through the exhibition hall to the water. Shorter flights branch off to the rooms on either side.','Plan and section')}
      <div>${figure(plan,'61vw')}${figure(section,'61vw')}</div>
    </section>
    <section class="spread pair roofs">
      <div><h2>Two roofs on the slope</h2>${rule}${figure(model)}</div>
      <div><h2>Beneath the canopy</h2>${rule}
        <div class="canopy">${figure(terrace,'22vw')}${figure(pool,'22vw')}</div>
        <p>Two canopies fan out from the central hall. At the edge of the pool, daylight slips between the folded roof panels and falls across the steps.</p>
      </div>
    </section>
    <section class="spread wide terrain" aria-label="Physical model">
      ${rule}${figure(cover,'93vw')}
    </section>`,
  m=>`<section class="spread panorama">${figure(m[1],'93vw')}</section>
    <section class="spread diagram-study">
      ${note('A lower threshold','The garden comes down to the sidewalk. Inside, the cut through the floors lets someone standing at the entrance see up to the reading tables.','Axonometric studies')}
      <div class="trio">${m.slice(2,5).map(im=>figure(im,'30vw')).join('')}</div>
    </section>
    ${comparePlans(m.slice(5,8))}
    <section class="spread facing">
      <div>${note('A bookcase three floors high','The shelves rise beside the stair. On each landing, the gap between them opens a view across the atrium.','Section','A')}${figure(m[8],'55vw')}</div>
      ${views('Reading room model',[m[9],m[10]],'34vw',['Through the stacks','Reading table'])}
    </section>`,
  m=>`${comparePlans(m.slice(1,4))}
    <section class="spread long-house">
      ${note('Rooms at either end','From the street, the depth of the house is hard to judge. A cut along its length shows how the court gives the rooms on both floors another face to the outdoors.','Section','A')}
      ${figure(m[4],'93vw')}
    </section>
    <section class="spread facing">
      ${figure(m[6],'55vw')}
      <div>${note('Along the garden','The stair projects into the side garden. In one cut, the steps fill the space beside the passage. A few feet farther along, the same space belongs to the garden.','Sections B and C')}${figure(m[5],'36vw')}</div>
    </section>`,
  m=>`<section class="spread fabrication">
      ${note('From drawing to panel','A drawing lies beside a cut edge on the workshop floor. The same curve appears several times in the stack of panels, each layer set back a little from the one below.','Fabrication')}
      <div class="trio">${m.slice(1,4).map(im=>figure(im,'30vw')).join('')}</div>
    </section>
    <section class="spread installation">
      ${figure(m[4],'36vw')}
      <div>${note('Above the transom','A ladder reaches the upper row of panels. From inside, the street is visible through the lower openings. The smaller ones above catch the color of the sky.','Installation')}${figure(m[5],'54vw')}</div>
    </section>`
];

function route() {
  window.viewer?.close();
  const [view,ref] = location.hash.slice(1).split('/');
  const i=byId(ref);
  mode=view==='project' && i!==-1 ? 'project' : ['index','archive','about'].includes(view)?view:'works';
  let title;
  if(mode==='works') {
    main.innerHTML=overview();
    feature(featured[i]?i:0);
    title='Selected Works';
  } else if(mode==='index') {
    main.innerHTML=projectIndex();
    title='Project Index';
  } else if(mode==='about') {
    main.innerHTML=about();
    title='About & Contact';
  } else if(mode==='archive') {
    const filter=filters.find(f=>f.toLowerCase()===ref)||'All';
    main.innerHTML=archive(filter);
    title='Image Archive';
  } else {
    main.innerHTML=project(i);
    title=projects[i].title;
  }
  navigation.querySelectorAll('a').forEach(a=>{
    if(a.dataset.page===mode) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  navigation.querySelector('[data-page="works"]').href=backToWork(selected);
  document.title=title==='Selected Works'?'Haochuan Feng Architecture':title+' — Haochuan Feng Architecture';
  document.body.dataset.mode=mode;
  main.focus({preventScroll:true});
  const state=history.state;
  if(state?.page===location.hash) {
    const essay=main.querySelector('.research');
    if(essay) essay.open=state.open;
    if(state.floor!==undefined) main.querySelector(`button[data-floor="${state.floor}"]`)?.click();
    main.querySelectorAll('.views').forEach(group=>{
      const at=state.views?.[group.dataset.first];
      if(at) showView(group,at);
    });
    window.scrollTo(0,state.y);
  } else window.scrollTo(0,0);
}
// Going back from a project returns to the exact row or photograph that led to it.
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link || e.defaultPrevented || e.button!==0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if(link.hash===location.hash) {
    e.preventDefault();
    window.scrollTo(0,0);
    return;
  }
  history.replaceState({page:location.hash,y:window.scrollY,
    open:main.querySelector('.research')?.open,
    views:Object.fromEntries([...main.querySelectorAll('.views')].map(group=>[group.dataset.first,+group.dataset.at])),
    floor:main.querySelector('button[data-floor][aria-pressed=true]')?.dataset.floor},'');
});
function selectProject(i) {
  feature(i,true);
  navigation.querySelector('[data-page="works"]').href=backToWork(selected);
}

main.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button) return;
  const data=button.dataset;
  if(data.turn){
    const group=button.closest('.views');
    showView(group,+group.dataset.at+Number(data.turn));
    return;
  }
  if(data.floor!==undefined) {
    const study=button.closest('.floor-study');
    study.querySelectorAll('[data-floor]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    study.querySelectorAll('.plan-stage figure').forEach((f,n)=>f.hidden=n!==Number(data.floor));
    study.querySelectorAll('.floor-copy > div').forEach((f,n)=>f.hidden=n!==Number(data.floor));
    return;
  }
  if(data.slide!==undefined) {
    selectProject(+data.slide);
    if (main.getBoundingClientRect().top<0) window.scrollTo(0,0);
  }
  if(data.step) selectProject(selected + Number(data.step));
  const imageId=data.view||data.plate;
  if(imageId) window.viewer.open(gallery,gallery.findIndex(im=>im.id===imageId));
  if('top' in data) {
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
});
document.addEventListener('keydown',e=>{
  if(window.viewer?.isOpen() || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
  const group=e.target.closest?.('.views');
  if(group) {
    const at=+group.dataset.at;
    const step={ArrowLeft:at-1,ArrowRight:at+1,Home:0,End:group.querySelectorAll('.view-frame').length-1};
    if(Object.hasOwn(step,e.key)){
      e.preventDefault();
      showView(group,step[e.key]);
      return;
    }
  }
  if(e.target.matches?.('button[data-floor]')) {
    const buttons=[...e.target.closest('.floor-study').querySelectorAll('[data-floor]')];
    const at=buttons.indexOf(e.target), count=buttons.length;
    const move={ArrowLeft:(at+count-1)%count,ArrowRight:(at+1)%count,Home:0,End:count-1};
    if(Object.hasOwn(move,e.key)){
      e.preventDefault();
      const next=buttons[move[e.key]];
      next.focus({preventScroll:true});
      next.click();
      return;
    }
  }
  if(mode==='works') {
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      selectProject(selected + (e.key==='ArrowRight'?1:-1));
    } else if(/^[1-9]$/.test(e.key) && +e.key<=featured.length) selectProject(Number(e.key)-1);
  } else if(e.key==='Escape') location.hash=mode==='project' && !featured[selected]?'#index':backToWork(selected);
});
// Horizontal swipes turn a view. Vertical gestures and pinch zoom remain native.
let startTouch=null,swiped=null;
main.addEventListener('pointerdown',e=>{
  swiped=null;
  startTouch=e.pointerType==='touch' && e.isPrimary && e.target.closest('.hero,.view-stage') ? e : null;
});
main.addEventListener('pointerup',e=>{
  if(!startTouch || startTouch.pointerId!==e.pointerId) return;
  const dx=e.clientX-startTouch.clientX, dy=e.clientY-startTouch.clientY;
  const target=startTouch.target.closest('.hero,.view-stage');
  startTouch=null;
  if(!target || Math.abs(dx)<=42 || Math.abs(dx)<=Math.abs(dy)*1.5) return;
  const step=dx<0?1:-1;
  swiped=target;
  const group=target.closest('.views');
  if(group) showView(group,+group.dataset.at+step);
  else selectProject(selected+step);
});
main.addEventListener('click',e=>{
  if(swiped && e.detail && swiped.contains(e.target)) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  swiped=null;
},true);
main.addEventListener('pointercancel',()=>{startTouch=null;});
if('scrollRestoration' in history) history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
route();
