export const projects=[
 ['isep','ISEP','Domotique','Développement web','Pour mon premier projet web, j’ai construit une interface de domotique et relié ses données à MySQL. JavaScript permet d’animer la page et de mettre à jour les informations affichées.','HTML · CSS · PHP · MySQL · JavaScript',[7]],
 ['yoomap','YOOMAP','Innovation participative','Développement web','En stage comme assistant chef de projet, j’ai configuré des plateformes d’innovation ouverte et de gestion des idées pour Total, EDF, BNP, Moët Hennessy et Daher. Les captures montrent la personnalisation HTML puis le nouveau design configuré en JSON.','HTML · JSON',[8,9]],
 ['paprec','PAPREC','ENDEAVOUR et Android Auto','Applications','Pendant mon stage, j’ai corrigé des anomalies et traduit ENDEAVOUR en allemand. J’ai aussi conçu un prototype pour Android Auto en suivant les recommandations de conception de Google.','C# · .NET · Xamarin',[10,11]],
 ['spotd','SPOTD','Première version mobile','Applications','Avec les fondateurs de SPOTD, j’ai participé à la conception de l’application et à la création de son premier produit fonctionnel avec des outils no-code.','Adalo · Make · Stripe',[12]],
 ['la-source','La Source','Site WordPress','Développement web','Je suis parti des besoins du client pour proposer une première maquette. J’ai ensuite intégré le site dans WordPress en tenant compte des retours à chaque étape.','WordPress',[13]],
 ['interfaces','UX/UI','Études d’interfaces','UX/UI','J’ai conçu ces interfaces d’applications pour approfondir ma pratique du design d’interaction et de l’expérience utilisateur.','Conception d’interfaces',[14]]
]
const assets=["assets/682ff42fdd3f1c9924909aa18dce8a42.png","assets/d8255d5a4e1ddaccb55e43f8f476298b.png","assets/70a93a18b7d612605870c611803bbd09.png","assets/0d57d1f9f6cc164bbb70f9b584fc76fd.png","assets/37ace14137f6cd2f6f6157c37024568d.png","assets/b2775cc35d2a50e6629e9528b3600d6e.png","assets/82818e8b3e39aeff4000f4a5e6bf1135.png","assets/238b75ed87447723ce718f7efc3a5e48.png"]
export const asset=i=>'/'+assets[i-7]
export const dishes=['Quiche','Riz et légumes au sésame','Salade et soja','Soupe verte','Croquettes et pommes de terre','Raviolis','Tempeh, riz et légumes','Salade et tofu','Soupe rouge','Gnocchis et légumes']
export const code=i=>(i<5?'A':'B')+(1+i%5)
export const routes=['/','/portfolio',...projects.map(p=>'/portfolio/'+p[0]),'/cubic-root','/cubic-root/menu','/cubic-root/cooking','/primality','/primality/challenges','/primality/history']
export function addDistance(m,km){
 if(!/^\d+(?:[.,]\d{1,3})?$/.test(km))return null
 const v=Math.round(Number(km.replace(',','.'))*1000)
 return v>0&&Number.isSafeInteger(m+v)?m+v:null
}
export const ingredients={
 A1:['Pâte brisée','Œufs','Crème','Fromage râpé','Poivre'],
 A2:['Riz','Graines de sésame','Brocoli','Carotte','Courgette','Émincé végétal'],
 A3:['Salade verte','Protéines de soja texturées','Bouillon de légumes','Vinaigrette'],
 A4:['Courgette','Brocoli','Pomme de terre','Oignon','Bouillon de légumes'],
 A5:['Croquettes végétales','Pommes de terre','Huile','Paprika'],
 B1:['Raviolis aux légumes','Huile d’olive','Basilic'],
 B2:['Riz','Tempeh','Brocoli','Carotte','Poivron rouge'],
 B3:['Salade verte','Tofu','Sauce soja','Huile de sésame'],
 B4:['Tomates','Poivron rouge','Oignon','Basilic','Bouillon de légumes'],
 B5:['Gnocchis','Courgette','Poivron rouge','Carotte','Huile d’olive']
}
