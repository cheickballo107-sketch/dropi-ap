(()=>{
'use strict';
const $=id=>document.getElementById(id);
const norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function install(){
 const host=$('dropiProvisionPlanner'); if(!host||$('dropi-live-price-compare'))return;
 const section=document.createElement('section');section.id='dropi-live-price-compare';section.className='dropi-live-compare';
 section.innerHTML='<div class="kicker">DROPI · PRIX DU CATALOGUE</div><h3>Comparer les vendeurs avant de remplir le panier</h3><p class="dropi-compare-note">Comparaison fondée uniquement sur les produits publiés dans le catalogue DROPI. Les prix et stocks affichés proviennent des fiches vendeurs ; les produits de formats différents ne sont pas mélangés.</p><label class="dropi-compare-search">Produit à comparer<input id="dropiCompareQuery" type="search" placeholder="Ex. huile 1 L, riz 5 kg, tomate…"></label><div id="dropiCompareResults" aria-live="polite"><p class="dropi-compare-empty">Chargement du catalogue…</p></div>';
 host.insertAdjacentElement('afterend',section);
 $('dropiCompareQuery').addEventListener('input',render);
 render();
}
function render(){
 const root=$('dropiCompareResults');if(!root)return;
 const list=typeof products!=='undefined'&&Array.isArray(products)?products:[];
 if(!list.length){root.innerHTML='<p class="dropi-compare-empty">Le catalogue n’est pas encore chargé. Revenez dans quelques instants.</p>';return;}
 const q=norm($('dropiCompareQuery')?.value);
 const groups=new Map();
 list.forEach(p=>{
  const name=String(p.name||'').trim(),key=norm(name),price=p.price===null||p.price===undefined||String(p.price).trim()===''?NaN:Number(p.price);
  if(!key||!Number.isFinite(price)||price<0||!q||!(key.includes(q)||norm([p.brand,p.category_name,p.description].join(' ')).includes(q)))return;
  if(!groups.has(key))groups.set(key,{name,offers:[]});
  groups.get(key).offers.push({shop:String(p.shop_name||'Boutique DROPI'),price,stock:p.stock===null||p.stock===undefined||String(p.stock).trim()===''?null:Number(p.stock),unit:String(p.unit||p.unit_name||p.measurement_unit||p.attributes?.dropi_packaging?.sale_unit_label||'unité'),id:p.id});
 });
 const matches=[...groups.values()].filter(g=>g.offers.length>1).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
 if(!q){root.innerHTML='<p class="dropi-compare-empty">Saisissez un produit pour comparer les offres identiques de plusieurs vendeurs.</p>';return;}
 if(!matches.length){root.innerHTML='<p class="dropi-compare-empty">Aucune comparaison fiable trouvée pour cette recherche. Il faut au moins deux vendeurs proposant le même intitulé avec un prix publié.</p>';return;}
 root.replaceChildren();
 matches.slice(0,12).forEach(g=>{
  const offers=g.offers.sort((a,b)=>a.price-b.price);const card=document.createElement('article');card.className='dropi-compare-card';
  const heading=document.createElement('h4');heading.textContent=g.name;card.append(heading);
  offers.forEach((o,i)=>{const row=document.createElement('div');row.className='dropi-compare-offer';const seller=document.createElement('span');seller.textContent=o.shop+(o.stock===null?'':' · '+(o.stock>0?'Stock '+o.stock:'Rupture'));const price=document.createElement('strong');price.textContent=o.price.toLocaleString('fr-FR')+' FCFA / '+o.unit;if(i===0){row.classList.add('is-lowest');const tag=document.createElement('small');tag.className='dropi-compare-best';tag.textContent='Prix publié le plus bas';row.append(tag)}row.append(seller,price);card.append(row)});
  if(offers.length>1){const diff=offers[offers.length-1].price-offers[0].price;const foot=document.createElement('p');foot.className='dropi-compare-difference';foot.textContent='Écart entre les offres : '+Math.round(diff).toLocaleString('fr-FR')+' FCFA. Vérifiez le conditionnement, la qualité et la disponibilité avant de choisir.';card.append(foot)}
  root.append(card);
 });
}
function boot(){install();let attempts=0;const timer=setInterval(()=>{attempts++;if(typeof products!=='undefined'&&Array.isArray(products)&&products.length){render();clearInterval(timer)}if(attempts>=30)clearInterval(timer)},1000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
