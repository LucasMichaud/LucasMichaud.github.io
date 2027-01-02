import {projects,asset,dishes,code} from '../../public/content.mjs'
const svg=(d)=>`<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const arrow=svg('M5 12h14m-6-6 6 6-6 6'),back=svg('M19 12H5m6-6-6 6 6 6'),down=svg('M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4')
const cv=`<a class="cv" download href="/assets/LucasMichaudCV.pdf">${down} Télécharger mon CV</a>`
const cards=[['portfolio','Portfolio','Interfaces, sites web et applications mobiles.'],['cubic-root','Cubic Root','Deux menus alternés et un guide de préparation des repas.'],['primality','Primality','Un défi de course au rythme des nombres premiers.']]
const art=id=>`<div class="art"><canvas data-art="${id}" aria-hidden="true"></canvas></div>`
const title=(k,t,desc='')=>`<div class="eyebrow">${k}</div><h1>${t}<em>.</em></h1>${desc?'<p>'+desc+'</p>':''}`
function body(path){
 if(path==='/')return `<div class="intro">${title('Développement web & design d’interfaces','Lucas Michaud')}</div><div class="section"><h2>Mes projets</h2><i></i><small>01 — 03</small></div><div class="grid">${cards.map(([id,n,d],i)=>`<a href="/${id}" class="card ${id}"><small>0${i+1}</small>${art(id)}<div class="copy"><div class="section"><h2>${n}</h2><span>${arrow}</span></div><p>${d}</p></div></a>`).join('')}</div>`
 if(path==='/portfolio')return title('Sélection de travaux','Portfolio')+`<div class="tabs" id="filters">${['Tous','Développement web','Applications','UX/UI'].map((t,i)=>`<button aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="grid">${projects.map(([slug,name,t,cat,,,pics])=>`<a data-cat="${cat}" class="card work" href="/portfolio/${slug}"><img src="${asset(pics[0])}" alt=""><div class="copy"><div class="section"><h2>${name}</h2>${arrow}</div><p>${t}</p></div></a>`).join('')}</div>`
 if(path.startsWith('/portfolio/')){
 const [,name,t,,d,tech,pics]=projects.find(p=>path.endsWith('/'+p[0]))
 return `<a class="back" href="/portfolio">${back} Tous les projets</a>${title(name,t,d)}<p class="tech">${tech}</p><div class="gallery">${pics.map((i,j)=>`<a href="${asset(i)}"><img src="${asset(i)}" alt="Capture de ${name} · ${j+1}"></a>`).join('')}</div>`}
 if(path.startsWith('/primality'))return title('Challenge sportif','Primality')+`<div id="primality" data-path="${path}"><p>Ouverture du journal…</p></div>`
 const guide=path.endsWith('cooking')
 return title('Organisation des repas','Cubic Root')+`<div class="tabs"><a aria-current="${!guide}" href="/cubic-root/menu">Menus</a><a aria-current="${guide}" href="/cubic-root/cooking">Préparation</a></div>`+(guide?`<div class="panel guide"><h2>Préparer la semaine</h2><p>Le menu A couvre les deux premières semaines, le menu B les deux suivantes. Le cycle reprend ensuite.</p><ol><li>Choisir les plats et le nombre de portions.</li><li>Regrouper les ingrédients pour les courses.</li><li>Organiser les découpes et les cuissons en parallèle.</li><li>Répartir les portions par repas.</li></ol><p>Ce guide est un aperçu. Les recettes, quantités et minuteurs restent à intégrer.</p></div>`:`<div class="panel kitchen"><div><div class="tabs" id="switch"><button aria-pressed="true">Menu A</button><button aria-pressed="false">Menu B</button></div><p id="weeks">Semaines 1 et 2</p><div id="dishes">${dishes.map((d,i)=>`<button data-index="${i}" ${i>=5?'hidden':''} aria-pressed="${i===0}"><small>${code(i)}</small> ${d}</button>`).join('')}</div></div><div class="stage"><h2 id="label" aria-live="polite">Quiche</h2><section class="ingredients" aria-labelledby="ingredient-title">
 <div class="section"><h3 id="ingredient-title">Ingrédients</h3><button id="edit-list">Modifier</button></div>
 <ul aria-live="polite" id="ingredient-list"></ul><small id="source"></small>
 <form id="edit-ingredients" hidden><label for="lines">Un ingrédient par ligne, avec la quantité si tu veux</label>
 <textarea id="lines" rows="6" required maxlength="3000"></textarea>
 <button class="solid">Enregistrer</button> <button type="button" id="cancel-edit">Annuler</button>
 <output role="alert"></output></form></section><canvas id="view" aria-label="Plat 3D, utiliser les flèches pour tourner" tabindex="0"></canvas><img hidden id="fallback" alt=""><div class="tabs" id="controls"><button id="play">Rotation</button><button id="split">Écarter les parts</button><button id="reset">Recentrer</button><input id="zoom" aria-label="Zoom" type="range" min="60" max="180" value="100"></div><p id="hint">Glisse pour tourner · Molette pour zoomer</p></div></div>`)
}
export function page(path){
 let cur=path.split('/')[1]
 return `<div class="shell ${cur}"><header><a class="logo" href="/" aria-label="Fluocas accueil"><img width="52" height="52" src="/assets/Wali.png" alt="">FLUOCAS</a><nav>${[['','Accueil'],...cards].map(([id,t])=>`<a href="/${id}" ${cur===id?'aria-current="page"':''}>${t}</a>`).join('')}</nav>${cv}</header><main>${body(path)}</main><footer><span>© Lucas Michaud</span><a href="https://github.com/LucasMichaud">GitHub ↗</a><a href="https://www.linkedin.com/in/lucas-michaud/">LinkedIn ↗</a></footer></div>`
}

