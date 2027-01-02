/* DROPI · Contrôle photo-produit et extension du marché ivoirien — 02/01/2027 */
(()=>{'use strict';
if(window.__dropiMarketImageIntegrity2027)return;
window.__dropiMarketImageIntegrity2027=true;
const root=()=>document.getElementById('supermarketSeedGrid');
const img=(src)=>src+(src.includes('?')?'&':'?')+'auto=format&fit=crop&w=720&q=85';
const fixes={
 'pommes de terre':'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=720&q=85',
 'citrons':'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=720&q=85',
 'tomate':'https://images.unsplash.com/photo-1758487405872-8e179dfe703e?auto=format&fit=crop&w=720&q=85',
 'tomates':'https://images.unsplash.com/photo-1758487405872-8e179dfe703e?auto=format&fit=crop&w=720&q=85',
 'aubergine':'https://images.unsplash.com/photo-1604321272882-07c73743be32?auto=format&fit=crop&w=720&q=85',
 'aubergines':'https://images.unsplash.com/photo-1604321272882-07c73743be32?auto=format&fit=crop&w=720&q=85',
 'riz':'https://assets.st-note.com/img/1732171376-xgSjIuBwrDaGAVK2vHscLEkU.png?fit=bounds&height=2000&quality=85&width=2000',
 'riz local':'https://assets.st-note.com/img/1732171376-xgSjIuBwrDaGAVK2vHscLEkU.png?fit=bounds&height=2000&quality=85&width=2000',
 'riz local parfume':'https://assets.st-note.com/img/1732171376-xgSjIuBwrDaGAVK2vHscLEkU.png?fit=bounds&height=2000&quality=85&width=2000',
 'farine':'https://hip2save.com/wp-content/uploads/2023/12/aldi-bakers-corner-flour.jpg?resize=912%2C684&strip=all&w=912',
 'farine de ble':'https://hip2save.com/wp-content/uploads/2023/12/aldi-bakers-corner-flour.jpg?resize=912%2C684&strip=all&w=912',
 'lentilles':'https://www.slenderkitchen.com/sites/default/files/styles/gsd-1x1/public/articles/lentils-1_0.jpg',
 'macaroni':'https://upload.wikimedia.org/wikipedia/commons/e/ea/Macaroni_closeup.jpg'
};
const fruits=[
 {name:'Goyaves',search:'goyave goyaves fruit tropical',unit:'kg / pièce',src:'https://images.unsplash.com/photo-1689996647327-5d263fbbc79d?auto=format&fit=crop&w=720&q=85'},
 {name:'Noix de coco',search:'noix de coco coco fruit',unit:'pièce',src:'https://organicmandya.com/cdn/shop/files/Coconut.jpg?v=1761816841'},
 {name:'Fruits de la passion',search:'fruit de la passion grenadille maracuja',unit:'kg / pièce',src:'https://mobileimages.lowes.com/productimages/dbb26edc-bd4f-4fc9-aa29-1bc0761f3828/62247713.jpg?size=pdhz'},
 {name:'Corossols',search:'corossol graviola fruit tropical',unit:'pièce / kg',src:'https://miro.medium.com/1%2A4JxJZNOI-XfS_kTkdIDGMg.jpeg'},
 {name:'Mandarines',search:'mandarine mandarines clémentines agrumes',unit:'kg / filet',src:'https://media.altphotos.com/cache/images/2017/09/13/04/1504/tangerines-texture.jpg'},
 {name:'Raisins',search:'raisin raisins grappe fruits',unit:'kg / barquette',src:'https://images.unsplash.com/photo-1730053452856-d0156b0b252c?auto=format&fit=crop&w=720&q=85'}
];
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function updateCard(card,name,source){
 const picture=card.querySelector('img');if(!picture)return;
 picture.addEventListener('error',()=>{picture.hidden=true;const fallback=document.createElement('div');fallback.className='dropi-market-image-fallback';fallback.textContent='Photo indisponible — validation requise';picture.insertAdjacentElement('afterend',fallback)},{once:true});
 picture.src=source;picture.alt='Photo illustrative vérifiée : '+name;picture.dataset.dropiVerifiedProductImage='true';
}
function addCard(grid,item){
 if([...grid.querySelectorAll('.sm-seed-card h3')].some(h=>norm(h.textContent)===norm(item.name)))return;
 const card=document.createElement('article');card.className='sm-seed-card';card.dataset.seedCategory='fruits';card.dataset.seedSearch=item.search+' '+item.name+' fruits';
 const picture=document.createElement('img');picture.src=item.src;picture.alt=item.name+' frais';picture.loading='lazy';picture.decoding='async';picture.dataset.dropiVerifiedProductImage='true';
 picture.addEventListener('error',()=>{picture.hidden=true;const fallback=document.createElement('div');fallback.className='dropi-market-image-fallback';fallback.textContent='Photo à vérifier avant publication';picture.insertAdjacentElement('afterend',fallback)},{once:true});
 const copy=document.createElement('div');copy.className='sm-seed-copy';
 const tag=document.createElement('span');tag.className='sm-seed-tag';tag.textContent='Fruits';
 const title=document.createElement('h3');title.textContent=item.name;
 const desc=document.createElement('p');desc.textContent='Unité indicative : '+item.unit+' · variété et maturité à préciser';
 const foot=document.createElement('div');foot.className='sm-seed-foot';
 const price=document.createElement('b');price.textContent='Prix à renseigner';
 const stock=document.createElement('span');stock.textContent='Stock à saisir';
 foot.append(price,stock);copy.append(tag,title,desc,foot);card.append(picture,copy);grid.append(card);
}
function boot(){
 const grid=root();if(!grid)return;
 grid.querySelectorAll('.sm-seed-card').forEach(card=>{
  const title=norm(card.querySelector('h3')?.textContent);
  if(fixes[title])updateCard(card,card.querySelector('h3').textContent,fixes[title]);
 });
 const mango=[...grid.querySelectorAll('.sm-seed-card')].filter(c=>norm(c.querySelector('h3')?.textContent)==='mangues');
 mango.slice(1).forEach(c=>c.remove());
 fruits.forEach(item=>addCard(grid,item));
 // Garde-fou : aucune photo cassée ni répétée entre deux produits différents.
 const seenImages=new Map();
 grid.querySelectorAll('.sm-seed-card').forEach(card=>{
  const title=card.querySelector('h3')?.textContent?.trim()||'Produit';
  const picture=card.querySelector('img');if(!picture)return;
  picture.alt='Photo du produit : '+title;
  picture.loading='lazy';picture.decoding='async';
  if(!picture.dataset.dropiErrorGuard){
   picture.dataset.dropiErrorGuard='1';
   picture.addEventListener('error',()=>{
    picture.hidden=true;
    if(!picture.nextElementSibling?.classList.contains('dropi-market-image-fallback')){
     const fallback=document.createElement('div');fallback.className='dropi-market-image-fallback';
     fallback.textContent='Photo indisponible — fiche à vérifier avant publication';
     picture.insertAdjacentElement('afterend',fallback);
    }
   },{once:true});
  }
  const source=picture.getAttribute('src')||picture.src;
  const key=source.split('?')[0];
  if(seenImages.has(key)&&norm(seenImages.get(key))!==norm(title)){
   picture.hidden=true;
   if(!picture.nextElementSibling?.classList.contains('dropi-market-image-fallback')){
    const fallback=document.createElement('div');fallback.className='dropi-market-image-fallback';
    fallback.textContent='Photo masquée : doublon détecté, image spécifique requise';
    picture.insertAdjacentElement('afterend',fallback);
   }
  }else seenImages.set(key,title);
 });
 const count=document.querySelector('.sm-seed-count');
 if(count)count.textContent=grid.querySelectorAll('.sm-seed-card').length+' références de départ';
 const style=document.createElement('style');style.id='dropi-market-image-integrity-styles';
 style.textContent='.dropi-market-image-fallback{display:grid;min-height:128px;place-items:center;padding:12px;background:#f0eee8;color:#6d746d;font-size:11px;text-align:center}.sm-seed-card img[hidden]{display:none!important}';
 document.head.append(style);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
const observer=new MutationObserver(()=>{if(root()&&!root().dataset.dropiMarketIntegrityReady){root().dataset.dropiMarketIntegrityReady='1';boot()}});
if(document.documentElement)observer.observe(document.documentElement,{childList:true,subtree:true});
/* Le catalogue commerce est chargé une seule fois par index.html avec un cache-buster explicite. */
})();
