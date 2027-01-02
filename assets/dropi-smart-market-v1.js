(()=>{
'use strict';
const $=id=>document.getElementById(id);
const norm=s=>String(s||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function install(){
 const host=$('dropiProvisionPlanner');if(!host||$('dropi-live-price-compare'))return;
 const section=document.createElement('section');section.id='dropi-live-price-compare';section.className='dropi-live-compare';
 section.innerHTML='<div class="kicker">DROPI · PRIX DU CATALOGUE</div><h3>Comparer les vendeurs avant de remplir le panier</h3><p class="dropi-compare-note">Les offres en rupture sont écartées du classement. DROPI compare les mêmes intitulés et conditionnements renseignés par les vendeurs. Vérifiez toujours la qualité et les détails de chaque fiche.</p><label class="dropi-compare-search">Produit à comparer<input id="dropiCompareQuery" type="search" placeholder="Ex. huile, riz, tomate…" autocomplete="off"></label><div id="dropiCompareResults" aria-live="polite"><p class="dropi-compare-empty">Chargement du catalogue…</p></div>';
 host.insertAdjacentElement('afterend',section);$('dropiCompareQuery').addEventListener('input',render);render();
}
function render(){
 const root=$('dropiCompareResults');if(!root)return;
 const catalogue=typeof products!=='undefined'&&Array.isArray(products)?products:[];
 if(!catalogue.length){root.innerHTML='<p class="dropi-compare-empty">Le catalogue n’est pas encore chargé. Revenez dans quelques instants.</p>';return;}
 const q=norm($('dropiCompareQuery')?.value);if(!q){root.innerHTML='<p class="dropi-compare-empty">Saisissez un produit pour rechercher les offres de plusieurs vendeurs.</p>';return;}
 const groups=new Map();
 catalogue.forEach(p=>{
  const name=String(p.name||'').trim(),nameKey=norm(name),price=p.price===null||p.price===undefined||String(p.price).trim()===''?NaN:Number(p.price);
  const unit=String(p.unit||p.unit_name||p.measurement_unit||p.attributes?.dropi_packaging?.sale_unit_label||'Conditionnement non précisé').trim();
  const stock=p.stock===null||p.stock===undefined||String(p.stock).trim()===''?null:Number(p.stock);
  if(!nameKey||!Number.isFinite(price)||price<0||stock===0||!(nameKey.includes(q)||norm([p.brand,p.category_name,p.description].join(' ')).includes(q)))return;
  const key=nameKey+'::'+norm(unit);if(!groups.has(key))groups.set(key,{name,unit,offers:[]});
  const g=groups.get(key);const shop=String(p.shop_name||'Boutique DROPI');
  if(g.offers.some(o=>o.shop===shop))return;
  g.offers.push({shop,price,stock,id:p.id});
 });
 const matches=[...groups.values()].filter(g=>g.offers.length>1).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
 if(!matches.length){root.innerHTML='<p class="dropi-compare-empty">Aucune comparaison fiable trouvée. Il faut au moins deux vendeurs avec le même intitulé, le même conditionnement renseigné et un prix publié. Les articles en rupture sont exclus.</p>';return;}
 root.replaceChildren();
 matches.slice(0,12).forEach(g=>{
  const offers=g.offers.sort((a,b)=>a.price-b.price),card=document.createElement('article');card.className='dropi-compare-card';
  const heading=document.createElement('h4');heading.textContent=g.name;const unit=document.createElement('p');unit.className='dropi-compare-unit';unit.textContent='Conditionnement : '+g.unit;card.append(heading,unit);
  offers.forEach((o,i)=>{const row=document.createElement('div');row.className='dropi-compare-offer';const seller=document.createElement('span');seller.textContent=o.shop+(o.stock===null?' · stock non renseigné':' · stock '+o.stock);const price=document.createElement('strong');price.textContent=o.price.toLocaleString('fr-FR')+' FCFA';if(i===0){row.classList.add('is-lowest');const tag=document.createElement('small');tag.className='dropi-compare-best';tag.textContent='Prix publié le plus bas parmi les offres disponibles';row.append(tag)}row.append(seller,price);card.append(row)});
  const diff=offers[offers.length-1].price-offers[0].price;const foot=document.createElement('p');foot.className='dropi-compare-difference';foot.textContent='Écart constaté : '+Math.round(diff).toLocaleString('fr-FR')+' FCFA. Les frais de livraison éventuels ne sont pas inclus.';card.append(foot);root.append(card);
 });
}
function boot(){install();let attempts=0;const timer=setInterval(()=>{attempts++;if(typeof products!=='undefined'&&Array.isArray(products)&&products.length){render();clearInterval(timer)}if(attempts>=30)clearInterval(timer)},1000)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
